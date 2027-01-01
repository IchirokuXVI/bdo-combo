// The records of everything the user saves: their shape, the one check that
// reads them, and how they are made, changed, removed and compared. No
// storage and no component. The rules: specs/saved-data.md.
import type { LayoutSlots } from './layoutEditing.ts'
import { CLIENT } from './client.ts'
import { canBeSet, sameKey, type SlotKey } from './quickSlotKeys.ts'
import type { SavedStats } from './savedStats.ts'
import { keysInNumbers, seqInNumbers, slotsInNumbers } from './skillNumberNow.ts'
import type { ComboEntry, Layout, LayoutSlot, Link } from './researchData.ts'
import { skillsOfSeq } from './seq.ts'
import { to2 } from './transformers/to2.ts'

export const RECORD_FORMAT = 'bdo-combo-item'
/** The version this app writes. */
export const RECORD_VERSION = 2

export const LONGEST_NAME = 200
/** The most steps of a saved combo. */
export const MOST_STEPS = 500

/** What a saved combo and a saved layout both have. */
type ItemData = {
  name: string
  class: string
  spec: string
  /** The ready-made item it was copied from. */
  from?: string
  /** Ids of character records, none or more (decision 0034). */
  characters: readonly string[]
  /**
   * The game client of the app's data when its steps or slots were last
   * saved. None: it was last saved in version 1 (decision 0098).
   */
  client?: number
}

/** The fields of a combo's `entry`, each by its name: no other one of a combos.json gets into a saved item or a link. */
export type SavedEntry = Pick<ComboEntry, 'seq' | 'source' | 'about'> & { kind: 'combo' | 'loop' }

export const savedEntry = ({
  kind,
  seq,
  source,
  about,
}: Pick<ComboEntry, 'kind' | 'seq' | 'source' | 'about'>) =>
  ({
    kind,
    seq,
    ...(source !== undefined && { source }),
    ...(about !== undefined && { about }),
  }) as SavedEntry

export type ComboData = ItemData & {
  /**
   * The user's own steps, from the combo builder: its timings are on, it has
   * no `source`, and it is never the saved copy of a ready-made combo.
   */
  built?: true
  entry: SavedEntry
  /**
   * The user's stats when the combo builder last saved it, with the add-ons
   * of its own class and spec only (decision 0094, point 10). A note: only
   * its page uses them, through `statsInUse`.
   */
  stats?: SavedStats
}
export type LayoutData = ItemData & { entry: LayoutSlots }

/** One end of a link: a saved item, or a ready-made one. */
export type LinkEnd = { saved: string } | { shipped: string }

export type LinkData = {
  combo: LinkEnd
  layout: LinkEnd
  /** Those of its combo and layout: some numbers of a skill depend on the class. None: saved in version 1. */
  class?: string
  spec?: string
  inputs?: Link['inputs']
  steps?: Link['steps']
  /** The combo's card shows this layout. On at most one link of a combo. */
  card?: true
}

export type CharacterData = {
  /** The account folder and the character's number, as the game names them. */
  account: string
  number: string
  /**
   * What the user set, each one or none (decision 0038): the name is optional,
   * and the class and spec the app finds are not kept here.
   */
  name?: string
  class?: string
  spec?: string
}

type DataOf = {
  combo: ComboData
  layout: LayoutData
  link: LinkData
  character: CharacterData
}

export type RecordKind = keyof DataOf

type Head = {
  format: typeof RECORD_FORMAT
  version: typeof RECORD_VERSION
  id: string
  /** When it was first saved. None: that was in version 1. */
  createdAt?: string
  /** `YYYY-MM-DDTHH:MM:SS.mmmZ`. Always moves forward. */
  updatedAt: string
}

export type LiveRecord<K extends RecordKind = RecordKind> = {
  [Kind in K]: Head & { kind: Kind; data: DataOf[Kind]; deletedAt?: undefined }
}[K]

/** What is left of a removed item, so that another copy does not bring it back. */
export type RemovedRecord = Head & { kind: RecordKind; deletedAt: string; data?: undefined }

export type SavedRecord = LiveRecord | RemovedRecord

/** A saved combo or layout. */
export type SavedItem = LiveRecord<'combo' | 'layout'>

