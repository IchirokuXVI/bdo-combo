// A class and spec from the game's files as a source of the DPS method
// (dps-method.md, "A class from the game's files"; decisions 0048 and 0049):
// the times, hits, cooldowns, links and buffs of a game-skills.json, behind
// the interface `scoreCombo` works with. Every time is an estimate.
import {
  exact,
  passivesOf,
  sourceData,
  type MethodData,
  type Blow,
  type MethodSource,
  type SourceEffect,
  type Use,
} from './dpsMethod.ts'
import { countedPassives } from './classPassives.ts'
import { additionsOf, CLASS_MECHANICS, countsWhenLearned, landedOf, leftOutOf, strengthOf, withLearned, type ClassMechanics } from './classMechanics.ts'
import { conditionalOf, holdsWith, isConditional, ON_COOLDOWN, statesOf, versionOf } from './classStates.ts'
import { givesText } from './format.ts'
import type {
  Begins,
  GameCut,
  GameCuts,
  GameDamage,
  GamePiece,
  GameRoute,
  GameSkill,
  GameSkillsFile,
  Weapon,
} from './gameSkills.ts'
import { landingHits, specFolder } from './gameSkills.ts'
import { routeTime } from './gameTimes.ts'
import type { ComboSource } from './researchData.ts'
import type { Way } from './seq.ts'
import { BUFFS, type Gives } from './skillData.ts'

/**
 * dps-method.md, "A class from the game's files": attack speed level 5. The
 * class's always-on passives add to it (decision 0060, point 6), and so do
 * the buffs of the combo's own skills.
 */
export const GAME_ATTACK_SPEED = 0.2

/** The start of a skill used from standing: the first of a combo, and after a wait. */
const STANDING = 'a'

/**
 * The least time of a use left with no hit landed, in 60ths of a second. In
 * the files most of these ways out are open from the frame the skill starts,
 * so it would take no time. The owner has not settled the number (decision
 * 0067, point 4).
 */
export const LEAST_WITH_NO_HIT = 5
/** Attacks at most this many file frames apart land together: a skill is not left between them (0067, point 3). */
const TOGETHER = 2

/** What the method counts of what a buff gives; any other field counts for nothing. */
const COUNTED = [
  'all_ap',
  'melee_ap',
  'ranged_ap',
  'magic_ap',
  'monster_dp',
  'monster_magic_dp',
  'crit_rate',
  'crit_damage',
  'back_damage',
  'down_damage',
  'air_damage',
  'special_damage',
  'attack_speed',
  'casting_speed',
]

/** One attack of a route, in playing order. */
type Landed = { piece: number; frame: number; damage: number; buffs: readonly number[] }

/** A route with what the method needs of it, worked out once. */
type Played = {
  route: GameRoute
  /** Its letter; none for the Succession form's. */
  start?: string
  /** The attacks of `hits`, in playing order. */
  hits: readonly Landed[]
  /** The attacks a Succession passive adds, on top. */
  added: readonly Omit<Landed, 'buffs'>[]
  /** Places in the skill's buffs that an attack gives; any other is given when the skill is used. */
  onHit: ReadonlySet<number>
  /**
   * Set when the attacks are as many as the lines of the tooltip promise, each once, and none
   * of those lines belongs to another way of using the skill: the tooltip's sum, which all of
   * them together do, whatever line each has in the files.
   */
  together?: number
  /** Which of the two ways of the start it is; none when it has one. */
  way?: Way
  /** How many attacks the other way of playing the start has. */
  other?: number
  /** How many attacks have landed after each group of them. */
  groups: ReadonlySet<number>
  /** The other way of playing the start: with the key held or pressed again, or without. */
  also?: Played
}

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0)
const tooltipDamage = (lines: readonly GameDamage[]) => sum(lines.map(([percent, hits]) => percent * hits))
const tooltipHits = (lines: readonly GameDamage[]) => sum(lines.map(([, hits]) => hits))

