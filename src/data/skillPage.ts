// What the Skills page shows of a skill, worked out from the
// game-skills.json of its class and spec (app-screens.md, "Skills"). The
// frames are those of `gameTimes.ts`, 60 a second, rounded; the damage of an
// attack is the DPS method's (`gameMethod.ts`). No component works any of it out.
import { additionsOf, strongerOf, type Addition, type Stronger } from './classMechanics.ts'
import { givesText } from './format.ts'
import { attackDamages, filesDamage, hitsKnown, lacksLine, type FilesDamage } from './gameMethod.ts'
import { landingHits, specFolder } from './gameSkills.ts'
import type {
  GameBuff,
  GameChange,
  GameCuts,
  GameDamage,
  GameHit,
  GameRoute,
  GameSkill,
  GameSkillsFile,
  IgnoredSkill,
} from './gameSkills.ts'
import { pieceTime, routeTime } from './gameTimes.ts'
import { sourceText, type LeftOut, type SourceText } from './ourChanges.ts'

const number = (value: number) => value.toLocaleString('en-US', { maximumFractionDigits: 2 })
const plain = (value: number) => String(Number(value.toFixed(2)))
const percent = (value: number) => `${number(value)}%`
const totalDamage = (lines: readonly GameDamage[]) =>
  lines.reduce((sum, [each, hits]) => sum + each * hits, 0)
const totalHits = (lines: readonly GameDamage[]) => lines.reduce((sum, [, hits]) => sum + hits, 0)

/** The attacks a Succession passive adds to a route, that surely land: passive, percentage. */
const addedHits = (route: GameRoute) =>
  route.pieces
    .flatMap((piece) => piece.passive_hits ?? [])
    .filter((hit) => hit.needs === undefined)
    .map((hit) => ({ passive: hit.skill, damage: hit.percent.reduce((sum, one) => sum + one, 0) }))
    .filter(({ damage }) => damage > 0)

/** Those of the route the figures are of: the one with the files' hits, or the best with all the tooltip's. */
function addedToFigures(skill: GameSkill) {
  if (skill.damage.length === 0 || !hitsKnown(skill)) return []
  const files = filesDamage(skill)
  const routes = routesOf(skill)
  if (files) return addedHits(routes[files.from === 'held' ? routes.length - 1 : files.from - 1].route)
  const damageOf = (hits: ReturnType<typeof addedHits>) =>
    hits.reduce((sum, hit) => sum + hit.damage, 0)
  return routes
    .filter(({ route }) => hitsOf(route).length === totalHits(skill.damage))
    .map(({ route }) => addedHits(route))
    .reduce((best, hits) => (damageOf(hits) > damageOf(best) ? hits : best), [])
}

/** What the mechanic of its class makes of a skill (decision 0080). */
type Mechanic = { stronger?: Stronger; added: readonly Addition[] }
const mechanicOf = (file: GameSkillsFile, no: string): Mechanic => ({
  stronger: strongerOf(specFolder(file), no),
  added: additionsOf(specFolder(file), no),
})
/**
 * What of it the figures count: they are of one use, played in full. Of what
 * comes only in some starts of the skill, the most that one start brings.
 */
const always = ({ stronger, added }: Mechanic): Mechanic => {
  const most = added
    .filter((one) => one.starts)
    .reduce<Addition | undefined>((best, one) => (best && best.percent * best.hits >= one.percent * one.hits ? best : one), undefined)
  return {
    ...(stronger && !stronger.starts && { stronger }),
    added: added.filter((one) => !one.left_early && (!one.starts || one === most)),
  }
}

/**
 * The damage and the number of all hits of a skill: the tooltip's, or the
 * files' when they give more hits, those a Succession passive adds, and
 * what its class adds.
 */
function allHits(skill: GameSkill, mechanic: Mechanic): { damage: number; hits: number } {
  const { damage, hits } = filesDamage(skill) ?? {
    damage: totalDamage(skill.damage),
    hits: totalHits(skill.damage),
  }
  const added = addedToFigures(skill)
  return {
    damage:
      added.reduce((sum, hit) => sum + hit.damage, damage) * (mechanic.stronger?.by ?? 1) +
      mechanic.added.reduce((sum, { percent: each, hits: count }) => sum + each * count, 0),
    hits: mechanic.added.reduce((sum, one) => sum + one.hits, hits + added.length),
  }
}

/** "26 hits of 953% from Succession: Feathers of Lemoria". None: no passive adds any. */
function addedText(file: GameSkillsFile, added: ReturnType<typeof addedHits>): string | undefined {
  const counts = new Map<string, number>()
  for (const { passive, damage } of added) {
    const from = `${percent(damage)} from ${nameOf(file.passives?.[passive], String(passive))}`
    counts.set(from, (counts.get(from) ?? 0) + 1)
  }
  if (counts.size === 0) return undefined
  return [...counts].map(([from, count]) => `${hitsText(count)} of ${from}`).join(' and ')
}

