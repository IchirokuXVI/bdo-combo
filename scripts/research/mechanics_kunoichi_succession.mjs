// What it is for: to try the rule of Kunoichi Succession's jutsu (specs/class-mechanics.md) before
// it is built: the release of 4664 Prime: Wheel of Wrath and 4663 Prime: Danse Macabre. It scores
// combos with the app's own code twice, as the app does today and with the rule. The app is not changed.
//
// How to run, from the repository, after `npm install`:
//   node scripts/research/mechanics_kunoichi_succession.mjs score 4660 4640 4643 4664
//   node scripts/research/mechanics_kunoichi_succession.mjs improve 40 4660 4640 4643 4664 ...
// `~` before a number is a wait, `3123:1` a skill left after 1 hit. score: where a step is on cooldown it puts a wait before it.
// improve: changes the combo step by step for that many seconds (put in, take out, swap, replace, leave a skill
// after some of its hits) while its %/s goes up, at 15.2 to 16 s. Before the skills, `ghost-step` lets it
// use Ghost Step (920) anywhere but last, and `no-hits` leave a skill before its first hit for its jutsu, as the
// generator's switch does. It shows that a better combo exists, not the best one.
//
// How: the release is added to the data as a skill of its own, the plain attack with the percentages of the
// release, and the script picks it when Ghost, Soul and Spirit are up. That of 4664 has no cooldown: on
// cooldown it does the same damage in the same time. Not looked at: the 30 s of a jutsu, which no combo of
// 16 s reaches, and the 200 stamina of a Ghost Step.
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'

const [mode, ...rest] = process.argv.slice(2)
if (!['score', 'improve'].includes(mode) || !rest.length) {
  console.error('Usage: mechanics_kunoichi_succession.mjs score <skills> | improve <seconds> [ghost-step] [no-hits] <skills>')
  process.exit(1)
}
const GIVES = {
  4650: 'Ghost', 4660: 'Ghost', 4661: 'Ghost',
  4640: 'Soul', 4654: 'Soul', 4659: 'Soul',
  4643: 'Spirit', 4646: 'Spirit', 4662: 'Spirit',
}
const RELEASE = { 4664: '94664', 4663: '94663' }
// 920 Ghost Step III: no damage, cooldown 1 s. It has no start in game-skills.json, so its links are here, all of
// client 3561. INTO_STEP: for each start of a skill, where Ghost Step can leave it: [piece, frame, hits landed]; not
// known for 3105, 3121, 3559 and 4031. AFTER_STEP: the frame of the second piece of Ghost Step
// (BT_DC_DASH_*3_1) each skill can follow from, and the start it plays.
const STEP = '920'
const INTO_STEP = {
  945: { a: [[0, 14, 0], [0, 21.51, 1]] }, 952: { a: [[0, 8, 0], [0, 17.01, 2]] }, 976: { a: [[0, 30.0, 1]] },
  2079: { a: [[2, 77.0, 2]], b: [[1, 77.0, 2]] }, 2139: { a: [[1, 12, 0], [1, 16.01, 1]] },
  2754: { a: [[2, 0.0, 0]] }, 2809: { a: [[3, 24.0, 0]] }, 2810: { a: [[2, 30, 2]] },
  3101: { a: [[0, 6, 0], [0, 14.01, 1], [0, 26.01, 2], [0, 32.01, 3]], b: [[0, 17, 0], [0, 26.01, 1]] },
  3103: { a: [[0, 0.0, 0], [0, 9.01, 1]], b: [[0, 0.0, 0], [0, 9.01, 1]], c: [[0, 15, 0], [0, 25.01, 1]] },
  3104: { a: [[0, 0.0, 0], [0, 11.01, 1]], b: [[0, 10, 0], [0, 24.01, 1]] }, 3106: { a: [[0, 0.0, 0], [0, 6.01, 1]] },
  3114: { a: [[0, 12, 0], [0, 21.01, 2]] }, 3123: { a: [[1, 11, 0], [1, 13.51, 1], [3, 17.51, 2]] }, 3117: { a: [[1, 25.0, 2]] }, 3120: { a: [[1, 37.0, 4]] },
  4030: { a: [[2, 0.0, 2]] },
  4640: { a: [[0, 4, 0], [0, 14.01, 1], [0, 24.01, 2], [0, 29.01, 4]], b: [[0, 10, 0], [0, 14.01, 1], [0, 24.01, 2], [0, 29.01, 4]] },
  4643: { a: [[0, 0.0, 0], [0, 17.01, 2]], b: [[0, 6, 0], [0, 17.01, 2]] },
  4650: { a: [[1, 185.0, 2]], b: [[0, 185.0, 2]] }, 4654: { a: [[0, 0.0, 0], [0, 6.01, 2]] },
  4658: { a: [[3, 47, 2], [3, 65.01, 4]] },
  4659: { a: [[0, 0.0, 0], [1, 14.01, 1], [1, 20.01, 2]], b: [[0, 0.0, 0], [0, 14.01, 1], [0, 20.01, 2]] },
  4660: { a: [[0, 0.0, 0], [2, 24.01, 2]], b: [[1, 20, 0], [1, 24.01, 2]] },
  4661: { a: [[0, 7, 0], [0, 21.01, 2]], b: [[0, 7, 0], [0, 21.01, 2]] },
  4662: { a: [[0, 30, 0], [0, 50.01, 1], [0, 59.01, 2], [0, 68.01, 3]] }, 4663: { a: [[2, 15.0, 2]] },
  4664: { a: [[0, 0.0, 0], [1, 13.01, 2], [2, 15.01, 4]] }, 6132: { a: [[2, 25.0, 5]] },
}
const AFTER_STEP = {
  2079: [8, 'b'], 2754: [10, 'a'], 2810: [10, 'a'], 3101: [10, 'b'], 3105: [10, 'a'], 3106: [10, 'a'], 3117: [10, 'a'],
  3123: [10, 'a'], 4640: [10, 'a'], 4643: [8, 'b'], 4646: [8, 'b'], 4650: [8, 'b'], 4654: [7, 'a'], 4658: [10, 'a'],
  4659: [10, 'a'], 4660: [8, 'b'], 4661: [10, 'a'], 4662: [10, 'a'], 4663: [10, 'a'], 4664: [10, 'a'],
}
const [SHORTEST, LONGEST] = [15.2, 16] // as a combo of the generator that ends after 16 s

