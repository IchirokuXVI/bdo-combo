// What it is for: to compare combos that players use with ours (plan 25, the pages
// docs/research/<class-spec>/mechanics.md). It scores a list of skill numbers with the app's
// own code in src/data/, prints the three combos the app's generator makes of a given length,
// and lists what the app's figures leave out of a spec's tooltips.
//
// How to run, from the repository, after `npm install`. A spec is a folder of docs/research/:
//   node scripts/research/combo_compare.mjs score agent-awakening 9152 9158 ~9161
//   node scripts/research/combo_compare.mjs generate agent-awakening 10
//   node scripts/research/combo_compare.mjs scan agent-awakening
//   node scripts/research/combo_compare.mjs find agent-awakening "Wraithfire" "To the Gallows"
//   node scripts/research/combo_compare.mjs list agent-awakening
// `--table <file>` at the end reads the skills of a class from that file in place of skill-classes.json:
// a trial of another list, as skill_versions_check.py writes.
// Several specs at once: `scan all`. `~` before a number is a wait, as in combos.json.
//
// score: where a step breaks it tries a wait there, then leaves the step out and goes on, and
// says so: the order of a combo from a sheet is not sure, so one break must not hide the rest.
// `files` is the damage the app counts for a use, `tooltip` the sum of the tooltip's lines.
// All with the parameters the app starts with ("Most damage", "Allow waits" off, skills with a
// cooldown of 60 s or more left out). It uses Vite, which the app already has, and writes only
// to a temporary folder.
import { mkdtempSync, readdirSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'

const asked = process.argv.slice(2)
const tableAt = asked.indexOf('--table')
const [, tableFile] = tableAt < 0 ? [] : asked.splice(tableAt, 2)
const [mode, folderAsked, ...rest] = asked
if (!['score', 'generate', 'scan', 'find', 'list'].includes(mode) || !folderAsked) {
  console.error('Usage: combo_compare.mjs score|generate|scan|find|list <class-spec>|all [...]')
  process.exit(1)
}
const RESEARCH = 'docs/research'
const folders =
  folderAsked === 'all'
    ? readdirSync(RESEARCH).filter((name) => existsSync(join(RESEARCH, name, 'game-skills.json')))
    : [folderAsked]

const cacheDir = mkdtempSync(join(tmpdir(), 'combo-compare-'))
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
const round = (value, digits = 0) => (value === undefined ? '-' : value.toFixed(digits))

try {
  const [builder, figures, search, gameMethod, gameSkills, parameters, research, versions] =
    await Promise.all(
      ['comboBuilder', 'comboFigures', 'comboSearch', 'gameMethod', 'gameSkills', 'parameters', 'researchData', 'skillVersions']
        .map((name) => load(`${name}.ts`)),
    )
  const table = tableFile ? JSON.parse(readFileSync(tableFile, 'utf8')) : await versions.loadSkillTable()
  const kept = parameters.defaultParameters()

  for (const folder of folders) {
    const spec = folder.split('-').at(-1)
    const className = folder.split('-').slice(0, -1).map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')
    const of = { class: className, spec: spec[0].toUpperCase() + spec.slice(1) }
    await gameSkills.loadGameSkills(of)
    const source = research.sourceFor(of.class, of.spec)
    const game = gameSkills.loadedGameSkills(of)
    const data = gameMethod.methodDataOf({ ...source, ...of, game })
    if (!data) throw new Error(`No skill data for ${folder}`)
    const rows = gameSkills.withoutIgnored(versions.classSkills(table, of.class, of.spec), game)
    const names = new Map(rows.map(({ no, name }) => [String(no), name]))
    for (const [no, { name }] of Object.entries(game?.skills ?? {})) if (!names.has(no)) names.set(no, name)
    const nameOf = (no) => names.get(no) ?? '?'
    const skills = rows.map(({ no }) => String(no))
    const scored = { folder, skills: source.file.skills }
    const tooltip = (no) => game?.skills[no]?.damage.reduce((sum, [percent, hits]) => sum + percent * hits, 0)

    /** The most damage a use of the skill can count before any skill, or in full. */
    const most = (no) => {
      const uses = [data.source.inFull(no, undefined)]
      const starts = Object.keys(game?.skills[no]?.starts ?? {})
      for (const from of starts) {
        uses.push(data.source.inFull(no, from))
        for (const next of skills) uses.push(data.source.before(no, from, next))
      }
      return Math.max(0, ...uses.map((use) => use?.base ?? 0))
    }

    const print = (steps) => {
      const { result, speed, used, fit } = builder.scoreBuilt(steps, false, data, kept, scored)
      result.steps.forEach((step, i) => {
        const wait = steps[i].wait ? `wait ${round(step.wait, 2)} ` : ''
        console.log(
          `  ${String(i + 1).padStart(2)} ${step.skill.padEnd(6)}${nameOf(step.skill).padEnd(38)} ` +
            `start ${round(step.start, 2)} takes ${round(step.seconds, 2)} damage ${round(step.damage)} ${wait}` +
            (step.state === 'counted' ? '' : `[${step.state}]`),
        )
      })
      console.log(
        `  = ${round(result.duration, 2)} s, damage ${round(result.damage)}, ${round(result.dps)} %/s; ` +
          `attack speed ${speed}% of ${used}% (${fit}); not sure ${result.unsure}`,
      )
      return result
    }

    console.log(`## ${folder}`)
    if (mode === 'find') {
      for (const part of rest) {
        const low = part.toLowerCase()
        const found = [...names].filter(([, name]) => name.toLowerCase().includes(low))
        console.log(`${part}: ${found.map(([no, name]) => `${no} ${name}`).join('; ') || 'none'}`)
      }
    } else if (mode === 'list') {
      // number, name, cooldown in s, damage of the tooltip, damage the app counts at most
      for (const no of skills) {
        const skill = game?.skills[no]
        console.log([no, nameOf(no), skill?.cooldown ?? '', round(tooltip(no)), round(most(no))].join('\t'))
      }
    } else if (mode === 'generate') {
      const options = builder.buildingOptions(kept, scored, {}, undefined)
      const excluded = new Set(search.excludedSkills(search.DEFAULT_EXCLUSIONS, skills, data))
      for (const seconds of rest.length ? rest : ['10']) {
        const end = { kind: 'time', seconds: Number(seconds) }
        const made = search.generateCombos({ steps: [], skills, waits: false, style: 'most-damage', excluded, data, options, end })
        if (made.problem) console.log(`${seconds} s: ${JSON.stringify(made)}`)
        for (const [i, { steps }] of (made.combos ?? []).entries()) {
          console.log(`ours ${i + 1}, ${seconds} s: ${steps.map(({ skill, wait }) => (wait ? '~' : '') + skill).join(' ')}`)
          print(steps)
        }
      }
    } else if (mode === 'score') {
      const asked = rest.join(' ').split(/[\s,]+/).filter(Boolean)
      const steps = []
      for (const [at, text] of asked.entries()) {
        const step = { skill: text.replace('~', ''), wait: text.startsWith('~') }
        const place = `step ${at + 1}, ${step.skill} ${nameOf(step.skill)}`
        if (!data.source.hasTime(step.skill)) {
          console.log(`${place}: left out, no time in our data`)
          continue
        }
        const breaks = (one) => {
          const { break: stop } = builder.scoreBuilt([...steps, one], false, data, kept, scored).result
          return stop && !(stop.kind === 'last' && stop.step === steps.length + 1) ? stop : undefined
        }
        const stop = breaks(step)
        if (!stop) steps.push(step)
        else {
          const why = stop.kind === 'cooldown' ? `on cooldown, ready in ${round(stop.ready, 2)} s` : `cannot follow ${nameOf(stop.before ?? '')} (${stop.kind})`
          const waits = !step.wait && !breaks({ ...step, wait: true })
          console.log(`${place}: ${why}; ${waits ? 'put a wait before it' : 'left out'}`)
          if (waits) steps.push({ ...step, wait: true })
        }
      }
      print(steps)
      const base = (no) => ` ${no} ${nameOf(no)}: files ${round(most(no))}, tooltip ${round(tooltip(no))}`
      console.log([...new Set(steps.map(({ skill }) => skill))].map(base).join('\n'))
    } else {
      for (const no of skills) {
        const skill = game.skills[no]
        if (!skill || no === '3559') continue // Force Palm: its damage is under helper numbers
        const says = tooltip(no)
        const does = most(no)
        const notes = []
        if (says > 0 && does === 0) notes.push(`tooltip ${says}, app 0`)
        else if (says > 0 && does < says * 0.95) notes.push(`tooltip ${says}, app at most ${round(does)}`)
        const lines = [...new Set(skill.damage.map(([percent]) => percent))]
        const routes = [...Object.values(skill.starts), ...(skill.continues ? [skill.continues] : [])]
        const hits = routes.flatMap(({ pieces }) => pieces.flatMap((piece) => piece.hits ?? []))
        const seen = new Set(hits.filter((hit) => !hit.percent && hit.line !== 255).map((hit) => (hit.line - 1) % (lines.length || 1)))
        const missing = lines.filter((_, i) => !seen.has(i))
        if (missing.length && !skill.summons && !skill.hits_under && !skill.form) notes.push(`lines no attack does: ${missing.join(', ')}`)
        const buffs = skill.buffs ?? []
        const marks = buffs.filter(({ type }) => type === 34).map(({ group, level, seconds }) => `${group}/${level} ${seconds} s`)
        const asks = buffs.filter(({ type }) => type === 16).map(({ params }) => params[0])
        if (marks.length) notes.push(`marker ${marks.join(', ')}`)
        if (asks.length) notes.push(`ends group ${asks.join(', ')}`)
        if (skill.hits_check && !/^same/.test(skill.hits_check)) notes.push(`hits: ${skill.hits_check}`)
        if (notes.length) console.log(`  ${no} ${skill.name}: ${notes.join('; ')}`)
      }
    }
  }
} finally {
  await server.close()
  rmSync(cacheDir, { recursive: true, force: true })
}