export function isLive<K extends RecordKind>(
  record: SavedRecord,
  ...kinds: K[]
): record is Extract<SavedRecord, { kind: K; deletedAt?: undefined }> {
  return record.deletedAt === undefined && (kinds as RecordKind[]).includes(record.kind)
}

// ---------------------------------------------------------------- reading

type Json = { readonly [key: string]: unknown }

/**
 * From each old version to the next, the `data` of each kind. Never remove
 * one (specs/saved-data.md, "Old formats").
 */
const TRANSFORMERS: Readonly<Record<number, Readonly<Record<RecordKind, (data: Json) => Json>>>> = {
  1: to2,
}

export type ReadResult =
  | { ok: true; record: SavedRecord }
  /** `newer`: written by a newer version of the app. `damaged`: anything else. */
  | { ok: false; reason: 'newer' | 'damaged' }

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isText = (value: unknown): value is string => typeof value === 'string'
/** The limits are in saved-data.md: a stricter one later would damage what people have. */
const isShort = (value: unknown, most: number) => isText(value) && value.length <= most
const isName = (value: unknown) => isFilled(value) && value.length <= LONGEST_NAME
const isFilled = (value: unknown): value is string => isText(value) && value !== ''
/** An id is also a file name in the folder, so it holds nothing a path could use. */
const isId = (value: unknown): value is string => isText(value) && /^[\w-]+$/.test(value)
const isOptional = (value: unknown, check: (value: unknown) => boolean) =>
  value === undefined || check(value)
const isNumberOfSkill = (value: unknown) => isText(value) && /^[1-9]\d*$/.test(value)
const isListOf = (value: unknown, check: (value: unknown) => boolean) =>
  Array.isArray(value) && value.every(check)
const isMapOf = (value: unknown, check: (value: unknown) => boolean) =>
  isObject(value) && Object.values(value).every(check)

function isTime(value: unknown): value is string {
  const time = isText(value) ? Date.parse(value) : NaN
  return !Number.isNaN(time) && new Date(time).toISOString() === value
}

/** 1 to 500 steps: `~` or nothing, a skill number, then the hits it lands, with the way it is played. */
function isSeq(value: unknown) {
  if (!isText(value)) return false
  const steps = value.split(' ')
  return steps.length <= MOST_STEPS && steps.every((step) => /^~?[1-9]\d*(:\d+[ht]?)?$/.test(step))
}

/** A text for each skill number. */
const isInputs = (value: unknown) =>
  isMapOf(value, (text) => isShort(text, 200)) && Object.keys(value as Json).every(isNumberOfSkill)

const isPlace = (value: unknown) => Number.isFinite(value) && Math.abs(value as number) <= 10_000

/** Slots with a number each. */
function isSlots(value: unknown, first: number, last: number) {
  if (!isListOf(value, isSlot(first, last))) return false
  const numbers = (value as LayoutSlot[]).map(({ slot }) => slot)
  return new Set(numbers).size === numbers.length
}

/** Step numbers, from 1, for `cd0` to `cd19` and `qs1` to `qs20`. */
const isSteps = (value: unknown) =>
  isMapOf(value, (steps) => isListOf(steps, (step) => Number.isInteger(step) && (step as number) >= 1)) &&
  Object.keys(value as Json).every((slot) => /^(cd(\d|1\d)|qs([1-9]|1\d|20))$/.test(slot))

/** Only the types: what the app no longer has stays in the item (decision 0098, point 6). */
const isStats = (value: unknown) =>
  isObject(value) &&
  isMapOf(value.typed, isText) &&
  Number.isInteger(value.attackSpeedLevel) &&
  Number.isInteger(value.critRateLevel) &&
  isOptional(
    value.monster,
    (monster) => isObject(monster) && isFilled(monster.zone) !== Number.isFinite(monster.dp),
  ) &&
  isListOf(value.ticks, isText) &&
  isListOf(value.alwaysOn, isText) &&
  isListOf(
    value.addOns,
    (row) => isObject(row) && isOptional(row.skill, Number.isInteger) && isListOf(row.addOns, isText),
  )

