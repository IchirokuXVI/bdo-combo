// How figures are written on the screens, so a number reads the same on a
// card, in the figures, the chart and the table.

/** `104,121`. */
export function wholeNumber(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** `9.71 s`. */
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
