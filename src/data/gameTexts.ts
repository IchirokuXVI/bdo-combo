// The words for a layout from the game that the app already has. No component.
import type { GameCopy } from './gameLayouts.ts'
import type { Spacing } from './layoutEditing.ts'

/**
 * How it differs from the layout of the app, as sentences with no full stop:
 * "4 slots hold other skills on Sample Ninja A", "2 more quick slots show in
 * the game". None when it does not.
 */
export function gameDifferences(
  { others, extra }: { others: number; extra: number },
  character?: string,
): string[] {
  const on = character ? ` on ${character}` : ''
  return [
    ...(others > 0
      ? [others === 1 ? `1 slot holds another skill${on}` : `${others} slots hold other skills${on}`]
      : []),
    ...(extra > 0
      ? [`${extra} more quick slot${extra === 1 ? ' shows' : 's show'} in the game`]
      : []),
  ]
}

/** ", with 25% between rows", or nothing at 0%. */
export function spacingWords({ rows, columns }: Spacing): string {
  if (rows === 0 && columns === 0) return ''
  if (rows === columns) return `, with ${rows}% between rows and columns`
  const parts = [
    ...(rows > 0 ? [`${rows}% between rows`] : []),
    ...(columns > 0 ? [`${columns}% between columns`] : []),
  ]
  return `, with ${parts.join(' and ')}`
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/**
 * What is saved of a character with the places, and what is left out: "18
 * cooldown slots with their notes, and 13 quick slots with their keys. The
 * item in Q14 is left out." `of` is "Ninja, Succession", once it is chosen.
 */
export function copyWords({ slots, items, unknown }: GameCopy, of: string | undefined): string {
  const used = (kind: 'cd' | 'qs') => slots[kind].filter(({ skill }) => skill !== null).length
  const cooldown = plural(used('cd'), 'cooldown slot') + (slots.inputs ? ' with their notes' : '')
  const quick = plural(used('qs'), 'quick slot') + (slots.keys ? ' with their keys' : '')
  const names = new Intl.ListFormat('en-GB').format(items)
  return [
    `${cooldown}, and ${quick}.`,
    ...(items.length > 0
      ? [items.length === 1 ? `The item in ${names} is left out.` : `The items in ${names} are left out.`]
      : []),
    ...(unknown > 0 && of
      ? [
          `${plural(unknown, 'skill')} the app does not have for ${of} ${unknown === 1 ? 'is' : 'are'} left out.`,
        ]
      : []),
  ].join(' ')
}