function isSlot(first: number, last: number) {
  return (value: unknown): value is LayoutSlot =>
    isObject(value) &&
    Number.isInteger(value.slot) &&
    (value.slot as number) >= first &&
    (value.slot as number) <= last &&
    (value.skill === null || isNumberOfSkill(value.skill)) &&
    // With no place it is not shown on the layout, and then it has a skill.
    ((isPlace(value.dx) && isPlace(value.dy)) ||
      (value.dx === undefined && value.dy === undefined && value.skill !== null))
}

const isKey = (value: unknown) =>
  isObject(value) &&
  Number.isInteger(value.keyCode) &&
  isOptional(value.alt, (alt) => alt === true) &&
  canBeSet(value as SlotKey)

/** Quick slot numbers 1 to 20, each with a key of its own. */
function isKeys(value: unknown) {
  if (!isMapOf(value, isKey)) return false
  const keys = Object.entries(value as Record<string, SlotKey>)
  return keys.every(
    ([slot, key], i) =>
      /^([1-9]|1\d|20)$/.test(slot) && !keys.slice(0, i).some(([, other]) => sameKey(key, other)),
  )
}

/** Rows and columns, each 0 to 100% in steps of 5. */
function isSpacing(value: unknown) {
  const isPercent = (one: unknown) =>
    typeof one === 'number' && Number.isInteger(one / 5) && one >= 0 && one <= 100
  return isObject(value) && isPercent(value.rows) && isPercent(value.columns)
}

const isItem = (data: Json) =>
  isName(data.name) &&
  isOptional(data.client, (client) => Number.isInteger(client) && (client as number) > 0) &&
  isFilled(data.class) &&
  isFilled(data.spec) &&
  isOptional(data.from, isFilled) &&
  isListOf(data.characters, isFilled)

const isLinkEnd = (value: unknown) =>
  isObject(value) && isFilled(value.saved) !== isFilled(value.shipped)

const DATA_CHECKS: Record<RecordKind, (data: Json) => boolean> = {
  combo: ({ entry, stats, built, ...data }) =>
    isItem(data) &&
    isOptional(stats, isStats) &&
    isOptional(built, (own) => own === true) &&
    isObject(entry) &&
    (entry.kind === 'combo' || entry.kind === 'loop') &&
    isSeq(entry.seq) &&
    isOptional(entry.source, (source) => !built && isShort(source, 500)) &&
    isOptional(entry.about, (about) => isShort(about, 2000)),
  layout: ({ entry, ...data }) =>
    isItem(data) &&
    isObject(entry) &&
    isOptional(entry.inputs, isInputs) &&
    isOptional(entry.keys, isKeys) &&
    isOptional(entry.spacing, isSpacing) &&
    isSlots(entry.cd, 0, 19) &&
    isSlots(entry.qs, 1, 20),
  link: (data) =>
    isLinkEnd(data.combo) &&
    isLinkEnd(data.layout) &&
    isOptional(data.class, isFilled) &&
    isOptional(data.spec, isFilled) &&
    isOptional(data.inputs, isInputs) &&
    isOptional(data.steps, isSteps) &&
    isOptional(data.card, (card) => card === true),
  character: (data) =>
    isFilled(data.account) &&
    isFilled(data.number) &&
    isOptional(data.name, isName) &&
    isOptional(data.class, isFilled) &&
    isOptional(data.spec, isFilled),
}

/**
 * A record with the number the app now knows a skill by where it had another
 * (decision 0089), on every read: a patch can renumber a skill at any time. Its
 * time stays: nothing the user made changed.
 */
function inNumbers(record: SavedRecord): SavedRecord {
  if (isLive(record, 'combo')) {
    const { entry } = record.data
    return { ...record, data: { ...record.data, entry: { ...entry, seq: seqInNumbers(entry.seq, record.data.class) } } }
  }
  if (isLive(record, 'layout')) {
    const { entry } = record.data
    return {
      ...record,
      data: {
        ...record.data,
        entry: {
          ...entry,
          ...(entry.inputs && { inputs: keysInNumbers(entry.inputs, record.data.class) }),
          cd: slotsInNumbers(entry.cd, record.data.class),
          qs: slotsInNumbers(entry.qs, record.data.class),
        },
      },
    }
  }
  if (isLive(record, 'link') && record.data.inputs) {
    return { ...record, data: { ...record.data, inputs: keysInNumbers(record.data.inputs, record.data.class) } }
  }
  return record
}

