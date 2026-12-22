// The groups of Select character in the key picker (decision 0037, point 5;
// mock 57). No component.

/** A character of the game's folder, with what is known of it. */
export type KnownCharacter = {
  account: string
  number: string
  /** Typed by the user in Characters; the game's files have none. */
  name?: string
  /**
   * What the user set in Characters, else what its skills tell (decision
   * 0038). None when not known. Two when its skills fit both, such as Ninja
   * and Kunoichi, and the user chose neither.
   */
  classes: readonly string[]
  spec?: string
}

export type CharacterGroup = { label: string; characters: readonly KnownCharacter[] }

/** Its name, or "Number 1234567" while it has none. */
export const characterLabel = ({ name, number }: KnownCharacter) => name ?? `Number ${number}`

/** "Ninja, Succession", "Ninja", "Kunoichi or Ninja", or nothing. */
export function classText({ classes, spec }: Pick<KnownCharacter, 'classes' | 'spec'>): string {
  const names = classes.join(' or ')
  return spec && names ? `${names}, ${spec}` : names
}

/**
 * Every character, in the game's order inside each group: the layout's class
 * (its spec first, then no known spec, then the other spec), "No known
 * class", "Other classes". An empty group is left out.
 */
export function characterGroups(
  characters: readonly KnownCharacter[],
  layout: { class: string; spec: string },
): CharacterGroup[] {
  const specOrder = ({ spec }: KnownCharacter) =>
    spec === layout.spec ? 0 : spec === undefined ? 1 : 2
  const same = characters.filter(({ classes }) => classes.includes(layout.class))
  const groups = [
    // `sort` keeps the game's order of those with the same spec.
    { label: layout.class, characters: same.toSorted((a, b) => specOrder(a) - specOrder(b)) },
    { label: 'No known class', characters: characters.filter(({ classes }) => !classes.length) },
    {
      label: 'Other classes',
      characters: characters.filter(
        ({ classes }) => classes.length > 0 && !classes.includes(layout.class),
      ),
    },
  ]
  return groups.filter((group) => group.characters.length > 0)
}