/** Every order of a short list, the given one first. */
function orders<T>(list: readonly T[]): T[][] {
  if (list.length <= 1) return [[...list]]
  return list.flatMap((first, i) =>
    orders([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [first, ...rest]),
  )
}

/**
 * The percentage of each line number of a skill's attacks, line 1 first. It
 * is the n-th different percentage of the tooltip (effects.md, "Which damage
 * an attack does"), unless the hits of a start that has all the tooltip's
 * hits then come out as other counts than the tooltip promises for each
 * percentage, and another order gives those counts: Prime: Black Moonlight
 * says "2535% x1, 8449% x3" and has one attack of line 2 and three of line
 * 1, so its line 1 is 8449%. An order the file gives (`lines`) wins.
 */
function linesOf(skill: GameSkill): readonly number[] {
  if (skill.lines) return skill.lines
  const tooltip = [...new Set(skill.damage.map(([percent]) => percent))]
  if (tooltip.length < 2 || tooltip.length > 5) return tooltip
  const promised = new Map<number, number>()
  for (const [percent, hits] of skill.damage) promised.set(percent, (promised.get(percent) ?? 0) + hits)
  for (const { pieces } of Object.values(skill.starts)) {
    const hits = pieces.flatMap(landingHits)
    const plain = hits.every((hit) => !hit.percent && hit.line >= 1 && hit.line <= tooltip.length)
    if (!plain || hits.length !== skill.tooltip_hits) continue
    // A line the tooltip repeats is in `damage` once: a percentage may have more hits than promised, never fewer.
    const fits = (order: readonly number[]) =>
      order.every(
        (percent, n) => hits.filter((hit) => hit.line === n + 1).length >= (promised.get(percent) ?? 0),
      )
    return orders(tooltip).find(fits) ?? tooltip
  }
  return tooltip
}

/**
 * Whether a damage line of the tooltip that these pieces lack comes from another way of using
 * the skill, so that they never do the tooltip's sum: Prime: Divider's extra attack needs one
 * more key press.
 */
export function lacksLine(skill: GameSkill, pieces: readonly GamePiece[]): boolean {
  if (!skill.line_elsewhere) return false
  const { length } = linesOf(skill)
  return new Set(pieces.flatMap(landingHits).map(({ line }) => (line - 1) % length)).size < length
}

/** The percentage each attack of these pieces does, in playing order; 0 for one that does none to one enemy. */
export function attackDamages(skill: GameSkill, pieces: readonly GamePiece[], lines = linesOf(skill)): number[] {
  // "On one enemy": without the extra attacks, and with one of the aimed ones.
  const oneEnemy = skill.hits_check?.includes('on one enemy') ?? false
  let aimed = false
  return pieces
    .flatMap(landingHits)
    .map((hit) => {
      const again = hit.aimed && aimed
      aimed ||= hit.aimed === true
      if (oneEnemy && (hit.extra || again)) return 0
      if (hit.percent) return sum(hit.percent)
      // A line past the tooltip's percentages repeats them.
      return hit.line !== 255 && lines.length > 0 ? lines[(hit.line - 1) % lines.length] : 0
    })
}

/** Whether the files say which damage each attack of the skill does to one enemy. */
export const hitsKnown = (skill: GameSkill) =>
  skill.hits_under === undefined &&
  skill.versions === undefined &&
  !skill.hits_check?.startsWith('NO') &&
  !skill.hits_check?.includes('on one enemy')

/** The most hits the files give a skill, their damage, and the route they are from. */
export type FilesDamage = {
  damage: number
  hits: number
  /** The place of the start, from 1. `held`: only the route with the key held has them. */
  from: number | 'held'
}

/**
 * Set when a start, or the route with the key held, has more hits than the
 * damage lines of the tooltip add up to: a line can stand for several attacks
 * and be in `damage` once (`tooltip_hits` counts each), or give the fewest
 * hits and a "max". The files' hits then count, not the tooltip's sum (owner,
 * 2026-12-24), unless `damage` holds our own value.
 */
export function filesDamage(skill: GameSkill): FilesDamage | undefined {
  const listed = tooltipHits(skill.damage)
  if (listed === 0 || !hitsKnown(skill) || skill.summons) return undefined
  if (skill.changed?.some(({ field }) => field === 'damage')) return undefined
  const starts = Object.values(skill.starts)
  const routes = skill.continues ? [...starts, skill.continues] : starts
  const counts = routes.map(({ pieces }) => pieces.flatMap(landingHits).length)
  const hits = Math.max(0, ...counts)
  if (hits <= listed) return undefined
  const at = counts.indexOf(hits)
  const damage = sum(attackDamages(skill, routes[at].pieces))
  // More hits with no more damage (Flame Pummel): the lines were not read right.
  if (damage <= tooltipDamage(skill.damage)) return undefined
  return { damage, hits, from: at < starts.length ? at + 1 : 'held' }
}

/** How a skill begins when no skill leads into it: with this weapon, or whichever of the two it can when it cannot with this one. */
function beginsOf(skill: GameSkill | undefined, weapon?: Weapon): Begins | undefined {
  if (!skill?.from) return skill?.begins
  const own = weapon && skill.from[weapon]
  if (own) return own.moving ? 'moving' : undefined
  const ways = Object.values(skill.from)
  if (ways.length === 0) return 'after'
  return ways.every(({ moving }) => moving) ? 'moving' : undefined
}

/** The skills that take its keys from standing with this weapon in hand. */
const behindOf = (skill: GameSkill | undefined, weapon: Weapon | undefined): readonly number[] | undefined =>
  skill?.from ? weapon && skill.from[weapon]?.behind : skill?.behind

/** Skill numbers as the method names them. */
const texts = (numbers: readonly number[] = []): readonly string[] => numbers.map(String)

/** The code of an effect: what it gives and for how long, `all_ap:20:10`. */
const effectCode = (field: string, value: number, seconds: number) => `${field}:${value}:${seconds}`

/** The one of two attacks that comes first. */
const firstOf = <Hit extends { piece: number; frame: number }>(a: Hit | undefined, b: Hit | undefined) =>
  a && b ? (b.piece < a.piece || (b.piece === a.piece && b.frame < a.frame) ? b : a) : (a ?? b)

/** How many of these attacks have landed after each group that lands together. */
function groupsOf(pieces: readonly GamePiece[]): Set<number> {
  const groups = new Set<number>()
  let at = 0
  let before: number | undefined
  let landed = 0
  for (const piece of pieces) {
    for (const { frame } of landingHits(piece)) {
      const now = at + frame - piece.start
      if (before !== undefined && now - before > TOGETHER + 1e-6) groups.add(landed)
      before = now
      landed += 1
    }
    at += piece.end - piece.start
  }
  return groups.add(landed)
}

/** The way out the method takes unless a use is left early: after every attack has landed, else the first. */
const wayOut = (cuts: GameCuts | undefined): GameCut | undefined =>
  cuts && (cuts.after_hits ?? cuts.both ?? cuts.early)

/** The skills with the buffs that the learned ones make them give on a hit. */
function withGiven(
  skills: GameSkillsFile['skills'],
  mechanics: ClassMechanics | undefined,
  learned: readonly string[],
): GameSkillsFile['skills'] {
  const changed = { ...skills }
  for (const { skill, gives } of mechanics?.learned ?? []) {
    if (!gives || !learned.includes(String(skill))) continue
    for (const number of gives.skills) {
      const one = changed[number]
      if (!one) continue
      const buff = { type: 0, params: [], group: 0, level: 0, on_hit: true as const, seconds: gives.seconds, gives: gives.gives }
      changed[number] = { ...one, buffs: [...(one.buffs ?? []), buff] }
    }
  }
  return changed
}

/** The game-file data of one class and spec as a source. `learned`: skills learned that change others. */
export function gameSource(file: GameSkillsFile, learned: readonly string[] = []): MethodSource {
  const folder = specFolder(file)
  const skills = learned.length > 0 ? withGiven(file.skills, CLASS_MECHANICS[folder], learned) : file.skills
  const mechanics = withLearned(CLASS_MECHANICS[folder], learned)
  // 0060, point 6: the class's always-on attack and casting speed adds to
  // the 20% of the level, for every time of this source.
  const attackSpeed = exact(GAME_ATTACK_SPEED + (countedPassives(folder).always.attack_speed ?? 0))
  // Black Spirit's Rage comes from buffs.json, never from a skill's own list.
  const rage = String(BUFFS.rage.skill)

  /**
   * Whether the damage is the tooltip's, in full, and not that of the
   * attacks in the pieces: the attacks carry another skill's number, or a
   * summon makes some of them, at times the file does not tie to the skill's.
   */
  const byTooltip = (skill: GameSkill) => skill.hits_under !== undefined || skill.summons !== undefined

  const played = new Map<string, Played>()
  /** The route a use plays: the Succession form's when it has one, else the start it was led into. */
  const routeOf = (number: string, from: string | undefined): Played | undefined => {
    const skill = skills[number]
    // One the game plays by itself with another skill is no use of its own: a saved combo that holds it goes on without it.
    if (!skill || skill.part_of !== undefined || Object.keys(skill.starts).length === 0) return undefined
    const form = skill.form?.pieces && skill.form.cuts ? skill.form : undefined
    const start = from !== undefined && skill.starts[from] ? from : STANDING
    const key = `${number} ${form ? 'form' : start}`
    const known = played.get(key)
    if (known) return known
    const made = playedOf(
      skill,
      form
        ? { pieces: form.pieces!, cuts: form.cuts! }
        : (skill.starts[start] ?? Object.values(skill.starts)[0]),
      form !== undefined,
      form ? undefined : start,
    )
    played.set(key, made)
    return made
  }
  const playedOf = (skill: GameSkill, route: GameRoute, form: boolean, start?: string): Played => {
    const damages = attackDamages(skill, route.pieces, form ? [] : linesOf(skill))
    const oneEnemy = skill.hits_check?.includes('on one enemy') ?? false
    const hits: Landed[] = []
    const added: Omit<Landed, 'buffs'>[] = []
    const onHit = new Set<number>()
    for (const [piece, part] of route.pieces.entries()) {
      for (const hit of landingHits(part)) {
        // The buffs of a hit with its own damage are those of another skill's list.
        const buffs = hit.percent ? [] : (hit.buffs ?? [])
        for (const place of [...buffs, ...(hit.percent ? [] : (hit.pvp ?? []))]) onHit.add(place)
        hits.push({ piece, frame: hit.frame, damage: damages[hits.length], buffs })
      }
      for (const hit of part.passive_hits ?? []) {
        // One that needs a condition nobody could judge is left out.
        if (hit.needs === undefined) added.push({ piece, frame: hit.frame, damage: sum(hit.percent) })
      }
    }
    const counted = !oneEnemy && route.pieces.every((piece) => landingHits(piece).every((hit) => !hit.percent))
    const together =
      counted &&
      hits.length === skill.tooltip_hits &&
      hits.length === tooltipHits(skill.damage) &&
      !lacksLine(skill, route.pieces)
        ? tooltipDamage(skill.damage)
        : undefined
    // The other way comes with its own hits, and each knows how many the other has.
    const also = route.also && playedOf(skill, route.also, form, start)
    const other = also && !byTooltip(skill) ? also.hits.length : undefined
    return {
      route,
      start,
      hits,
      other,
      added,
      onHit: byTooltip(skill) ? new Set() : onHit,
      together,
      groups: groupsOf(route.pieces),
      ...(also && {
        way: route.held ? 'held' : 'plain',
        also: { ...also, other: hits.length, way: route.held ? 'plain' : 'held' },
      }),
    }
  }
  /**
   * The route a use plays before `next`: the usual one when it leads there, else the other one.
   * With `hits`, the one that lands so many (decision 0057, point 2), and of two the quicker.
   */
  const routeInto = (
    number: string,
    from: string | undefined,
    next: string,
    hits?: number,
  ): Played | undefined => {
    const line = routeOf(number, from)
    const { also } = line ?? {}
    if (!line || !also?.route.cuts[next]) return line
    if (!line.route.cuts[next]) return also
    if (hits === undefined || !otherWays(number, line, next).includes(hits)) return line
    const timeOf = (one: Played) => {
      const cut = waysOut(number, one, one.route.cuts[next]).find((way) => way[3] === hits)
      return cut ? routeTime(one.route.pieces, attackSpeed, cut) : Infinity
    }
    return timeOf(also) < timeOf(line) ? also : line
  }
  /**
   * The route of a use that lands `hits` before `next`, and that number when the route can land it.
   * With `way` only that way will do: one the data no longer has, or that lands another number,
   * plays as if nothing was asked.
   */
  const leaving = (
    number: string,
    from: string | undefined,
    next: string,
    hits?: number,
    way?: Way,
  ): { line?: Played; hits?: number } => {
    if (hits === undefined || !way) return { line: routeInto(number, from, next, hits), hits }
    const line = routeOf(number, from)
    const asked = [line, line?.also].find((one) => one?.way === way)
    const cuts = asked?.route.cuts[next]
    return asked && cuts && !byTooltip(skills[number]) && waysOut(number, asked, cuts).some((one) => one[3] === hits)
      ? { line: asked, hits }
      : { line: routeInto(number, from, next) }
  }

  /** The effects a buff list gives, by the place of each buff. */
  const effectsOf = new Map<string, readonly (SourceEffect | undefined)[]>()
  const buffEffects = (number: string) => {
    const known = effectsOf.get(number)
    if (known) return known
    const made = (number === rage ? [] : (skills[number]?.buffs ?? [])).map((buff) => {
      const [field, value] = Object.entries(buff.gives ?? {})[0] ?? []
      if (field === undefined || !COUNTED.includes(field) || buff.seconds <= 0) return undefined
      // Casting speed is worth the same as attack speed (0060, point 3), so a
      // skill that gives both for one length has one effect, counted once.
      const counted = field === 'casting_speed' ? 'attack_speed' : field
      const gives: Gives = { [counted]: value }
      return { code: effectCode(counted, value, buff.seconds), name: givesText(gives), seconds: buff.seconds, gives }
    })
    effectsOf.set(number, made)
    return made
  }

  /**
   * The ways out into a skill that the method does not take by itself, by the
   * hits landed (decision 0067, points 1 and 3). None for a skill whose
   * pieces do not say when its hits land.
   */
  const earlyWays = (number: string, line: Played, cuts: GameCuts): readonly GameCut[] => {
    if (byTooltip(skills[number])) return []
    const usual = wayOut(cuts)
    return [...(cuts.early ? [cuts.early] : []), ...(cuts.between ?? [])].filter(
      (cut) => cut[3] !== usual?.[3] && (cut[3] === 0 || line.groups.has(cut[3])),
    )
  }

  /**
   * What the class's mechanic adds to a use (decision 0080): `landed` of the skill's own `of`
   * hits have landed, all or none of them for a skill whose pieces do not say when. `next`: the skill
   * straight after it, which can take some of them away.
   */
  const addedBy = (number: string, start: string | undefined, landed: number, of: number, next?: string) =>
    sum(
      additionsOf(mechanics, number)
        .filter(({ starts }) => !starts || start === undefined || starts.includes(start))
        .filter(({ not_into: lost }) => next === undefined || !lost?.includes(Number(next)))
        .map(({ percent, hits, left_early: early }) =>
          early ? (landed === 0 && of > 0 ? percent * hits : 0) : percent * landedOf(hits, landed, of),
        ),
    )

  /** The skills whose damage depends on what the class has built up (decision 0081). */
  const changed = new Set(
    [
      ...(mechanics?.versions ?? []),
      ...(mechanics?.added ?? []).filter(isConditional),
    ].map(({ skill }) => String(skill)),
  )
  /** The skills of which only some starts give what the class builds up. */
  const givesByStart = new Set((mechanics?.gives ?? []).flatMap(({ skills, starts }) => (starts ? skills.map(String) : [])))
  /**
   * A use's damage with this up. `own`: the skill's own hits as they usually are; `attacks`: which of
   * them have landed, by place, of how many; `more`: what is always added.
   */
  const partsWith = (
    number: string,
    start: string | undefined,
    { own, landed, damages, more }: { own: number; landed: number; damages: readonly number[]; more: number },
    up: ReadonlySet<string>,
  ) => {
    const holds = holdsWith(mechanics!, up)
    const usual = (skills[number].crit ?? 0) / 100
    const version = versionOf(mechanics!, number, holds, start)
    const { percents, by = 1, no_crit: never } = version ?? {}
    // A start with fewer attacks than the version has the last ones.
    const skipped = percents ? percents.length - damages.length : 0
    const base = !percents
      ? own * by
      : byTooltip(skills[number])
        ? sum(percents) * landed
        : sum(damages.slice(0, landed).map((damage, n) => percents[n + skipped] ?? damage))
    return [
      // What is always added comes only off cooldown.
      { base: base + (up.has(ON_COOLDOWN) ? 0 : more), crit: never ? -Infinity : (version?.crit ?? usual) },
      ...conditionalOf(mechanics!, number, holds)
        .filter(({ starts }) => !starts || start === undefined || starts.includes(start))
        .map(({ percent, hits, crit = usual }) => ({
          base: percent * landedOf(hits, landed, damages.length),
          crit,
        })),
    ]
  }

  /** Every way out into a skill, once for each number of hits. */
  const waysOut = (number: string, line: Played, cuts: GameCuts): readonly GameCut[] => {
    const usual = wayOut(cuts)
    return [...(usual ? [usual] : []), ...earlyWays(number, line, cuts)]
  }
  /** The numbers of hits that the other way of the start can land before `next`, and the usual way out does not. */
  const otherWays = (number: string, line: Played, next: string): readonly number[] => {
    const cuts = line.also?.route.cuts[next]
    if (!line.also || !cuts || byTooltip(skills[number])) return []
    const usual = wayOut(line.route.cuts[next])?.[3]
    return waysOut(number, line.also, cuts).flatMap((way) => (way[3] === usual ? [] : [way[3]]))
  }

  /** Whether the damage of each attack is known, and not only that of all of them together. */
  const eachKnown = (skill: GameSkill, line: Played) =>
    !byTooltip(skill) &&
    !skill.hits_check?.startsWith('NO') &&
    (line.together === undefined || line.together === sum(line.hits.map(({ damage }) => damage)))

  /**
   * The moments at which a use lands attacks, its own and those a passive adds, each with the damage that comes
   * with it. What the class's mechanic adds lands spread over the own attacks (decision 0080).
   */
  const blowsOf = (
    number: string,
    line: Played,
    landed: readonly Landed[],
    added: Played['added'],
    byHits: ReadonlyMap<string, readonly number[]>,
    next: string | undefined,
  ): Blow[] => {
    const attacks = [...landed.map((hit, n) => ({ ...hit, n })), ...added.map((hit) => ({ ...hit, n: undefined }))].sort(
      (a, b) => a.piece - b.piece || a.frame - b.frame,
    )
    const strong = strengthOf(mechanics, number, line.start)
    const damages = line.hits.map(({ damage }) => damage)
    const blows: Blow[] = []
    /** All that has landed by then: the own damage, the number of own attacks, and what is always added. */
    let before = { own: 0, landed: 0, more: 0 }
    for (let i = 0; i < attacks.length; ) {
      const { piece, frame } = attacks[i]
      let { own, landed: count } = before
      const gives: string[] = []
      for (; i < attacks.length && attacks[i].piece === piece && attacks[i].frame === frame; i++) {
        const { damage, n } = attacks[i]
        own += damage * strong
        if (n === undefined) continue
        count += 1
        for (const [code, places] of byHits) if (places.includes(n)) gives.push(code)
      }
      const then = before
      const now = { own, landed: count, more: count > 0 ? addedBy(number, line.start, count, line.hits.length, next) : 0 }
      blows.push({
        at: (attackSpeed) => routeTime(line.route.pieces, attackSpeed, [piece, frame, '', 0]),
        base: now.own + now.more - then.own - then.more,
        ...(changed.has(number) && {
          under: (up) => {
            const sofar = partsWith(number, line.start, { ...then, damages }, up)
            return partsWith(number, line.start, { ...now, damages }, up).map(({ base, crit }, part) => ({
              base: base - sofar[part].base,
              crit,
            }))
          },
        }),
        gives,
      })
      before = now
    }
    return blows
  }

  /** One use: its route, left by a way out of `cuts` into `next`, or played to its end with none. */
  const ending = (
    number: string,
    line: Played | undefined,
    cuts?: GameCuts,
    left?: number,
    next?: string,
  ): Use | undefined => {
    const skill = skills[number]
    if (!skill || !line) return undefined
    const early =
      cuts && left !== undefined ? earlyWays(number, line, cuts).find((way) => way[3] === left) : undefined
    const cut = early ?? wayOut(cuts)
    // Only a way out that was chosen: one that is the only way into the next skill takes the time of the files.
    const least = early?.[3] === 0 ? LEAST_WITH_NO_HIT : 0
    const landed = cut ? line.hits.slice(0, cut[3]) : line.hits
    const before = (hit: { piece: number; frame: number }) =>
      !cut || hit.piece < cut[0] || (hit.piece === cut[0] && hit.frame < cut[1])
    const added = line.added.filter(before)
    // Every attack has landed: at the end, and at a way out that comes after them.
    const whole = !cut || !(cuts?.early === cut)
    const own = byTooltip(skill)
      ? whole
        ? tooltipDamage(skill.form?.damage ?? skill.damage)
        : 0
      : (line.together !== undefined && landed.length === line.hits.length
          ? line.together
          : sum(landed.map(({ damage }) => damage))) +
        sum(added.map(({ damage }) => damage))
    const strong = own * strengthOf(mechanics, number, line.start)
    const more = byTooltip(skill)
      ? addedBy(number, line.start, whole ? 1 : 0, 1, next)
      : addedBy(number, line.start, landed.length, line.hits.length, next)
    const base = strong + more
    // One whose pieces do not say when its hits land has them all at once.
    const attacks = byTooltip(skill)
      ? { landed: whole ? 1 : 0, damages: [strong] }
      : { landed: landed.length, damages: line.hits.map(({ damage }) => damage) }
    const first = firstOf(landed[0], added[0])
    const given = new Set(landed.flatMap(({ buffs }) => buffs))
    const hit = byTooltip(skill) ? whole && base > 0 : landed.length > 0
    const applies: string[] = []
    /** The codes that no hit has to give, and those that hits do, with the places of these hits in `landed`. */
    const fromStart = new Set<string>()
    const byHits = new Map<string, number[]>()
    for (const [place, effect] of buffEffects(number).entries()) {
      if (!effect) continue
      const { on_hit: any, unsure } = skill.buffs[place]
      if (!(any ? hit : line.onHit.has(place) ? given.has(place) : true)) continue
      applies.push(effect.code)
      if (byTooltip(skill) || unsure) continue
      if (!any && !line.onHit.has(place)) fromStart.add(effect.code)
      else {
        const giving = landed.flatMap(({ buffs }, n) => (any || buffs.includes(place) ? [n] : []))
        byHits.set(effect.code, [...(byHits.get(effect.code) ?? []), ...giving].sort((a, b) => a - b))
      }
    }
    const timeOf = ({ piece, frame }: { piece: number; frame: number }, attackSpeed: number) =>
      routeTime(line.route.pieces, attackSpeed, [piece, frame, '', 0])
    return {
      frames: (attackSpeed) => Math.max(least, routeTime(line.route.pieces, attackSpeed, cut)),
      base,
      ...(changed.has(number) && {
        under: (up) => partsWith(number, line.start, { own: strong, more, ...attacks }, up),
      }),
      ...((changed.has(number) || givesByStart.has(number)) && { start: line.start }),
      applies: [...new Set(applies)],
      fromStart,
      given: new Map(
        [...byHits].map(([code, places]) => [
          code,
          {
            first: (attackSpeed: number) => timeOf(landed[places[0]], attackSpeed),
            last: (attackSpeed: number) => timeOf(landed[places.at(-1)!], attackSpeed),
          },
        ]),
      ),
      ...(landed.length > 0 && eachKnown(skill, line) && { blows: () => blowsOf(number, line, landed, added, byHits, next) }),
      // 0070, point 1: where the pieces do not say when the attacks land, with the use when it counts their damage.
      firstHit: byTooltip(skill)
        ? base > 0
          ? () => 0
          : undefined
        : first && ((attackSpeed) => routeTime(line.route.pieces, attackSpeed, [first.piece, first.frame, '', 0])),
      ...(!byTooltip(skill) &&
        line.hits.length > 0 && {
          hits: {
            times: (attackSpeed) =>
              landed.map(({ piece, frame }) => routeTime(line.route.pieces, attackSpeed, [piece, frame, '', 0])),
            of: Math.max(line.hits.length, line.other ?? 0),
          },
        }),
      // 0060, point 7: a passive starts once an attack of the skill has
      // landed, or with the use when the skill has none. Where the pieces do
      // not say when the attacks land, they have when the use counts their damage.
      landed: byTooltip(skill)
        ? whole || tooltipDamage(skill.form?.damage ?? skill.damage) === 0
        : landed.length > 0 || line.hits.length === 0,
      landings: attacks.landed,
      into: cut?.[2],
      ends: line.route.ends,
      unsure: cut !== undefined && cut.length > 4,
    }
  }

  const critsKnown = new Map<string, ReturnType<MethodSource['crits']>>()
  const critsOf = (number: string) => {
    const known = critsKnown.get(number)
    if (known) return known
    const skill = skills[number]
    const bonus = (skill?.crit ?? 0) / 100
    const own = (mechanics?.crits ?? []).find((one) => String(one.skill) === number)
    const share =
      own && skill
        ? tooltipDamage(skill.damage?.filter(([percent]) => own.percents.includes(percent))) /
          tooltipDamage(skill.damage)
        : 0
    const made = own && share > 0 ? [{ share, bonus: own.crit }, { share: 1 - share, bonus }] : [{ share: 1, bonus }]
    critsKnown.set(number, made)
    return made
  }

  const listed = new Map<string, number | undefined>()
  /** The shortest time from standing before another skill; with no way out, to its end. */
  const listFrames = (number: string) => {
    if (listed.has(number)) return listed.get(number)
    const line = routeOf(number, undefined)
    const times = Object.values(line?.route.cuts ?? {}).flatMap((cuts) => {
      const cut = wayOut(cuts)
      return cut ? [routeTime(line!.route.pieces, attackSpeed, cut)] : []
    })
    const frames = !line
      ? undefined
      : times.length > 0
        ? Math.min(...times)
        : routeTime(line.route.pieces, attackSpeed)
    listed.set(number, frames)
    return frames
  }

  return {
    attackSpeed,
    ...passivesOf(folder),
    estimated: true,
    effects: (numbers) => {
      const found = new Map<string, SourceEffect>()
      const names = new Set<string>()
      for (const number of numbers) {
        for (const effect of buffEffects(number)) {
          if (!effect || found.has(effect.code)) continue
          // Two buffs that give the same for another length are told apart by it.
          const name = names.has(effect.name) ? `${effect.name} (${effect.seconds} s)` : effect.name
          names.add(name)
          found.set(effect.code, { ...effect, name })
        }
      }
      return [...found.values()]
    },
    hasTime: (number) => routeOf(number, undefined) !== undefined,
    base: (number) => {
      const skill = skills[number]
      if (!skill) return undefined
      const own = filesDamage(skill)?.damage ?? tooltipDamage(skill.form?.damage ?? skill.damage)
      return own * strengthOf(mechanics, number) + addedBy(number, undefined, 1, 1)
    },
    crits: critsOf,
    // A typed AP buff of a class's own skill raises every skill of the class
    // (dps-method.md, "A class from the game's files").
    apType: () => 'every',
    whole: (number) => number,
    cooldown: (number) => skills[number]?.cooldown,
    entryBreak: () => undefined,
    begins: (number, weapon) => beginsOf(skills[number], weapon),
    ...(Object.values(skills).some(({ from }) => from) && {
      weapons: {
        first: (number) => {
          const { from, weapon = 'main' } = skills[number] ?? {}
          const [only, other] = Object.keys(from ?? {}) as Weapon[]
          return only && !other ? only : weapon
        },
        needed: (number, weapon) => {
          const from = skills[number]?.from
          return from && !from[weapon] ? (Object.keys(from)[0] as Weapon | undefined) : undefined
        },
        start: (number, weapon) => {
          const from = skills[number]?.from
          const start = (from?.[weapon] ?? Object.values(from ?? {})[0])?.start
          return start === STANDING ? undefined : start
        },
      },
    }),
    // A way out stays open until its piece ends (docs/research/game-files/cancels.md).
    openAtEnd: (number, from, next) => {
      const line = routeInto(number, from, next)
      const cuts = line?.route.cuts[next]
      const last = cuts?.after_hits ?? cuts?.both ?? cuts?.between?.at(-1) ?? cuts?.early
      return line !== undefined && last !== undefined && last[0] >= line.route.pieces.length - 1
    },
    needs: (number) => texts(skills[number]?.needs),
    behind: (number, from, next, weapon) =>
      texts(
        number === undefined
          ? behindOf(skills[next], weapon)
          : routeInto(number, from, next)?.route.cuts[next]?.behind,
      ),
    usableOnCooldown: (number) => skills[number]?.usable_on_cooldown ?? false,
    states: (classBuff) => statesOf(mechanics, classBuff),
    mechanics,
    notCounted: (numbers) => leftOutOf(folder, numbers),
    leftOut: (number, style) => skills[number]?.not_in?.includes(style) ?? false,
    before: (number, from, next, asked, way) => {
      const { line, hits } = leaving(number, from, next, asked, way)
      const cuts = line?.route.cuts[next]
      return cuts && wayOut(cuts) ? ending(number, line, cuts, hits, next) : undefined
    },
    leaves: (number, from, next, own) => {
      const line = routeInto(number, from, next)
      const cuts = line?.route.cuts[next]
      if (!line || !cuts) return []
      return [
        ...new Set([
          ...earlyWays(number, line, cuts).map((cut) => cut[3]),
          ...(own ? [] : otherWays(number, line, next)),
        ]),
      ]
    },
    again: (number, from) => routeOf(number, from)?.route.cuts[number] !== undefined,
    inFull: (number, from) => ending(number, routeOf(number, from)),
    atEnd: (number, from) => ending(number, routeOf(number, from)),
    listFrames,
    listFramesBefore: (number, next) => {
      const line = routeInto(number, undefined, next)
      const cuts = line?.route.cuts[next]
      return cuts && ending(number, line, cuts)?.frames(attackSpeed)
    },
    shorterBefore: () => undefined,
    wayOf: (number, from, next, hits) => routeInto(number, from, next, hits)?.way,
    allows: (number, from, next, hits, way) => leaving(number, from, next, hits, way).hits !== undefined,
    link: (number, from, next, asked, way) => {
      const { line, hits } = leaving(number, from, next, asked, way)
      const cuts = line?.route.cuts[next]
      const early =
        line && cuts && hits !== undefined
          ? earlyWays(number, line, cuts).find((way) => way[3] === hits)
          : undefined
      const cut = early ?? wayOut(cuts)
      const flow = (cut !== undefined && cut[2] !== STANDING) || /\bFlow:/.test(skills[next]?.name ?? '')
      if (!line || !cut || cut[3] < line.hits.length) return { flow, saves: 0 }
      const whole = routeTime(line.route.pieces, attackSpeed)
      const taken = routeTime(line.route.pieces, attackSpeed, cut)
      return { flow, saves: whole > 0 ? Math.max(0, 1 - taken / whole) : 0 }
    },
    input: () => undefined,
    choices: file.choices.map(({ skills }) => skills.map(({ no }) => String(no))),
  }
}

/** By the file the data is made from and what is learned: worked out once. */
const made = new WeakMap<GameSkillsFile, Map<string, MethodData>>()

/**
 * What `scoreCombo` works with for a class and spec: its game-skills.json
 * once that is fetched, else nothing: the class then has no figures
 * (decision 0027). `picks`: the skills the user learns of those that cannot be
 * learned together; only one that changes others or starts a form counts here.
 */
export function methodDataOf(
  source: ComboSource,
  picks: readonly string[] = [],
): MethodData | undefined {
  // The folder of the class and spec, not the source's own: a saved combo's
  // source is `saved`, and it has the passives, Black Spirit's Rage and the
  // class buff of its class all the same.
  return source.game && dataOf(source.game, specFolder(source), picks)
}

function dataOf(game: GameSkillsFile, folder: string, picks: readonly string[]): MethodData {
  const listed = CLASS_MECHANICS[specFolder(game)]?.learned ?? []
  const learned = listed.flatMap((one) =>
    picks.includes(String(one.skill)) && (countsWhenLearned(one) || one.form !== undefined)
      ? [String(one.skill)]
      : [],
  )
  // A source is made anew each time it is asked for: the data is kept by its file, which is not.
  const byPicks = made.get(game) ?? new Map<string, MethodData>()
  made.set(game, byPicks)
  const key = learned.join(' ')
  const known = byPicks.get(key)
  if (known) return known
  const learn = (skills: readonly string[]) => dataOf(game, folder, [...learned, ...skills])
  const counts = new Set(listed.filter(countsWhenLearned).map(({ skill }) => skill))
  const open = game.choices.find(
    ({ skills }) =>
      skills.some(({ no }) => counts.has(no)) && !skills.some(({ no }) => learned.includes(String(no))),
  )
  const data: MethodData = {
    ...sourceData(gameSource(game, learned), folder),
    learned,
    learn,
    ...(open && { open: open.skills.map(({ no }) => String(no)) }),
  }
  byPicks.set(key, data)
  return data
}