/** The version of a record as it was stored; none when the value is no record. */
export function versionOf(value: unknown): number | undefined {
  return isObject(value) && value.format === RECORD_FORMAT && Number.isInteger(value.version)
    ? (value.version as number)
    : undefined
}

/**
 * A record of an older version as one of this version. Throws when a
 * transformer does, or when there is none. A removed record has no data.
 */
function transformed(record: Json, from: number): Json {
  let now = record
  for (let version = from; version < RECORD_VERSION; version++) {
    const { data } = now
    now = {
      ...now,
      version: version + 1,
      ...(data !== undefined && {
        data: TRANSFORMERS[version][now.kind as RecordKind](data as Json),
      }),
    }
  }
  return now
}

/**
 * Turns unknown text into a record of the current version, or says why it
 * cannot. Every way a record comes in goes through here.
 */
export function readRecord(text: string): ReadResult {
  const damaged: ReadResult = { ok: false, reason: 'damaged' }
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    return damaged
  }
  const version = versionOf(value)
  if (version === undefined) return damaged
  if (version > RECORD_VERSION) return { ok: false, reason: 'newer' }
  let record: Json
  try {
    record = transformed(value as Json, version)
  } catch {
    // One damaged item: the others are read (decision 0098, point 11).
    return damaged
  }
  if (!isId(record.id) || !isTime(record.updatedAt) || !isOptional(record.createdAt, isTime)) return damaged
  if (!isText(record.kind) || !Object.hasOwn(DATA_CHECKS, record.kind)) return damaged
  const valid =
    record.deletedAt !== undefined
      ? isTime(record.deletedAt) && record.data === undefined
      : isObject(record.data) &&
        DATA_CHECKS[record.kind as RecordKind](record.data) &&
        (record.kind !== 'character' || record.id === `character-${record.data.number}`)
  return valid ? { ok: true, record: inNumbers(record as SavedRecord) } : damaged
}

// ----------------------------------------------------- making and changing

/** What the functions below take from outside: the clock and new ids. */
export type Making = { now: Date; newId: () => string }

export const making = (): Making => ({ now: new Date(), newId: () => crypto.randomUUID() })

function create<K extends RecordKind>(
  kind: K,
  data: DataOf[K],
  { now, newId }: Making,
): LiveRecord<K> {
  return {
    format: RECORD_FORMAT,
    version: RECORD_VERSION,
    id: newId(),
    kind,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    data,
  } as LiveRecord<K>
}

/** The time of a change: now, or the old time plus 1 ms when the clock went back. */
export function later(record: SavedRecord, now: Date): string {
  return new Date(Math.max(now.getTime(), Date.parse(record.updatedAt) + 1)).toISOString()
}

/** What the user chooses when saving. */
export type Choices = { name: string; characters: readonly string[] }

/**
 * The saved copy of a ready-made item, the one changed last when there are
 * several. A combo saved from the combo builder (`built`) is never one, though it keeps `from`: it is the user's own combo,
 * and the ready-made one can still be saved.
 */
export function savedCopy(
  records: readonly SavedRecord[],
  kind: 'combo' | 'layout',
  from: string,
): SavedItem | undefined {
  return records
    .filter((record) => isLive(record, kind))
    .filter((record) => record.data.from === from)
    .filter((record) => !(record.kind === 'combo' && record.data.built))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
}

/**
 * Saves a ready-made combo: a copy of it and of its links. A link points at
 * the saved copy of its layout when there is one, else at the ready-made one.
 * Of several, the first is marked: its layout is the one on the card.
 */
export function saveCombo(
  records: readonly SavedRecord[],
  combo: { from: string; class: string; spec: string; entry: ComboEntry },
  links: readonly Link[],
  { name, characters }: Choices,
  make: Making,
): SavedRecord[] {
  const of = { class: combo.class, spec: combo.spec }
  const saved = create(
    'combo',
    { name, ...of, from: combo.from, characters, client: CLIENT, entry: savedEntry(combo.entry) },
    make,
  )
  const copies = links
    .filter((link) => link.combo === combo.from)
    .map((link, i, own) => {
      const layout = savedCopy(records, 'layout', link.layout)
      return create(
        'link',
        {
          combo: { saved: saved.id },
          layout: layout ? { saved: layout.id } : { shipped: link.layout },
          ...of,
          ...(link.inputs && { inputs: link.inputs }),
          ...(link.steps && { steps: link.steps }),
          ...(i === 0 && own.length > 1 && { card: true }),
        },
        make,
      )
    })
  return [saved, ...copies]
}

