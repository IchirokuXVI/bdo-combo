// What it is for: the numbers in docs/research/skill-animations.md that come
// from Frame Atlas (source S28): how long skills take, how attack speed
// changes them, when they can be cancelled, and which skills are faster
// after certain other skills, for every class.
//
// How to run: open https://atlas.marni.ac/ninja.html in a browser, paste this
// whole file in the console and wait about a minute. The result is in
// `scanResult`. It only reads files the site itself loads, one class at a
// time. The module's file name changes with each build of the site; take the
// new one from the page's own `import` line when it no longer loads.
//
// Times are frames at 60 per second. "Free" is the first frame at which the
// skill accepts movement, any skill, or a handler with 10 or more different
// skills. It is our definition: the classes name their handlers differently.
window.scanResult = null;
(async () => {
  const engine = await import("/combo/bdo_core_wasm.4f54f74f2d.js");
  await engine.default();
  const classes = await (await fetch("combo/classes.121031947b.json")).json();
  const FREE_SKILLS = 10;

  const timing = (cls, skill, action, percent, frames) =>
    JSON.parse(engine.stage_timing(cls.handle, skill.skill_no, action,
      JSON.stringify({ speed: [0, 1, 2].map((kind) => ({
        kind, bonus_millionths: percent * 10000, reduction_millionths: 0 })) }),
      JSON.stringify(frames)));
  // Only windows that need nothing but the frame, no buff or stance.
  const open = (w) => w.gate.sets.some((set) => set.every((g) => g.kind === "frame_window"));
  const isFree = (w) => w.handler === "any_skill_input" || w.handler === "movement"
    || (w.handler === "skill" && open(w)
      && new Set(w.targets.map((t) => t.skill_no).filter(Boolean)).size >= FREE_SKILLS);
  const first = (windows) => (windows.length ? Math.min(...windows.map((w) => w.start)) : undefined);

  // Follows a cast from one stage through its automatic follow-ups until free.
  function cast(cls, skill, entry, percent) {
    let action = entry, time = 0, early = null, lastHit = null, hits = 0, fixed = false;
    const seen = new Set();
    while (!seen.has(action) && seen.size < 12) {
      seen.add(action);
      const stage = skill.stages.find((s) => s.action === action);
      const probe = stage && timing(cls, skill, action, percent, []);
      if (!probe) return null;
      const end = probe.end_frame;
      if (stage.speed_kind >= 3) fixed = true;
      const usable = stage.windows.filter((w) => w.start <= end);
      const free = first(usable.filter(isFree));
      const some = first(usable.filter((w) => w.handler === "skill" && !isFree(w) && open(w)
        && w.targets.some((t) => t.skill_no && t.skill_no !== cls.data.swap_skill
          && t.skill_no !== skill.skill_no)));
      const own = stage.hits.filter((h) => h.target === "hostile" && !h.gate.sets.length
        && h.frame <= end && h.skill_no === skill.skill_no).map((h) => h.frame);
      const wall = timing(cls, skill, action, percent,
        [end, free ?? end, some ?? end, own.length ? Math.max(...own) : 0]).wall_frames60;
      hits += own.length;
      if (some !== undefined && early === null) early = time + wall[2];
      if (own.length) lastHit = time + wall[3];
      if (free !== undefined) {
        const total = time + wall[1];
        return { free: total, early: early !== null && early < total - 0.05 ? early : null,
          lastHit, hits, fixed };
      }
      time += wall[0];
      const next = stage.follow_ups.filter((f) => f.in_chain
        && f.gate.sets.some((set) => set.some((g) => g.kind === "animation_end"))
        && skill.stages.some((s) => s.action === f.target));
      const chosen = next.find((f) => f.gate.sets.some((set) => set.length === 1))
        || next.find((f) => JSON.stringify(f.gate).includes(String(skill.skill_no))) || next[0];
      if (!chosen) return null;
      action = chosen.target;
    }
    return null;
  }

  const rows = [], stages = [];
  for (const c of classes) {
    const text = await (await fetch("combo/" + c.file)).text();
    const cls = { data: JSON.parse(text), handle: engine.load_class(text) };
    const from = {};
    for (const s of cls.data.skills) for (const x of s.stages) for (const w of x.windows)
      for (const t of w.targets) (from[t.action] ??= new Set()).add(s.name);
    for (const skill of cls.data.skills) {
      if (skill.passive || skill.common) continue;
      for (const x of skill.stages) stages.push({ cls: c.name, speed: x.speed, kind: x.speed_kind,
        change: x.slow_events.length + x.speed_events.length > 0 });
      if (!skill.damage_lines.length) continue;
      const base = cast(cls, skill, skill.entry_stage, 0);
      const row = { cls: c.name, no: skill.skill_no, skill: skill.name, base: null, fast: null };
      rows.push(row);
      if (!base || base.free < 1) continue;
      row.base = base;
      row.at = Object.fromEntries([27, 32, 47, 50, 57].map((p) =>
        [p, cast(cls, skill, skill.entry_stage, p).free]));
      for (const x of skill.stages) {
        const sources = [...(from[x.action] || [])].filter((n) => n !== skill.name);
        if (!x.variant || !sources.length) continue;
        const v = cast(cls, skill, x.action, 0);
        // Same number of hits: faster, not merely a smaller version.
        if (v && v.free >= 1 && base.hits > 0 && v.hits === base.hits && base.free - v.free > 1
          && (!row.fast || v.free < row.fast.free)) row.fast = { free: v.free, action: x.action, sources };
      }
    }
    await new Promise((done) => setTimeout(done, 500));
  }
  window.scanResult = { build: window.atlasPage?.build, rows, stages };
})();
