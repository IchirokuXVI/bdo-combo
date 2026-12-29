// What it is for: what the app's own damage method gives on one monster of a zone, to
// compare with the damage read from a video (docs/research/damage/reading-footage.md, "Compare
// with the formula"). It looks for a good combo of about 10 seconds with the app's code in
// src/data/, so the result is that of the app, not of a copy.
//
// How to run, from the repository, after `npm install`:
//   node scripts/research/footage_formula.mjs <class> <spec> <zone> <total AP> [times]
//   node scripts/research/footage_formula.mjs Lahn Succession "Magaia Temple" 2276
//   node scripts/research/footage_formula.mjs Lahn Succession "Aresion Temple" 2532 4
// The zone is a name of docs/research/damage/parameters.json. The AP is the one shown at the top
// left of the video. `times` multiplies the damage, for the blessing of some spots.
//
// Always on: every skill add-on, the consumables the app starts with, and the fixed stats of
// src/data/examplePlayer.ts (those of the app before gear was ticked, decision 0084). The
// combo is the best the search finds, not the player's: a player does less than it. It uses
// Vite, which the app already has, and writes only to a temporary folder.
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'

const [className, spec, zone, ap, times = '1'] = process.argv.slice(2)
if (!ap) {
  console.error('Usage: footage_formula.mjs <class> <spec> <zone> <total AP> [times]')
  process.exit(1)
}

const SECONDS = 10
const WIDTH = 60
const ADD_ONS = ['monster_dp', 'attack_speed', 'crit_rate', 'crit_damage', 'back_damage']
// Every hit a critical and from behind, with the best lightstones (parameters.json,
// Vicious Shadows amplified: back attack damage and critical damage).
const BEST = (stats) => ({
  critRate: 1,
  critDamage: stats.critDamage + 0.06,
  backDamage: stats.backDamage + 0.065,
  backShare: 1,
})

const cacheDir = mkdtempSync(join(tmpdir(), 'footage-formula-'))
const server = await createServer({
  configFile: false,
  root: process.cwd(),
  cacheDir,
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
})
const load = (file) => server.ssrLoadModule(`/src/data/${file}`)

try {
  const builder = await load('comboBuilder.ts')
  const figures = await load('comboFigures.ts')
  const method = await load('dpsMethod.ts')
  const gameMethod = await load('gameMethod.ts')
  const gameSkills = await load('gameSkills.ts')
  const parameters = await load('parameters.ts')
  const research = await load('researchData.ts')
  const { examplePlayer } = await load('examplePlayer.ts')
  const versions = await load('skillVersions.ts')

  if (!parameters.ZONES.some(({ name }) => name === zone)) throw new Error(`No zone "${zone}"`)
  const of = { class: className, spec }
  await gameSkills.loadGameSkills(of)
  const source = research.sourceFor(className, spec)
  const game = gameSkills.loadedGameSkills(of)
  if (!game) throw new Error(`No game-skills.json for ${className} ${spec}: use dps_method.py`)
  const data = gameMethod.methodDataOf({ ...source, ...of, game })
  const table = await versions.loadSkillTable()
  const skills = gameSkills
    .withoutIgnored(versions.classSkills(table, className, spec), game)
    .map(({ no }) => String(no))
    .filter((no) => data.source.hasTime(no))
  const folder = `${className}-${spec}`.toLowerCase().replaceAll(' ', '-')

  function best(change, up) {
    const start = examplePlayer(folder)
    const kept = {
      ...start,
      monster: { zone },
      ticks: start.ticks.filter((tick) => !/rage|class/i.test(tick)),
      alwaysOn: ADD_ONS,
    }
    const base = figures.methodOptions(kept, { folder, skills: source.file.skills }, {})
    const stats = { ...base.stats, ap: Number(ap), ...change(base.stats) }
    const typed = { ...base, rage: up, classBuff: up, stats }
    const options = { ...typed, usedAttackSpeed: method.usedAttackSpeed(data, typed) }
    const score = (steps) => builder.scoreBuilding(steps, false, data, options)

    // The combo with one more skill, waiting for its cooldown if it must. None when it breaks.
    function add(steps, skill) {
      for (const longer of [builder.addSkills(steps, [skill]), [...steps, { skill, wait: true }]]) {
        const result = score(longer)
        const { break: stop } = result
        if (!stop || (stop.kind === 'last' && stop.step === longer.length)) {
          return { steps: longer, result, damage: result.damage ?? 0, time: result.duration ?? 0 }
        }
      }
    }

    // The best next skill each time, for the rate the wider search weighs time with.
    let quick = { steps: [], damage: 0, time: 0 }
    while (quick.time < SECONDS) {
      let pick
      for (const skill of skills) {
        const next = add(quick.steps, skill)
        if (!next) continue
        const rate = (next.damage - quick.damage) / Math.max(0.05, next.time - quick.time)
        if (!pick || rate > pick.rate) pick = { ...next, rate }
      }
      if (!pick) break
      quick = pick
    }
    const rate = quick.damage / quick.time
    const worth = ({ damage, time }) => damage - rate * time

    let front = [{ steps: [], damage: 0, time: 0 }]
    let found
    while (front.length) {
      const longer = []
      for (const one of front) {
        for (const skill of skills) {
          const next = add(one.steps, skill)
          if (!next) continue
          if (next.time < SECONDS) longer.push(next)
          else if (!found || next.damage / next.time > found.damage / found.time) found = next
        }
      }
      longer.sort((a, b) => worth(b) - worth(a))
      const seen = new Set()
      front = []
      for (const one of longer) {
        const names = one.steps.map(({ skill }) => skill)
        const key = [...names].sort().join() + names.at(-1)
        if (seen.has(key)) continue
        seen.add(key)
        front.push(one)
        if (front.length >= WIDTH) break
      }
    }
    return found
  }

  console.log(`${className} ${spec}, ${zone}, ${ap} AP, times ${times}: million a second on one monster`)
  for (const [label, change, up] of [
    ['typical stats', () => ({}), false],
    ['best stats', BEST, false],
    ['typical stats, Rage and class buff always up', () => ({}), true],
    ['best stats, Rage and class buff always up', BEST, true],
  ]) {
    const found = best(change, up)
    if (!found?.result.damagePerSecond) {
      console.log(`  ${label}: none (no combo found, or the AP is under the zone's reduction)`)
      continue
    }
    const rate = (found.result.damagePerSecond / 1e6) * Number(times)
    console.log(`  ${rate.toFixed(3)}  ${label} (${Math.round(found.result.dps)} %/s, ${found.time.toFixed(1)} s)`)
  }
} finally {
  await server.close()
  rmSync(cacheDir, { recursive: true, force: true })
}