/**
 * Saves a ready-made layout: a copy of it, first in the list. The saved
 * combos that were linked to the ready-made one are linked to the copy from
 * now on. With `link`, the copy is also linked to that ready-made combo, as
 * when the layout is unlocked on the combo's page.
 */
export function saveLayout(
  records: readonly SavedRecord[],
  layout: Layout,
  { name, characters }: Choices,
  make: Making,
  link?: Link,
): SavedRecord[] {
  const of = { class: layout.class, spec: layout.spec }
  const saved = create(
    'layout',
    {
      name,
      ...of,
      from: layout.id,
      characters,
      client: CLIENT,
      entry: {
        ...(layout.inputs && { inputs: layout.inputs }),
        ...(layout.keys && { keys: layout.keys }),
        ...(layout.spacing && { spacing: layout.spacing }),
        cd: layout.cd,
        qs: layout.qs,
      },
    },
    make,
  )
  const moved = records
    .filter((record) => isLive(record, 'link'))
    .filter(({ data }) => 'shipped' in data.layout && data.layout.shipped === layout.id)
    .map((link) => ({
      ...link,
      updatedAt: later(link, make.now),
      data: { ...link.data, layout: { saved: saved.id }, ...of },
    }))
  const own = link && [
    create(
      'link',
      {
        combo: { shipped: link.combo },
        layout: { saved: saved.id },
        ...of,
        ...(link.inputs && { inputs: link.inputs }),
        ...(link.steps && { steps: link.steps }),
      },
      make,
    ),
  ]
  return [saved, ...moved, ...(own ?? [])]
}

/** A combo as the combo builder holds it. */
export type BuiltCombo = {
  /** Skill numbers separated by spaces; `~X` is a wait before X. */
  seq: string
  loop: boolean
  /** The user's stats now, with the add-ons of the combo's class and spec only. */
  stats?: SavedStats
}

/** What the builder writes of a combo: the user's own steps, for the game as the app knows it now. */
const builtData = ({ seq, loop, stats }: BuiltCombo) => ({
  client: CLIENT,
  built: true as const,
  entry: savedEntry({ kind: loop ? 'loop' : 'combo', seq }),
  ...(stats && { stats }),
})

/**
 * A combo built in the combo builder, saved for the first time. `from` is
 * the ready-made combo it was opened from, if any; its links are not copied.
 */
export function saveBuilt(
  combo: BuiltCombo & { class: string; spec: string; from?: string },
  { name, characters }: Choices,
  make: Making,
): LiveRecord<'combo'> {
  return create(
    'combo',
    {
      name,
      class: combo.class,
      spec: combo.spec,
      ...(combo.from !== undefined && { from: combo.from }),
      characters,
      ...builtData(combo),
    },
    make,
  )
}

/**
 * A saved combo with the steps of the combo builder, written into the record
 * as it is now, so its name and characters are kept. In its saved links, a
 * step is dropped from a slot's `steps` when it no longer holds the skill it
 * held: the slot would light for another skill. Nothing when the combo does
 * not exist any more.
 */