/** "2360% x2, 2360% x1": the damage lines as the tooltip gives them. */
export const damageLines = (lines: readonly GameDamage[]) =>
  lines.map(([each, hits]) => `${plain(each)}% x${hits}`).join(', ') || 'No damage'
/** "10 s", "no cooldown". */
export const cooldownText = (value: number) => (value > 0 ? `${plain(value)} s` : 'no cooldown')
/** Two skills have no name in the game: their number stands in. */
export const nameOf = (skill: { name: string } | undefined, no: string) => skill?.name || no

/** The name without "Prime:", "Absolute:" and the like, which the list is ordered by. */
const bareName = (name: string) => name.replace(/^[^:]+:\s*/, '')
const byName = (a: string, b: string) =>
  bareName(a).localeCompare(bareName(b), 'en') || a.localeCompare(b, 'en')

/** "Read from the game's files. Client 3554, NA/EU, 2026-12-24." */
export const readFrom = (client: number, region: string, date: string) =>
  `Read from the game's files. Client ${client}, ${region}, ${date}.`

export type SkillRow = {
  no: string
  name: string
  /** "13,910%, 10 s". Of a skill left out: nothing. */
  line: string
  mark?: 'Changed' | 'Changed, left out'
}

/** The skills of a class: those with damage first, each part by name. A skill we left out is among them. */
export function skillRows(
  file: GameSkillsFile,
  leftOutOf: (no: string) => LeftOut | undefined,
): SkillRow[] {
  const rows = [
    ...Object.entries(file.skills).map(([no, skill]) => ({
      no,
      name: nameOf(skill, no),
      line: `${skill.damage.length > 0 ? percent(allHits(skill, always(mechanicOf(file, no))).damage) : 'No damage'}, ${cooldownText(skill.cooldown)}`,
      mark: skill.changed ? ('Changed' as const) : undefined,
      damaged: skill.damage.length > 0,
    })),
    ...Object.entries(file.ignored).map(([no, skill]) => ({
      no,
      name: nameOf(skill, no),
      line: '',
      mark: 'Changed, left out' as const,
      damaged: (leftOutOf(no)?.was.damage.length ?? 0) > 0,
    })),
  ]
  return rows
    .sort((a, b) => Number(b.damaged) - Number(a.damaged) || byName(a.name, b.name))
    .map(({ no, name, line, mark }) => ({ no, name, line, mark }))
}

/** The rows whose name has these letters, capitals or not. */
export const searchRows = (rows: readonly SkillRow[], search: string) =>
  rows.filter(({ name }) => name.toLowerCase().includes(search.trim().toLowerCase()))

export type Figure = {
  label: string
  value: string
  main?: boolean
  /** What was read automatically, for a value we changed. */
  read?: string
}

/** The PvP share, from the one tooltip line that gives it for the whole skill. */
const pvpShare = (tooltip: readonly string[]) =>
  tooltip.map((line) => /^([\d.,]+%) damage in PvP only$/.exec(line)?.[1]).find(Boolean)

const NO_VALUE = 'no value'

function figures(skill: GameSkill, all: Mechanic): Figure[] {
  const mechanic = always(all)
  const read = (field: string, text: (value: never) => string) => {
    const change = skill.changed?.find((one) => one.field === field)
    if (!change) return undefined
    return change.game === null ? NO_VALUE : text(change.game as never)
  }
  const { damage, hits } = allHits(skill, mechanic)
  const without = allHits(skill, { added: [] })
  const more = mechanic.stronger !== undefined || mechanic.added.length > 0
  // Without what only a class sheet gives.
  const sheet = (of: (lines: readonly GameDamage[]) => number) =>
    (skill.sheet ?? []).reduce((sum, one) => sum + of(one.damage) - of(one.game), 0)
  const pvp = pvpShare(skill.tooltip)
  const shown: (Figure | false)[] = [
    hits > 0 && {
      label: hits === 1 ? 'Damage' : hits === 2 ? 'Damage, both hits' : 'Damage, all hits',
      value: percent(damage),
      main: true,
      read:
        read('damage', (lines: readonly GameDamage[]) => percent(totalDamage(lines))) ??
        (skill.sheet || more ? percent(without.damage - sheet(totalDamage)) : undefined),
    },
    hits > 0 && {
      label: 'Hits',
      value: String(hits),
      read:
        read('damage', (lines: readonly GameDamage[]) => String(totalHits(lines))) ??
        (skill.sheet || mechanic.added.length > 0 ? String(without.hits - sheet(totalHits)) : undefined),
    },
    {
      label: 'Cooldown',
      value: skill.cooldown > 0 ? cooldownText(skill.cooldown) : 'None',
      read: read('cooldown', cooldownText),
    },
    (skill.crit > 0 || changedField(skill, 'crit')) && {
      label: 'Critical hit rate',
      value: `+${plain(skill.crit)}%`,
      read: read('crit', (value: number) => `+${plain(value)}%`),
    },
    ...(['mp', 'stamina', 'hp'] as const).map(
      (field) =>
        (skill[field] > 0 || changedField(skill, field)) && {
          label: COST[field],
          value: number(skill[field]),
          read: read(field, number),
        },
    ),
    pvp !== undefined && { label: 'Of the damage in PvP', value: pvp },
  ]
  return shown.filter((figure) => figure !== false)
}

