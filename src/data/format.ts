// How figures are written on the screens, so a number reads the same on a
// card, in the figures, the chart and the table.

/** `108,286`. */
export function wholeNumber(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** `9.34 s`. */
export function seconds(value: number): string {
  return `${value.toFixed(2)} s`
}

/** Skill damage percent, `1,011,503%`. */
export function damagePercent(value: number): string {
  return `${wholeNumber(value)}%`
}

/** A share, 0 to 1, as `8.98%`. */
export function share(value: number): string {
  return `${(value * 100).toFixed(2)}%`
}

/**
 * A change, 0.264 is `+26.4%` and -0.253 is `-25.3%`: one decimal, with its
 * sign (app-screens.md, "Details that come from the approved mocks").
 */
export function change(value: number): string {
  const text = `${Math.abs(value * 100).toFixed(1)}%`
  return value < 0 ? `-${text}` : `+${text}`
}

const time = (at: Date) =>
  at.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const day = (at: Date) =>
  at.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/** `19 December 2026, 14:32`. */
export function dayAndTime(at: Date): string {
  return `${day(at)}, ${time(at)}`
}

/** `today at 14:32`, `yesterday at 21:05` or `on 17 December 2026 at 19:02`. */
export function sinceWhen(at: Date, now: Date): string {
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  if (day(at) === day(now)) return `today at ${time(at)}`
  if (day(at) === day(yesterday)) return `yesterday at ${time(at)}`
  return `on ${day(at)} at ${time(at)}`
}

/** "C1", "C1 and C17", "C1, C17 and C18". */
export function listed(names: readonly string[]): string {
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
}

/**
 * "2 skills have no timings. They add no time and no damage." (dps-method.md,
 * "What is shown when data is missing").
 */
export function noTimings(skills: number): string {
  return skills === 1
    ? '1 skill has no timings. It adds no time and no damage.'
    : `${skills} skills have no timings. They add no time and no damage.`
}

/** What a share is written as: "+15%" from 0.15. */
const shareText = (value: number) => `+${Math.round(value * 100)}%`
/** What points are written as: "+20", and "−20" with a minus sign. */
const pointsText = (value: number) => (value < 0 ? `−${-value}` : `+${value}`)

/** The words for each field of what a buff gives (research-data-files.md, "What a buff gives"). */
const GIVES: Readonly<Record<string, readonly [string, (value: number) => string]>> = {
  all_ap: ['All AP', pointsText],
  melee_ap: ['Melee AP', pointsText],
  ranged_ap: ['Ranged AP', pointsText],
  magic_ap: ['Magic AP', pointsText],
  monster_dp: ['Monster DP', pointsText],
  monster_magic_dp: ['Monster magic DP', pointsText],
  crit_rate: ['Critical rate', shareText],
  crit_damage: ['Critical damage', shareText],
  back_damage: ['Back attack damage', shareText],
  down_damage: ['Down attack damage', shareText],
  air_damage: ['Air attack damage', shareText],
  special_damage: ['All special attack damage', shareText],
  attack_speed: ['Attack speed', shareText],
  casting_speed: ['Casting speed', shareText],
  accuracy: ['Accuracy', pointsText],
}

/** "Melee AP +20" or "Monster DP −20": what a buff gives, from its `gives` in skills.json. */
export function givesText(gives: Readonly<Record<string, number>>): string {
  return Object.entries(gives)
    .flatMap(([field, value]) => {
      const words = GIVES[field]
      return words ? [`${words[0]} ${words[1](value)}`] : []
    })
    .join(', ')
}