export function changeBuilt(
  records: readonly SavedRecord[],
  id: string,
  combo: BuiltCombo,
  now: Date,
): SavedRecord[] {
  const saved = records.filter((record) => isLive(record, 'combo')).find((one) => one.id === id)
  if (!saved) return []
  const changed = {
    ...saved,
    updatedAt: later(saved, now),
    data: {
      ...saved.data,
      ...builtData(combo),
    },
  }

  const was = skillsOfSeq(saved.data.entry.seq)
  const is = skillsOfSeq(combo.seq)
  /** Step numbers count from 1. */
  const same = (step: number) => is[step - 1] !== undefined && is[step - 1] === was[step - 1]
  const links = records
    .filter((record) => isLive(record, 'link'))
    .flatMap((link) => {
      const { steps, ...data } = link.data
      if (!steps || !('saved' in data.combo) || data.combo.saved !== id) return []
      const all = Object.entries(steps)
      const kept = all
        .map(([slot, numbers]) => [slot, numbers.filter(same)] as const)
        .filter(([, numbers]) => numbers.length > 0)
      const dropped = all.some(([slot, numbers]) => {
        const left = kept.find(([name]) => name === slot)?.[1]
        return left?.length !== numbers.length
      })
      if (!dropped) return []
      return {
        ...link,
        updatedAt: later(link, now),
        data: { ...data, ...(kept.length > 0 && { steps: Object.fromEntries(kept) }) },
      }
    })
  return [changed, ...links]
}

/** A layout from the game, saved as one of the user's own: it is a copy of no ready-made one. */
export function saveOwnLayout(
  { class: className, spec, ...entry }: LayoutSlots & { class: string; spec: string },
  { name, characters }: Choices,
  make: Making,
): LiveRecord<'layout'> {
  return create('layout', { name, class: className, spec, characters, client: CLIENT, entry }, make)
}

/** A new layout with no slots and no combo. */
export function newLayout(
  { class: className, spec, name, characters }: Choices & { class: string; spec: string },
  make: Making,
): LiveRecord<'layout'> {
  return create(
    'layout',
    { name, class: className, spec, characters, client: CLIENT, entry: { cd: [], qs: [] } },
    make,
  )
}

/**
 * Saves what a shared link holds: its combo, its layout and the link between
 * them, with new ids, so nothing of the user is replaced. The name is that of
 * `named`, the item the user is asked about; the other keeps its own. The
 * shared stats stay as those the combo was made with (decision 0093, point 8).
 */
export function saveShared(
  shared: readonly LiveRecord<'combo' | 'layout' | 'link'>[],
  named: 'combo' | 'layout',
  { name, characters }: Choices,
  make: Making,
): { write: SavedRecord[]; ids: { combo?: string; layout?: string } } {
  const newIds = new Map(shared.map(({ id }) => [id, make.newId()]))
  const end = (one: LinkEnd): LinkEnd => ('saved' in one ? { saved: newIds.get(one.saved)! } : one)
  const ids: { combo?: string; layout?: string } = {}
  const write = shared.map((record) => {
    const time = make.now.toISOString()
    const changed = { ...record, id: newIds.get(record.id)!, createdAt: time, updatedAt: time }
    if (record.kind === 'link') {
      const { data } = record
      return { ...changed, data: { ...data, combo: end(data.combo), layout: end(data.layout) } } as SavedRecord
    }
    ids[record.kind] = changed.id
    const { data } = record
    return {
      ...changed,
      data: { ...data, characters, ...(record.kind === named && { name }) },
    } as SavedRecord
  })
  return { write, ids }
}

/** A saved item with another name or other characters. */
export function changeItem(item: SavedItem, { name, characters }: Choices, now: Date): SavedItem {
  return {
    ...item,
    updatedAt: later(item, now),
    data: { ...item.data, name, characters },
  } as SavedItem
}

/**
 * A saved layout with other slots, texts, keys and spacing, written into the
 * record as it is now. The steps of a saved link follow a skill to its new slot, and are
 * dropped when its slot is gone or holds another skill. Nothing when the layout does not exist any more.
 */
