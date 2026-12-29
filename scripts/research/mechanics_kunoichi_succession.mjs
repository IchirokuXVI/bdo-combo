// What it is for: to score a combo of Kunoichi Succession with the stats of the worked example in
// specs/class-mechanics.md, and to look for a better one from it. All the rules (the three jutsu and their
// release, Assassin's Mark, Ghost Step, a tap of Shadow Slash) are those of the app's own code and data.
//
// How to run, from the repository, after `npm install`:
//   node scripts/research/mechanics_kunoichi_succession.mjs score 4660 4640 4643 4664
//   node scripts/research/mechanics_kunoichi_succession.mjs improve 40 4660 4640 4643 4664 ...
// `~` before a number is a wait, `3123:1` a skill left after 1 hit, 920 is read as 4976 Ghost Step, its number in
// the app. score: where a step is on cooldown it puts a wait before it.
// improve: changes the combo step by step for that many seconds (put in, take out, swap, replace, leave a skill
// after some of its hits) while its %/s goes up, at 15.2 to 16 s. Before the skills, `ghost-step` lets it
// use Ghost Step anywhere but last, and `no-hits` leave a skill before its first hit for its jutsu, as the
// generator's switch does. It shows that a better combo exists, not the best one.
// A combo the builder warns about, such as one that begins with 3114 Heart Aiming, is not taken.
// Not looked at: the 200 stamina of a Ghost Step.
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'

const [mode, ...rest] = process.argv.slice(2)
if (!['score', 'improve'].includes(mode) || !rest.length) {
  console.error('Usage: mechanics_kunoichi_succession.mjs score <skills> | improve <seconds> [ghost-step] [no-hits] <skills>')
  process.exit(1)
}
/** The skills that give a jutsu: Ghost, Soul, Spirit. */
const GIVES = ['4650', '4660', '4661', '4640', '4654', '4659', '4643', '4646', '4662']
const STEP = '4976' // Ghost Step
const [SHORTEST, LONGEST] = [15.2, 16] // as a combo of the generator that ends after 16 s

const cacheDir = mkdtempSync(join(tmpdir(), 'mechanics-'))
const server = await createServer({
  configFile: false, root: process.cwd(), cacheDir, appType: 'custom', logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
const load = (file) => server.ssrLoadModule(`/src/data/${file}.ts`)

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
  const data = gameMethod.methodDataOf({ ...source, ...of, game })
  const run = (steps) => builder.scoreBuilt(steps, false, data, kept, scored).result

  const read = (words) => words.join(' ').split(/[\s,]+/).filter(Boolean)
    .map((text) => {
      const [skill, hits] = text.replace('~', '').split(':')
      return { skill: skill === '920' ? STEP : skill, ...(text.startsWith('~') && { wait: true }), ...(hits && { hits: Number(hits) }) }
    })
  const waited = (steps) => {
    const out = []
    for (const step of steps) {
      const stop = run([...out, step]).break
      if (stop?.kind === 'cooldown') out.push({ ...step, wait: true })
      else out.push(step)
    }
    return out
  }
  const print = (steps) => {
    const result = run(steps)
    for (const [i, { skill, start, seconds, damage, wait }] of result.steps.entries())
      console.log(`  ${String(i + 1).padStart(2)} ${skill} ${(game.skills[skill]?.name ?? '?').padEnd(40)} start ${start?.toFixed(2)} takes ${seconds?.toFixed(3)} damage ${damage?.toFixed(0)}${steps[i].wait ? ` after a wait of ${wait?.toFixed(2)}` : ''}`)
    if (result.break) console.log('  BREAK', JSON.stringify(result.break))
    for (const warning of result.warnings) console.log('  WARNING', JSON.stringify(warning))
    console.log(`  = ${result.duration.toFixed(2)} s, damage ${result.damage.toFixed(0)}, ${result.dps.toFixed(0)} %/s`)
  }

  if (mode === 'score') print(waited(read(rest)))
  else {
    const words = rest.slice(1).filter((word) => /^[a-z]/.test(word))
    const [stepped, noHits] = ['ghost-step', 'no-hits'].map((word) => words.includes(word))
    const until = Date.now() + Number(rest[0]) * 1000
    let best = waited(read(rest.slice(1 + words.length)))
    const worth = (steps) => {
      if (steps.at(-1)?.skill === STEP) return 0 // it would only take the end of the last skill off the clock
      const result = run(steps)
      return result.break || result.warnings.length || result.duration > LONGEST || result.duration < SHORTEST ? 0 : result.dps
    }
    let most = worth(best)
    // What can be put in at once: a skill, or one left with 0 hits, with or without Ghost Step after it.
    const pool = [...new Set([...best.map(({ skill }) => skill), ...GIVES, '3123', '3114', '2754', '4663', '4664', ...(stepped ? [STEP] : [])])]
    const parts = [
      ...pool.map((skill) => [{ skill }]),
      ...(noHits ? GIVES.map((skill) => [{ skill, hits: 0 }]) : []),
      ...(noHits && stepped ? GIVES.map((skill) => [{ skill, hits: 0 }, { skill: STEP }]) : []),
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
        for (const hits of [...(noHits && GIVES.includes(after[0].skill) ? [0] : []), 1, 2, 3, undefined])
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
    print(best)
  }
} finally {
  await server.close()
  rmSync(cacheDir, { recursive: true, force: true })
}