const cacheDir = mkdtempSync(join(tmpdir(), 'mechanics-'))
const server = await createServer({
  configFile: false, root: process.cwd(), cacheDir, appType: 'custom', logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
const load = (file) => server.ssrLoadModule(`/src/data/${file}.ts`)

/** The data with the two releases as skills of their own. */
function withReleases(game) {
  const file = structuredClone(game)
  const wheel = structuredClone(file.skills[4664])
  wheel.damage = [[4032, 2], [10478, 2]]
  wheel.tooltip_hits = 4
  wheel.cooldown = 0
  for (const hit of wheel.starts.a.pieces[2].hits) hit.line = 2
  const danse = structuredClone(file.skills[4663])
  danse.damage = [[7484, 2]]
  danse.tooltip_hits = 2
  file.skills[STEP] = {
    ...file.skills[4662], name: 'Ghost Step', damage: [], buffs: [], tooltip_hits: 0, cooldown: 1,
    starts: {
      a: {
        pieces: [
          { start: 0, end: 6, speed: 1, scales: true },
          { start: 7, end: 15.1, speed: 1, scales: true },
        ],
        cuts: Object.fromEntries(
          Object.entries(AFTER_STEP).map(([no, [frame, start]]) => [no, { both: [1, frame, start, 0] }]),
        ),
      },
    },
  }
  // Shadow Slash: a tap is 1 hit, holding its keys goes on to a second. The file has only the held way, so the ways
  // out after 1 hit are added: frame 23 of its second piece into 4654 Shadow Clone, 25 into any other (client 3561).
  const slash = file.skills[3123].starts.a.cuts
  for (const [next, { both }] of Object.entries(slash))
    if (both) slash[next] = { early: [1, next === '4654' ? 23 : 25, both[2], 1, ...both.slice(4)], after_hits: both }
  for (const [no, starts] of Object.entries(INTO_STEP))
    for (const [start, ways] of Object.entries(starts)) {
      const all = ways.map(([piece, frame, hits]) => [piece, frame, 'a', hits])
      file.skills[no].starts[start].cuts[STEP] =
        all.length === 1 ? { both: all[0] } : { early: all[0], between: all.slice(1, -1), after_hits: all.at(-1) }
    }
  for (const [plain, release] of [[4664, wheel], [4663, danse]]) {
    release.starts.a.cuts[STEP] = file.skills[plain].starts.a.cuts[STEP]
    file.skills[RELEASE[plain]] = release
  }
  for (const { starts } of Object.values(file.skills))
    for (const { cuts } of Object.values(starts))
      for (const [plain, release] of Object.entries(RELEASE)) if (cuts[plain]) cuts[release] = cuts[plain]
  return file
}

/** The steps with the release in place of the plain attack where the three jutsu are up. */
function released(steps) {
  const up = new Set()
  return steps.map((step) => {
    if (GIVES[step.skill]) up.add(GIVES[step.skill])
    if (!RELEASE[step.skill] || up.size < 3) return step
    up.clear()
    return { ...step, skill: RELEASE[step.skill] }
  })
}

try {
  const [builder, gameMethod, gameSkills, player, research] = await Promise.all(
    ['comboBuilder', 'gameMethod', 'gameSkills', 'examplePlayer', 'researchData'].map(load),
  )
  const of = { class: 'Kunoichi', spec: 'Succession' }
  await gameSkills.loadGameSkills(of)
  const source = research.sourceFor(of.class, of.spec)
  const game = gameSkills.loadedGameSkills(of)
  const kept = player.examplePlayer('kunoichi-succession')
  const scored = { folder: 'kunoichi-succession', skills: source.file.skills }
  const today = gameMethod.methodDataOf({ ...source, ...of, game })
  const ruled = gameMethod.methodDataOf({ ...source, ...of, game: withReleases(game) })
  const nameOf = (skill) =>
    skill === STEP ? 'Ghost Step' : game.skills[plainOf(skill)].name + (skill > 90000 ? ' (release)' : '')
  const plainOf = (skill) => (skill > 90000 ? String(skill - 90000) : skill)

  /** With `rule`, also the cooldown a release shares with its plain attack. */
  const run = (steps, rule) => {
    const { result } = builder.scoreBuilt(rule ? released(steps) : steps, false, rule ? ruled : today, kept, scored)
    if (!rule || result.break) return result
    // Heart Aiming needs Concealment: right after Shadow Slash or Sinew Cut only.
    const bare = steps.findIndex(({ skill, wait }, i) => skill === '3114' && (wait || !['3123', '2754'].includes(steps[i - 1]?.skill)))
    if (bare >= 0) return { ...result, break: { kind: 'no concealment', step: bare + 1 } }
    // Heart Aiming comes out in place of Fatal Blow (both LMB + RMB) while she is concealed, on cooldown too.
    for (const [i, { skill }] of result.steps.entries()) {
      const before = steps[i - 1]?.skill
      if (skill !== '4643' || !(before === '2754' || (before === '3123' && !steps[i].wait))) continue
      return { ...result, break: { kind: 'Heart Aiming comes out', step: i + 1 } }
    }
    // And Shackle Target after Heart Snatch or Assassin's Trail, unless Ankle Splitter is learned in its place.
    for (const [i, { skill, start }] of result.steps.entries()) {
      if (skill !== '4643' || steps[i].wait || !['2810', '2809'].includes(steps[i - 1]?.skill)) continue
      if (steps.some((step) => step.skill === '4031')) continue
      const tied = result.steps.findLast((step, k) => k < i && step.skill === '4030')?.start
      if (tied === undefined || start - tied >= game.skills[4030].cooldown - 1e-6)
        return { ...result, break: { kind: 'Shackle Target comes out', step: i + 1 } }
    }
    const last = {}
    for (const [i, { skill, start }] of result.steps.entries()) {
      const plain = plainOf(skill)
      if (!RELEASE[plain]) continue
      const ready = last[plain] === undefined || start - last[plain] >= game.skills[plain].cooldown - 1e-6
      if (!ready && skill !== RELEASE[4664])
        return { ...result, break: { kind: 'cooldown', step: i + 1, ready: game.skills[plain].cooldown - start + last[plain] } }
      if (ready) last[plain] = start // a use on cooldown does not start it again
    }
    return result
  }

  const read = (words) => words.join(' ').split(/[\s,]+/).filter(Boolean)
    .map((text) => {
      const [skill, hits] = text.replace('~', '').split(':')
      return { skill, ...(text.startsWith('~') && { wait: true }), ...(hits && { hits: Number(hits) }) }
    })
  const waited = (steps, rule) => {
    const out = []
    for (const step of steps) {
      const stop = run([...out, step], rule).break
      if (stop?.kind === 'cooldown') out.push({ ...step, wait: true })
      else out.push(step)
    }
    return out
  }
  const print = (steps, rule) => {
    const result = run(steps, rule)
    console.log(rule ? '# with the rule' : '# as the app does today')
    for (const [i, { skill, start, seconds, damage, wait }] of result.steps.entries())
      console.log(`  ${String(i + 1).padStart(2)} ${plainOf(skill)} ${nameOf(skill).padEnd(40)} start ${start?.toFixed(2)} takes ${seconds?.toFixed(3)} damage ${damage?.toFixed(0)}${steps[i].wait ? ` after a wait of ${wait?.toFixed(2)}` : ''}`)
    if (result.break) console.log('  BREAK', JSON.stringify(result.break))
    console.log(`  = ${result.duration.toFixed(2)} s, damage ${result.damage.toFixed(0)}, ${result.dps.toFixed(0)} %/s`)
  }

  if (mode === 'score') for (const rule of [false, true]) print(waited(read(rest), rule), rule)
  else {
    const words = rest.slice(1).filter((word) => /^[a-z]/.test(word))
    const [stepped, noHits] = ['ghost-step', 'no-hits'].map((word) => words.includes(word))
    const until = Date.now() + Number(rest[0]) * 1000
    let best = waited(read(rest.slice(1 + words.length)), true)
    const worth = (steps) => {
      if (steps.at(-1)?.skill === STEP) return 0 // it would only take the end of the last skill off the clock
      const result = run(steps, true)
      return result.break || result.duration > LONGEST || result.duration < SHORTEST ? 0 : result.dps
    }
    let most = worth(best)
    // What can be put in at once: a skill, or one left with 0 hits, with or without Ghost Step after it.
    const pool = [...new Set([...best.map(({ skill }) => skill), ...Object.keys(GIVES), '3123', '3114', '2754', '4663', '4664', ...(stepped ? [STEP] : [])])]
    const parts = [
      ...pool.map((skill) => [{ skill }]),
      ...(noHits ? Object.keys(GIVES).map((skill) => [{ skill, hits: 0 }]) : []),
      ...(noHits && stepped ? Object.keys(GIVES).map((skill) => [{ skill, hits: 0 }, { skill: STEP }]) : []),
    ]
    let tried = 0
    // Each better combo is taken at once, and the changes start again from the next place.
    const changes = (steps, i) => {
      const [before, after] = [steps.slice(0, i), steps.slice(i)]
      const ways = parts.flatMap((part) => [
        [...before, ...part, ...after],
        ...(after.length ? [[...before, ...part, ...after.slice(1)]] : []),
      ])
      if (after.length)
        for (const hits of [...(noHits && GIVES[after[0].skill] ? [0] : []), 1, 2, 3, undefined])
          ways.push([...before, { ...after[0], hits }, ...after.slice(1)])
      if (after.length) ways.push([...before, ...after.slice(1)])
      for (let j = i + 1; j < steps.length; j += 1) {
        const swapped = [...steps]
        ;[swapped[i], swapped[j]] = [swapped[j], swapped[i]]
        ways.push(swapped)
      }
      return ways
    }
    let still = 0 // places in a row where nothing was better
    for (let i = 0; still <= best.length && Date.now() < until; i = (i + 1) % (best.length + 1)) {
      still += 1
      for (const way of changes(best, i)) {
        if (Date.now() > until) break
        tried += 1
        const now = worth(way)
        if (now <= most + 1e-6) continue
        ;[most, best, still] = [now, way, 0]
        break
      }
    }
    console.log(`${tried} combos tried${Date.now() > until ? ', stopped by the time' : ', no single change is better'}: ${best.map(({ skill, wait, hits }) => (wait ? '~' : '') + skill + (hits === undefined ? '' : `:${hits}`)).join(' ')}`)
    print(best, true)
  }
} finally {
  await server.close()
  rmSync(cacheDir, { recursive: true, force: true })
}