export function changeSlots(
  records: readonly SavedRecord[],
  id: string,
  { cd, qs, inputs, keys, spacing }: LayoutSlots,
  now: Date,
): SavedRecord[] {
  const layout = records.filter((record) => isLive(record, 'layout')).find((one) => one.id === id)
  if (!layout) return []
  const { inputs: _inputs, keys: _keys, spacing: _spacing, ...before } = layout.data.entry
  const changed = {
    ...layout,
    updatedAt: later(layout, now),
    data: {
      ...layout.data,
      client: CLIENT,
      entry: {
        ...before,
        ...(inputs && { inputs }),
        ...(keys && { keys }),
        ...(spacing && { spacing }),
        cd,
        qs,
      },
    },
  }

  /** The skills of a layout, by the names a link's `steps` use. */
  const skills = (slots: LayoutSlots) =>
    new Map<string, string | null>([
      ...slots.cd.map(({ slot, skill }) => [`cd${slot}`, skill] as const),
      ...slots.qs.map(({ slot, skill }) => [`qs${slot}`, skill] as const),
    ])
  const was = skills(before)
  const is = skills({ cd, qs })
  /** The slot that holds the skill of this one now: itself, or the only one the skill is new in. */
  const slotNow = (slot: string) => {
    const skill = was.get(slot)
    if (is.has(slot) && is.get(slot) === skill) return slot
    if (!skill) return undefined
    const taken = [...is].filter(([name, held]) => held === skill && was.get(name) !== skill)
    return taken.length === 1 ? taken[0][0] : undefined
  }
  const links = records
    .filter((record) => isLive(record, 'link'))
    .flatMap((link) => {
      const { steps, ...data } = link.data
      if (!steps || !('saved' in data.layout) || data.layout.saved !== id) return []
      const all = Object.entries(steps)
      if (all.every(([slot]) => slotNow(slot) === slot)) return []
      const kept = new Map<string, number[]>()
      for (const [slot, numbers] of all) {
        const now = slotNow(slot)
        // Two slots of one skill can both have gone to the same one.
        if (now) kept.set(now, [...(kept.get(now) ?? []), ...numbers].sort((a, b) => a - b))
      }
      return {
        ...link,
        updatedAt: later(link, now),
        data: { ...data, ...(kept.size > 0 && { steps: Object.fromEntries(kept) }) },
      }
    })
  return [changed, ...links]
}

const sameEnd = (a: LinkEnd, b: LinkEnd) =>
  'saved' in a ? 'saved' in b && a.saved === b.saved : 'shipped' in b && a.shipped === b.shipped

/** The links of a combo, in the order of their ids: the same in every browser. */
function linksOf(records: readonly SavedRecord[], combo: LinkEnd): LiveRecord<'link'>[] {
  return records
    .filter((record) => isLive(record, 'link'))
    .filter(({ data }) => sameEnd(data.combo, combo))
    .sort((a, b) => (a.id < b.id ? -1 : 1))
}

/** A link with the mark of the combo's card, or without it. */
function mark(link: LiveRecord<'link'>, on: boolean, now: Date): LiveRecord<'link'> {
  const { card: _card, ...data } = link.data
  return { ...link, updatedAt: later(link, now), data: on ? { ...data, card: true } : data }
}

/**
 * Assigns a layout to a combo: a link between them. Nothing when there is one.
 * The card of a saved combo keeps the layout it shows, so that one is marked
 * when none is yet. `records` have the saved ones of the two: the link keeps
 * their class and spec.
 */
export function assign(
  records: readonly SavedRecord[],
  combo: LinkEnd,
  layout: LinkEnd,
  make: Making,
): SavedRecord[] {
  const own = linksOf(records, combo)
  if (own.some(({ data }) => sameEnd(data.layout, layout))) return []
  const first = 'saved' in combo && own.length === 0
  const end = [combo, layout].flatMap((one) =>
    'saved' in one ? records.filter((record) => isLive(record, 'combo', 'layout') && record.id === one.saved) : [],
  )[0] as SavedItem | undefined
  const of = end && { class: end.data.class, spec: end.data.spec }
  const link = create('link', { combo, layout, ...of, ...(first && { card: true }) }, make)
  const unmarked = 'saved' in combo && !own.some(({ data }) => data.card)
  return unmarked && own.length > 0 ? [link, mark(own[0], true, make.now)] : [link]
}

/** Takes a layout off a combo: their link is removed, and both stay. */
export function unassign(
  records: readonly SavedRecord[],
  combo: LinkEnd,
  layout: LinkEnd,
  now: Date,
): RemovedRecord[] {
  return linksOf(records, combo)
    .filter(({ data }) => sameEnd(data.layout, layout))
    .map((link) => removed(link, now))
}

/**
 * Shows another of its layouts on a combo's card: the mark moves, so every
 * link it changes is written at once. Nothing when the layout is not assigned.
 */