const changedField = (skill: GameSkill, field: string) =>
  skill.changed?.some((one) => one.field === field) ?? false

const COST = { mp: 'MP', stamina: 'Stamina', hp: 'HP' } as const

export type ChangeText = {
  /** "Changed by us: damage", "Added by us: cooldown". */
  title: string
  why: string
  ours: string
  read: string
  source: SourceText
}

const FIELD_NAMES: Readonly<Record<string, string>> = {
  crit: 'critical hit rate',
  mp: 'MP',
  hp: 'HP',
  buffs: 'buffs and debuffs',
}

/** A field's value in words. */
export function fieldText(field: string, value: unknown): string {
  if (value === null || value === undefined) return NO_VALUE
  if (field === 'damage') return damageLines(value as readonly GameDamage[])
  if (field === 'cooldown') return cooldownText(value as number)
  if (field === 'crit') return `+${plain(value as number)}%`
  if (field === 'buffs') return (value as readonly GameBuff[]).map(buffName).join(', ') || 'None'
  return typeof value === 'number' ? number(value) : String(value)
}

const changeTexts = (skill: GameSkill): ChangeText[] =>
  (skill.changed ?? []).map(({ field, game, kind, why, source }) => ({
    title: `${kind === 'fill' ? 'Added' : 'Changed'} by us: ${FIELD_NAMES[field] ?? field}`,
    why,
    ours: fieldText(field, skill[field as keyof GameSkill]),
    read: fieldText(field, game),
    source: sourceText(source),
  }))

/** Damage that only a class sheet gives (decision 0076). */
const sheetTexts = (skill: GameSkill): ChangeText[] =>
  (skill.sheet ?? []).map(({ what, game, damage, why, source }) => ({
    title: `From a class sheet: ${what}`,
    why,
    ours: damageLines(damage),
    read: damageLines(game),
    source: sourceText(source),
  }))

/** What the mechanic of the class adds, in words (decision 0080). */
export function mechanicTexts(file: GameSkillsFile, no: string): ChangeText[] {
  const { stronger, added } = mechanicOf(file, no)
  const title = ({ what, source }: Addition | Stronger) =>
    `${source ? 'From a class sheet' : 'Added by us'}: ${what}`
  return [
    ...(stronger
      ? [
          {
            title: title(stronger),
            why: stronger.why,
            ours: `${plain(stronger.by)} times the damage of each hit`,
            read: NO_VALUE,
            source: sourceText(stronger.source ?? ''),
          },
        ]
      : []),
    ...added.map((one) => ({
      title: title(one),
      why: one.why,
      ours: `${hitsText(one.hits)} of ${plain(one.percent)}%`,
      read: NO_VALUE,
      source: one.source ? sourceText(one.source) : { text: 'The tooltips of the game' },
    })),
  ]
}

/** Crowd control, buff type 14, by its kind (game-files/effects.md). */
const CONTROL: Readonly<Record<number, string>> = {
  1: 'Knockback',
  4: 'Stun',
  6: 'Stiffness',
  7: 'Bound',
  12: 'Floating',
  13: 'Air Smash',
  14: 'Down Smash',
}
const controlOf = (buff: GameBuff) => (buff.type === 14 ? CONTROL[buff.params[0]] : undefined)

function buffName(buff: GameBuff): string {
  return (
    (buff.gives && givesText(buff.gives)) ||
    controlOf(buff) ||
    `Not known: effect type ${buff.type}`
  )
}

/** The buffs of a hit's list that are in the skill's own: a hit with its own damage names another skill's. */
function hitBuffs(skill: GameSkill, hit: GameHit, to: 'buffs' | 'pvp'): readonly number[] {
  if (hit.percent || skill.hits_under !== undefined) return []
  return (hit[to] ?? []).filter((place) => skill.buffs[place] !== undefined)
}

type NamedRoute = { id: string; label: string; route: GameRoute }

const HELD = 'held'

/** The starts of a skill in the file's order, then the route with the key held. */
function routesOf(skill: GameSkill): NamedRoute[] {
  const starts = Object.entries(skill.starts).map(([id, route], i) => ({
    id,
    label: `Start ${i + 1}`,
    route,
  }))
  return skill.continues ? [...starts, { id: HELD, label: 'Key held', route: skill.continues }] : starts
}

const hitsOf = (route: GameRoute) => route.pieces.flatMap(landingHits)
const frames = (time: number) => Math.round(time)

