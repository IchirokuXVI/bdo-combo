// How figures are written on the screens, so a number reads the same on a
// card, in the figures, the chart and the table.

/** `104,670`. */
export function wholeNumber(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** `9.62 s`. */
export function seconds(value: number): string {
  return `${value.toFixed(2)} s`
}

/** Skill damage percent, `1,006,928%`. */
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
