// Every character the app knows, from the game's folder and from what the
// user saved, with the class and spec that count for it (decision 0038).
// No component.
import { NOTHING_FOUND, type FoundClass } from './characterClass.ts'
import { classText, type KnownCharacter } from './characterGroups.ts'
import { oneSpec, specsOf } from './classes.ts'
import { isLive, type SavedRecord } from './savedRecords.ts'

/** A character of the folder read last, with what its skills say. */
export type FoundCharacter = { account: string; number: string } & FoundClass

export type Character = KnownCharacter & {
  /** The id of its record, also while it has none: `character-<number>`. */
  id: string
  /** Whether it has a record: the user set something for it, or picked it for an item. */
  saved: boolean
  /** The class and spec the user set, each one or none; `classes` and `spec` are those that count. */
  set: SetClass
}

/** What the user set for a character. */
export type SetClass = { class?: string; spec?: string }

export const characterId = (number: string) => `character-${number}`

/**
 * The class and spec that count: what the user set wins over what the app
 * found, always. A class with one spec has that one. The spec found belongs
 * to the class found, so it does not count for another class.
 */
export function knownClass(set: SetClass = {}, found: FoundClass = NOTHING_FOUND): FoundClass {
  const classes = set.class ? [set.class] : found.classes
  if (classes.length !== 1) return { classes }
  const [only] = classes
  const chosen = set.spec && specsOf(only).includes(set.spec) ? set.spec : undefined
  const fromSkills = found.classes.length === 1 && found.classes[0] === only ? found.spec : undefined
  const spec = oneSpec(only) ?? chosen ?? fromSkills
  return { classes, ...(spec && { spec }) }
}

/**
 * What stands for a character where one is picked or named: its name, else
 * its class and spec ("Kunoichi, Awakening"), else its number.
 */
export const nameOrClass = (character: KnownCharacter) =>
  character.name ?? (classText(character) || `Number ${character.number}`)

/** A character can be picked for a combo or a layout once it has one class, named or not. */
export const canBePicked = ({ classes }: FoundClass) => classes.length === 1

/**
 * Those of the folder read last, in the game's order, then the saved ones the
 * folder does not have, by what they are called.
 */
export function knownCharacters(
  records: readonly SavedRecord[],
  found: readonly FoundCharacter[],
): Character[] {
  const saved = new Map(
    records.filter((record) => isLive(record, 'character')).map((record) => [record.id, record.data]),
  )
  const inFolder = found.map(({ account, number, ...skills }): Character => {
    const id = characterId(number)
    const own = saved.get(id)
    saved.delete(id)
    return {
      id,
      account,
      number,
      name: own?.name,
      ...knownClass(own, skills),
      saved: !!own,
      set: { class: own?.class, spec: own?.spec },
    }
  })
  const others = [...saved].map(
    ([id, { account, number, name, ...set }]): Character => ({
      id,
      account,
      number,
      name,
      ...knownClass(set),
      saved: true,
      set,
    }),
  )
  others.sort((a, b) => nameOrClass(a).localeCompare(nameOrClass(b)))
  return [...inFolder, ...others]
}

/** Those that can be picked, as the save dialog lists them. */
export const pickable = (characters: readonly Character[]) =>
  characters.filter(canBePicked).map((character) => ({
    id: character.id,
    name: nameOrClass(character),
    class: character.classes[0],
  }))