/** "Start 2 of 3", "Start 1 of 1": the start `id` of a skill. */
function startOf(skill: GameSkill | undefined, id: string): string {
  const ids = Object.keys(skill?.starts ?? {})
  return `Start ${ids.indexOf(id) + 1} of ${ids.length}`
}

/** The conditions nobody could judge, all of them needed, in words; never the file's own text. */
const conditionsText = (raw: readonly string[], file: GameSkillsFile) =>
  `Not sure: ${[...new Set(raw.map((one) => conditionText(one, file)))].join(', ')}`

function conditionText(raw: string, file: GameSkillsFile): string {
  const learned = /^not learned\((\d+)/.exec(raw)?.[1]
  if (learned) {
    const name = file.skills[learned]?.name || file.ignored[learned]?.name
    return `only while ${name || `skill ${learned}`} is not learned`
  }
  if (/\brage\b/.test(raw)) return "needs Black Spirit's Rage"
  if (/\bendurance\b/.test(raw)) return 'needs stamina'
  return 'needs something we could not read'
}

export type Cancel = {
  /** Unique in its list. */
  id: string
  /** The other skill. */
  no: string
  name: string
  /** The first frame the next skill can start. */
  frame: number
  /** "0 of 2", "All", "No hits". */
  landed: string
  /** Whether cancelling at `frame` loses hits. */
  loses: boolean
  /** The first frame after every hit. None: no way out after them. */
  afterHits?: number
  /** The start of the next skill it leads to: "Start 2 of 3", "Start 1 of 1". */
  start: string
  /** "Not sure: needs stamina". */
  condition?: string
  /** Cancels from: the start of the other skill the frame counts from. */
  from?: string
}

/**
 * Whether each attack of the files is a hit on one enemy, so that they can be
 * counted. Else there are more attacks than hits, and the page says "All".
 */
const countable = (skill: GameSkill) => !skill.hits_check?.includes('on one enemy')

function landedText(landed: number, total: number, counts: boolean): string {
  if (total === 0) return 'No hits'
  if (counts) return `${landed} of ${total}`
  return landed === 0 ? 'None' : landed >= total ? 'All' : 'Some'
}

function cancelOf(
  file: GameSkillsFile,
  source: GameSkill,
  route: GameRoute,
  into: string,
  cuts: GameCuts,
  attackSpeed: number,
): Omit<Cancel, 'id' | 'no' | 'name'> | undefined {
  const first = cuts.both ?? cuts.early ?? cuts.after_hits
  if (!first) return undefined
  const after = cuts.both ?? cuts.after_hits
  const total = hitsOf(route).length
  return {
    frame: frames(routeTime(route.pieces, attackSpeed, first)),
    landed: landedText(first[3], total, countable(source)),
    loses: first[3] < total,
    afterHits: after && frames(routeTime(route.pieces, attackSpeed, after)),
    start: startOf(file.skills[into], first[2]),
    condition: first[4] && conditionsText(first[4], file),
  }
}

/** Every skill a route can be cancelled into, the first possible first. */
function cancelsInto(
  file: GameSkillsFile,
  skill: GameSkill,
  route: GameRoute,
  attackSpeed: number,
): Cancel[] {
  return Object.entries(route.cuts)
    .flatMap(([no, cuts]) => {
      const cancel = cancelOf(file, skill, route, no, cuts, attackSpeed)
      return cancel ? [{ id: no, no, name: nameOf(file.skills[no], no), ...cancel }] : []
    })
    .sort((a, b) => a.frame - b.frame || byName(a.name, b.name))
}

/** Every skill of the class that can be cancelled into `no`: one row for each of its starts, by name. */
function cancelsFrom(file: GameSkillsFile, no: string, attackSpeed: number): Cancel[] {
  return Object.entries(file.skills)
    .map(([other, skill]) => ({ other, skill, name: nameOf(skill, other) }))
    .sort((a, b) => byName(a.name, b.name))
    .flatMap(({ other, skill, name }) =>
      routesOf(skill).flatMap(({ id, label, route }) => {
        const cuts = route.cuts[no]
        const cancel = cuts && cancelOf(file, skill, route, no, cuts, attackSpeed)
        if (!cancel) return []
        const from = id === HELD ? label : startOf(skill, id)
        return [{ id: `${other} ${id}`, no: other, name, ...cancel, from }]
      }),
    )
}

export type TimelinePiece = { no: number; speed: string; from: number; to: number }
/** Skills that can start at one frame; `loses` when hits are lost there. */
export type TimelineRow = {
  frame: number
  loses: boolean
  skills: readonly { no: string; name: string }[]
}
export type Timeline = {
  /** "Start 1: 325 frames, hits at 163 and 166, cancels from frame 109", for screen readers. */
  label: string
  frames: number
  /** The frames written along the top. */
  ticks: readonly number[]
  pieces: readonly TimelinePiece[]
  /** The frames the hits land at. */
  hits: readonly number[]
  /** "Hits 1 and 2", "All hits". */
  hitsLabel: string
  rows: readonly TimelineRow[]
}

/** The rows of the timeline: a skill with hits lost at its first frame is there again once they have landed. */
function timelineRows(cancels: readonly Cancel[]): TimelineRow[] {
  const rows = new Map<string, { frame: number; loses: boolean; skills: { no: string; name: string }[] }>()
  const add = (frame: number, loses: boolean, { no, name }: Cancel) => {
    const key = `${frame} ${loses}`
    const row = rows.get(key) ?? { frame, loses, skills: [] }
    row.skills.push({ no, name })
    rows.set(key, row)
  }
  for (const cancel of cancels) {
    const { frame, loses, afterHits } = cancel
    add(frame, loses, cancel)
    if (loses && afterHits !== undefined) add(afterHits, false, cancel)
  }
  return [...rows.values()]
    .map((row) => ({ ...row, skills: row.skills.sort((a, b) => byName(a.name, b.name)) }))
    .sort((a, b) => a.frame - b.frame || Number(b.loses) - Number(a.loses))
}

/** "The 5 skills that can start at frame 23 come first." */
export function groupText({ frame, loses, skills }: TimelineRow): string {
  const at = `can start at frame ${frame}${loses ? ', losing hits,' : ''}`
  return skills.length === 1
    ? `The skill that ${at} comes first.`
    : `The ${skills.length} skills that ${at} come first.`
}

/**
 * The cancels with the ones of a group first, each part in the order it had.
 * By number: a skill that loses hits is in two groups and has one cancel,
 * with the frame of the first.
 */
export function groupFirst(cancels: readonly Cancel[], group: TimelineRow) {
  const nos = new Set(group.skills.map(({ no }) => no))
  const isIn = ({ no }: Cancel) => nos.has(no)
  return {
    first: cancels.filter(isIn),
    others: cancels.filter((cancel) => !isIn(cancel)),
  }
}

/** Every 30 frames, and twice as far apart as often as it takes to have at most 14. */
function ticksOf(total: number): number[] {
  let step = 30
  while (total / step > 14) step *= 2
  return Array.from({ length: Math.floor(total / step) + 1 }, (_, i) => i * step)
}

function hitsLabel(count: number, counts: boolean): string {
  if (!counts) return 'All hits'
  if (count === 1) return 'Hit 1'
  return count === 2 ? 'Hits 1 and 2' : `Hits 1 to ${count}`
}

/** 60ths of a second at which each piece begins, and each of its hits lands. */
function played(route: GameRoute, attackSpeed: number) {
  let at = 0
  return route.pieces.map((piece) => {
    const from = at
    const lasts = pieceTime(piece, piece.end, attackSpeed)
    at += lasts
    const hits = landingHits(piece).map((hit) => from + pieceTime(piece, hit.frame, attackSpeed))
    return { piece, from, to: at, lasts, hits }
  })
}

export type HitRow = { no: number; damage: string; frame: number; gives: string }

/**
 * Whether the damage lines of the attacks add up to the tooltip's damage
 * wherever a route has as many attacks as the tooltip has hits and none of
 * its lines comes from another way of using the skill. Else the damage of
 * each hit may be wrong, and only what all do together is known.
 */
const linesAddUp = (skill: GameSkill) =>
  routesOf(skill).every(({ route }) => {
    const hits = hitsOf(route)
    if (hits.length !== totalHits(skill.damage) || hits.some((hit) => hit.percent)) return true
    if (lacksLine(skill, route.pieces)) return true
    const together = attackDamages(skill, route.pieces).reduce((sum, damage) => sum + damage, 0)
    return Math.abs(together - totalDamage(skill.damage)) < 0.5
  })

/** A short message: what it is about, then the numbers. */
export type SkillNote = { title: string; text: string }

/** What the page says of a skill whose figures are the files' and not the tooltip's. */
function inconsistentNote(file: GameSkillsFile, skill: GameSkill): SkillNote | undefined {
  const files = filesDamage(skill)
  if (!files) return undefined
  const tooltip = `The tooltip gives ${percent(totalDamage(skill.damage))} in ${hitsText(totalHits(skill.damage))}`
  const added = addedText(file, addedToFigures(skill))
  const from =
    files.from === 'held' ? ' with the key held' : files.from > 1 ? ` from Start ${files.from}` : ''
  const read = `the hits read from the files add up to ${percent(files.damage)} in ${files.hits}${from}. The figures above are from the files${added ? `, with ${added}` : ''}.`
  return withoutMax(skill, files)
    ? {
        title: 'The tooltip and the files count the hits differently.',
        text: `${tooltip}, not counting any "max" hits; ${read}`,
      }
    : { title: 'The tooltip and the files do not agree.', text: `${tooltip}; ${read}` }
}

const hitsText = (count: number) => `${count} ${count === 1 ? 'hit' : 'hits'}`
/** Whether the files' hits are not those the tooltip's lines promise: a "max" in a line can account for them. */
const withoutMax = (skill: GameSkill, files: FilesDamage) => files.hits !== skill.tooltip_hits

/** The hits of a route, when each has a damage and a frame of its own. */
function hitRows(skill: GameSkill, route: GameRoute, landing: readonly number[]): HitRow[] {
  if (!hitsKnown(skill)) return []
  const damages = attackDamages(skill, route.pieces)
  return hitsOf(route).map((hit, i) => ({
    no: i + 1,
    damage: damages[i] > 0 ? percent(damages[i]) : 'None',
    frame: landing[i],
    gives: [...new Set(hitBuffs(skill, hit, 'buffs').map((place) => buffName(skill.buffs[place])))].join(', '),
  }))
}

export type PieceRow = {
  no: number
  animation: string
  speed: string
  changes: string
  hits: string
  attackSpeed: string
  begins: number
  lasts: number
}

const times = (value: number) => `${plain(value)}x`

function changeText(change: GameChange): string {
  if ('speed' in change) {
    const lasts = change.seconds > 0 ? ` for ${plain(change.seconds)} s` : ''
    return `${times(change.speed)} from ${plain(change.frame)}${lasts}`
  }
  return `slowed to ${times(change.slow_rate)} from ${plain(change.frame)} for ${plain(change.slow_seconds)} s`
}

function pieceRows(route: GameRoute, attackSpeed: number): PieceRow[] {
  return played(route, attackSpeed).map(({ piece, from, lasts }, i) => ({
    no: i + 1,
    animation: `${plain(piece.start)} to ${plain(piece.end)}`,
    speed: times(piece.speed),
    changes: (piece.changes ?? []).map(changeText).join(', ') || 'None',
    hits: landingHits(piece).map((hit) => plain(hit.frame)).join(', ') || 'None',
    attackSpeed: piece.scales ? 'Yes' : 'No',
    begins: frames(from),
    lasts: frames(lasts),
  }))
}

export type BuffRow = { what: string; to: string; when: string; lasts: string; group: string }

/** "Hit 1", "Hits 1 and 3", "Hits 1 to 4". */
function hitNumbers(numbers: readonly number[]): string {
  if (numbers.length === 1) return `Hit ${numbers[0]}`
  const last = numbers[numbers.length - 1]
  if (numbers.length > 2 && last - numbers[0] === numbers.length - 1) {
    return `Hits ${numbers[0]} to ${last}`
  }
  return `Hits ${numbers.slice(0, -1).join(', ')} and ${last}`
}

/** Every buff of the skill, with the hits of the route that give it. */
function buffRows(skill: GameSkill, route: GameRoute | undefined): BuffRow[] {
  const hits = route ? hitsOf(route) : []
  const every = routesOf(skill).flatMap((one) => hitsOf(one.route))
  return skill.buffs.map((buff, place) => {
    const givenBy = (hit: GameHit, to: 'buffs' | 'pvp') => hitBuffs(skill, hit, to).includes(place)
    const numbers = hits.flatMap((hit, i) =>
      givenBy(hit, 'buffs') || givenBy(hit, 'pvp') ? [i + 1] : [],
    )
    const monsters = every.some((hit) => givenBy(hit, 'buffs'))
    const players = every.some((hit) => givenBy(hit, 'pvp'))
    const onHit = monsters || players
    // Crowd control no hit names is not given to the player who uses the skill.
    const loose = !onHit && buff.type === 14
    const seconds = buff.type === 14 ? buff.params[1] / 1000 : buff.seconds
    return {
      what: buffName(buff),
      to: monsters
        ? players
          ? 'Monsters and players'
          : 'Monsters'
        : players
          ? 'Players'
          : loose
            ? 'Not known'
            : buff.gives?.monster_dp || buff.gives?.monster_magic_dp
              ? 'Monsters'
              : 'You',
      when:
        numbers.length > 0
          ? countable(skill)
            ? hitNumbers(numbers)
            : 'On hits'
          : onHit
            ? 'On hits of another start'
            : loose
              ? 'Not known'
              : 'On use',
      lasts: seconds > 0 ? `${plain(seconds)} s` : 'Not given',
      group: buff.group > 0 ? `${buff.group}, level ${buff.level}` : 'None',
    }
  })
}

export type Fact = { label: string; value: string }

function hitsInTooltip(skill: GameSkill): string {
  const files = filesDamage(skill)
  if (files) {
    const max = withoutMax(skill, files) ? ' without any "max"' : ''
    return `${totalHits(skill.damage)}${max}, the files have ${files.hits}`
  }
  const same =
    skill.hits_check === 'same' || skill.hits_check === 'same, line by line'
      ? ', the same as the attacks in the files'
      : skill.hits_check === 'same, with a key held or pressed'
        ? ', the same as the attacks in the files with the key held'
        : ''
  return skill.tooltip_hits > 0 ? `${skill.tooltip_hits}${same}` : 'None'
}

function facts(no: string, skill: GameSkill): Fact[] {
  const cost = (value: number, name: string) => (value > 0 ? `${number(value)} ${name}` : `no ${name}`)
  const costs = [cost(skill.mp, 'MP'), cost(skill.stamina, 'stamina'), cost(skill.hp, 'HP')].join(', ')
  return [
    { label: 'Skill number', value: no },
    { label: 'Keys', value: skill.keys.join(', ') || 'None given' },
    { label: 'Costs', value: costs.charAt(0).toUpperCase() + costs.slice(1) },
    { label: 'Hits in the tooltip', value: hitsInTooltip(skill) },
    { label: 'Only from a quick slot', value: skill.quick_slot_only ? 'Yes' : 'No' },
  ]
}

const thenText = (line: string) => line.replace(/\s*->\s*/g, ' then ')

/** "SHIFT + F, Can be added to a Quick Slot. Skill 5493." */
const keysLine = (keys: readonly string[], no: string) =>
  `${keys.length > 0 ? `${keys.join(', ')}. ` : ''}Skill ${no}.`

export type StartOption = { id: string; label: string; frames: number }

export type SkillDetails = {
  no: string
  name: string
  keys: string
  figures: readonly Figure[]
  /** Set when the figures are the files', which give more hits than the tooltip: both, in words. */
  inconsistent?: SkillNote
  changes: readonly ChangeText[]
  /** The skills we left out that the app uses this one in place of. */
  standsFor: readonly { no: string; name: string }[]
  effects: readonly string[]
  /** None: the files have no frames for it. */
  starts: readonly StartOption[]
  /** The start that is shown. */
  start: string
  /** "Start 1 takes 325 frames (5.4 s) if nothing cancels it." and what the other starts take. */
  takes: string
  others: string
  hits: readonly HitRow[]
  /** Hits of the start that a passive adds, which `hits` does not have: "26 hits of 953% from …". */
  added?: string
  /** The hits do not add up to the tooltip's damage: that of each may be wrong. */
  hitsInDoubt: boolean
  timeline?: Timeline
  into: readonly Cancel[]
  from: readonly Cancel[]
  /** How many different skills are in `from`. */
  fromSkills: number
  pieces: readonly { id: string; title: string; rows: readonly PieceRow[] }[]
  buffs: readonly BuffRow[]
  facts: readonly Fact[]
}

/**
 * Everything the page shows of one skill at an attack speed bonus (0.2 is
 * +20%). `start` is the start chosen; with none, the first that has hits.
 */
export function skillDetails(
  file: GameSkillsFile,
  no: string,
  attackSpeed: number,
  start?: string,
): SkillDetails | undefined {
  const skill = file.skills[no]
  if (!skill) return undefined
  const routes = routesOf(skill)
  const chosen =
    routes.find(({ id }) => id === start) ??
    routes.find(({ route }) => hitsOf(route).length > 0) ??
    routes[0]
  const starts = routes.map(({ id, label, route }) => ({
    id,
    label,
    frames: frames(routeTime(route.pieces, attackSpeed)),
  }))
  const into = chosen ? cancelsInto(file, skill, chosen.route, attackSpeed) : []
  const from = cancelsFrom(file, no, attackSpeed)
  const pieces = chosen ? played(chosen.route, attackSpeed) : []
  const landing = pieces.flatMap(({ hits }) => hits.map(frames))
  const shown = starts.find(({ id }) => id === chosen?.id)
  const hits = chosen ? hitRows(skill, chosen.route, landing) : []
  return {
    no,
    name: nameOf(skill, no),
    keys: keysLine(skill.keys, no),
    figures: figures(skill, mechanicOf(file, no)),
    inconsistent: inconsistentNote(file, skill),
    changes: [...changeTexts(skill), ...sheetTexts(skill), ...mechanicTexts(file, no)],
    standsFor: Object.entries(file.ignored).flatMap(([gone, { name, use }]) =>
      String(use) === no ? [{ no: gone, name: name || gone }] : [],
    ),
    effects: skill.tooltip.map(thenText),
    starts,
    start: shown?.id ?? '',
    ...startTexts(nameOf(skill, no), starts, shown, landing.length === 0 && skill.damage.length > 0),
    hits,
    added: chosen && addedText(file, addedHits(chosen.route)),
    hitsInDoubt: hits.length > 0 && !filesDamage(skill) && !linesAddUp(skill),
    timeline:
      chosen && shown
        ? {
            label: timelineLabel(shown, landing, into),
            frames: shown.frames,
            ticks: ticksOf(shown.frames),
            pieces: pieces.map(({ piece, from: begins, to }, i) => ({
              no: i + 1,
              speed: times(piece.speed),
              from: begins,
              to,
            })),
            hits: landing,
            hitsLabel: hitsLabel(landing.length, countable(skill)),
            rows: timelineRows(into),
          }
        : undefined,
    into,
    from,
    fromSkills: new Set(from.map((cancel) => cancel.no)).size,
    pieces: routes.map(({ id, label, route }, i) => ({
      id,
      title: `${label}, ${starts[i].frames} frames`,
      rows: pieceRows(route, attackSpeed),
    })),
    buffs: buffRows(skill, chosen?.route),
    facts: facts(no, skill),
  }
}

function startTexts(
  name: string,
  starts: readonly StartOption[],
  shown: StartOption | undefined,
  noHits: boolean,
) {
  if (!shown) return { takes: '', others: '' }
  const long = `${shown.frames} frames (${(shown.frames / 60).toFixed(1)} s)`
  const what = shown.id === HELD ? 'With the key held it' : starts.length > 1 ? shown.label : 'It'
  const takes = `${what} takes ${long} if nothing cancels it.${noHits ? ' It has no hits in the files.' : ''}`
  // A list of more than three starts says how long each one takes.
  const rest = starts.length > 3 ? [] : starts.filter(({ id }) => id !== shown.id)
  const times = rest
    .map(({ id, label, frames: long }) => `${id === HELD ? 'with the key held it' : label.toLowerCase()} takes ${long}`)
    .join(', ')
  const listed = times && `${times.charAt(0).toUpperCase()}${times.slice(1)}.`
  const count = starts.filter(({ id }) => id !== HELD).length
  const counted = count > 3 && `${name} has ${count} starts.`
  const several = count > 1
  return {
    takes,
    others: [listed, counted, several && 'The skill before decides which start you get.'].filter(Boolean).join(' '),
  }
}

function timelineLabel(shown: StartOption, hits: readonly number[], into: readonly Cancel[]): string {
  const landing = hits.length > 0 ? `, hits at ${[...new Set(hits)].join(', ')}` : ', no hits'
  const first = into.length > 0 ? `, cancels from frame ${into[0].frame}` : ', no cancels'
  return `${shown.label}: ${shown.frames} frames${landing}${first}`
}

export type LeftOutDetails = {
  no: string
  name: string
  keys: string
  why: string
  source: SourceText
  /** The skill the app uses in its place, and both side by side. */
  used?: { no: string; name: string }
  compared: readonly { label: string; read: string; used: string }[]
}

const NOT_SAID = 'Not in its tooltip'

/** What a tooltip says of the rows of the comparison that no field holds. */
function said({ tooltip, keys }: Pick<IgnoredSkill, 'tooltip' | 'keys'>) {
  const crit = tooltip.flatMap((line) => /^Critical Hit Rate (\+\d+%(?: \(Pv[EP] only\))?)$/.exec(line)?.[1] ?? [])
  const protection = tooltip.filter((line) => /^(- )?(Super Armor|Forward Guard|Invincible)/.test(line))
  const pvp = pvpShare(tooltip)
  return {
    crit: crit.join(', ') || NOT_SAID,
    protection: protection.map(thenText).join(', ') || NOT_SAID,
    pvp: pvp ? `${pvp} of the damage` : NOT_SAID,
    keys: keys.join(', ') || 'None given',
  }
}

/** A skill we left out, beside the one the app uses in its place. */
export function leftOutDetails(
  file: GameSkillsFile,
  no: string,
  entry: LeftOut | undefined,
): LeftOutDetails | undefined {
  const skill = file.ignored[no]
  if (!skill) return undefined
  const usedNo = skill.use === undefined ? undefined : String(skill.use)
  const used = usedNo === undefined ? undefined : file.skills[usedNo]
  const shown = {
    no,
    name: nameOf(skill, no),
    keys: keysLine(skill.keys, no),
    why: skill.why,
    source: sourceText(skill.source),
  }
  if (!used || usedNo === undefined) return { ...shown, compared: [] }
  const mine = said(skill)
  const theirs = said(used)
  const details = skillDetails(file, usedNo, 0)
  const hits = details?.timeline?.hits.length ?? 0
  const cancels = details?.into.length ?? 0
  const row = (label: string, read: string, inApp: string) => ({ label, read, used: inApp })
  return {
    ...shown,
    used: { no: usedNo, name: nameOf(used, usedNo) },
    compared: [
      row('Name', nameOf(skill, no), nameOf(used, usedNo)),
      ...(entry
        ? [
            row('Damage', damageLines(entry.was.damage), damageLines(used.damage)),
            row('Cooldown', cooldownText(entry.was.cooldown), cooldownText(used.cooldown)),
          ]
        : []),
      row('Critical hit rate', mine.crit, theirs.crit),
      row('Protection', mine.protection, theirs.protection),
      row('In PvP', mine.pvp, theirs.pvp),
      row('Keys', mine.keys, theirs.keys),
      ...(skill.attacks === 0
        ? [
            row(
              'Attacks and cancels',
              'None found',
              `${hits} ${hits === 1 ? 'hit' : 'hits'}, ${cancels} ${cancels === 1 ? 'cancel' : 'cancels'}`,
            ),
          ]
        : []),
    ],
  }
}
