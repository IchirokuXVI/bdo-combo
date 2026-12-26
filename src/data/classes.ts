// Every class of the game, in the official site's order. Copied from
// docs/research/classes.md (NA/EU, checked 2026-12-18), which names the
// sources. Change that file first, then the lists here.
export const CLASSES = [
  'Warrior',
  'Ranger',
  'Sorceress',
  'Berserker',
  'Tamer',
  'Musa',
  'Maehwa',
  'Valkyrie',
  'Kunoichi',
  'Ninja',
  'Wizard',
  'Witch',
  'Striker',
  'Mystic',
  'Lahn',
  'Archer',
  'Dark Knight',
  'Shai',
  'Guardian',
  'Hashashin',
  'Nova',
  'Sage',
  'Corsair',
  'Drakania',
  'Woosa',
  'Maegu',
  'Scholar',
  'Dosa',
  'Deadeye',
  'Wukong',
  'Seraph',
  'Agent',
] as const

export type ClassSpec = { class: string; spec: string }

/** The class a page starts on. */
export const FIRST_CLASS: ClassSpec = { class: 'Ninja', spec: 'Succession' }

/** The classes without Succession and Awakening, with the one spec they have. */
const ONE_SPEC: Readonly<Record<string, string>> = {
  Archer: 'Ascension',
  Scholar: 'Ascension',
  Deadeye: 'Ascension',
  Wukong: 'Ascension',
  Seraph: 'Ascension',
  Shai: 'Talent',
}

/** The spec of a class that has only one, such as Ascension for Archer. */
export const oneSpec = (name: string): string | undefined => ONE_SPEC[name]

/** The specs a class has. */
export const specsOf = (name: string): readonly string[] =>
  ONE_SPEC[name] ? [ONE_SPEC[name]] : ['Succession', 'Awakening']

/** Every class with each of its specs, in the order of `CLASSES`. */
export const CLASS_SPECS: readonly ClassSpec[] = CLASSES.flatMap((name) =>
  specsOf(name).map((spec) => ({ class: name, spec })),
)
