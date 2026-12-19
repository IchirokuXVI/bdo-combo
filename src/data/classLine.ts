// The class line of a card or a page (app-screens.md, "Details that come
// from the approved mocks").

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