export function showOnCard(
  records: readonly SavedRecord[],
  combo: LinkEnd,
  layout: LinkEnd,
  now: Date,
): SavedRecord[] {
  const own = linksOf(records, combo)
  const chosen = own.find(({ data }) => sameEnd(data.layout, layout))
  if (!chosen) return []
  return own
    .filter((link) => (link === chosen) !== (link.data.card === true))
    .map((link) => mark(link, link === chosen, now))
}

/** What stays of a removed record. */
function removed(record: SavedRecord, now: Date): RemovedRecord {
  const { format, version, id, kind, createdAt } = record
  const time = later(record, now)
  return { format, version, id, kind, ...(createdAt && { createdAt }), updatedAt: time, deletedAt: time }
}

/** Removes an item and its links: their records stay, with no data. */
export function removeItem(
  records: readonly SavedRecord[],
  id: string,
  now: Date,
): RemovedRecord[] {
  const isEnd = (end: LinkEnd) => 'saved' in end && end.saved === id
  return records
    .filter(
      (record) =>
        (record.id === id && record.deletedAt === undefined) ||
        (isLive(record, 'link') && (isEnd(record.data.combo) || isEnd(record.data.layout))),
    )
    .map((record) => removed(record, now))
}

/**
 * A character with what the user set for it. Its id comes from its
 * number, so two browsers make the same record, and one removed before comes
 * back as a later version of it.
 */
export function saveCharacter(
  records: readonly SavedRecord[],
  data: CharacterData,
  now: Date,
): LiveRecord<'character'> {
  const id = `character-${data.number}`
  const before = records.find((record) => record.id === id)
  const record = create('character', data, { now, newId: () => id })
  if (!before) return record
  const { createdAt: _now, ...rest } = record
  return {
    ...rest,
    ...(before.createdAt && { createdAt: before.createdAt }),
    updatedAt: later(before, now),
  }
}

/** The saved combos and layouts that have a character. */
export function itemsOf(records: readonly SavedRecord[], characterId: string): SavedItem[] {
  return records
    .filter((record) => isLive(record, 'combo', 'layout'))
    .filter(({ data }) => data.characters.includes(characterId))
}

/** Removes a character and takes it off its items, which stay (decision 0034, point 6). */
export function removeCharacter(
  records: readonly SavedRecord[],
  id: string,
  now: Date,
): SavedRecord[] {
  return [
    ...removeItem(records, id, now),
    ...itemsOf(records, id).map((item) =>
      changeItem(
        item,
        { name: item.data.name, characters: item.data.characters.filter((one) => one !== id) },
        now,
      ),
    ),
  ]
}

// -------------------------------------------------------------- comparing

/** Whether two values read from JSON are the same; the order of fields does not count. */
export function same(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((value, i) => same(value, b[i]))
  }
  if (isObject(a) && isObject(b)) {
    const fields = (value: Json) => Object.keys(value).filter((key) => value[key] !== undefined)
    const keys = fields(a)
    return keys.length === fields(b).length && keys.every((key) => same(a[key], b[key]))
  }
  return a === b
}

export type Comparison = {
  /** Records the browser must write. */
  toBrowser: SavedRecord[]
  /** Records the folder must write. */
  toFolder: SavedRecord[]
  /** The versions that lost: kept in a `replaced` snapshot before anything is written. */
  replaced: SavedRecord[]
}

/**
 * Compares the browser's records with the folder's, one by one: a record on
 * one side only is copied to the other; of two that differ, the one changed
 * last wins, a removal too, and the folder's when the time is the same.
 */
export function compareRecords(
  browser: readonly SavedRecord[],
  folder: readonly SavedRecord[],
): Comparison {
  const result: Comparison = { toBrowser: [], toFolder: [], replaced: [] }
  const inFolder = new Map(folder.map((record) => [record.id, record]))
  for (const mine of browser) {
    const theirs = inFolder.get(mine.id)
    inFolder.delete(mine.id)
    if (!theirs) {
      result.toFolder.push(mine)
    } else if (!same(mine, theirs)) {
      const browserWins = mine.updatedAt > theirs.updatedAt
      result[browserWins ? 'toFolder' : 'toBrowser'].push(browserWins ? mine : theirs)
      result.replaced.push(browserWins ? theirs : mine)
    }
  }
  result.toBrowser.push(...inFolder.values())
  return result
}
