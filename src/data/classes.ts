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

/** The classes without Succession and Awakening, with the one spec they have. */
const ONE_SPEC: Readonly<Record<string, string>> = {
  Archer: 'Ascension',
  Scholar: 'Ascension',
  Deadeye: 'Ascension',
  Wukong: 'Ascension',
  Seraph: 'Ascension',
  Shai: 'Talent',
}

/** Every class with each of its specs, in the order of `CLASSES`. */
export const CLASS_SPECS: readonly ClassSpec[] = CLASSES.flatMap((name) =>
  (ONE_SPEC[name] ? [ONE_SPEC[name]] : ['Succession', 'Awakening']).map((spec) => ({
    class: name,
    spec,
  })),
)
