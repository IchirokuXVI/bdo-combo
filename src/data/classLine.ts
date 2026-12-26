// The class line of a card or a page (app-screens.md, "Details that come
// from the approved mocks").

import type { ClassSpec } from './classes.ts'

/** "Ninja, Succession". */
export const className = (of: ClassSpec) => `${of.class}, ${of.spec}`

/** The classes of some items, each once, in a sentence: "Succession Ninja and Awakening Drakania". */
export const classNames = (items: readonly ClassSpec[]): string =>
  new Intl.ListFormat('en-GB').format(new Set(items.map((one) => `${one.spec} ${one.class}`)))

export type ClassLineItem = {
  kind: 'combo' | 'loop' | 'layout'
  class: string
  spec: string
  /** For a combo, how many layouts it has; for a layout, how many combos. */
  links: number
}

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/** "No character", "For A and B", or with more than two "For A, B and 3 more". */
export function characterLine(names: readonly string[]): string {
  if (names.length === 0) return 'No character'
  if (names.length <= 2) return `For ${names.join(' and ')}`
  return `For ${names[0]}, ${names[1]} and ${names.length - 2} more`
}

/** "Ninja, Succession. Combo with 1 layout", "Ninja, Succession. Layout for 1 combo". */
export function classLine(item: ClassLineItem): string {
  const start = `${item.class}, ${item.spec}.`
  if (item.kind === 'layout') {
    return item.links > 0
      ? `${start} Layout for ${plural(item.links, 'combo')}`
      : `${start} Layout`
  }
  const kind = item.kind === 'loop' ? 'Loop' : 'Combo'
  return item.links > 0
    ? `${start} ${kind} with ${plural(item.links, 'layout')}`
    : `${start} ${kind}`
}
