// The data in the link that Share copies (decision 0093; saved-data.md, "The
// data in a link"): a combo, a layout, what joins them and, only when the user
// says so, their stats. No component and no storage.
import type { TypedStats } from './parameters.ts'
import type { Layout, LayoutSlot, Link } from './researchData.ts'
import {
  isLive,
  making,
  readRecord,
  RECORD_FORMAT,
  RECORD_VERSION,
  savedEntry,
  type LiveRecord,
  type RecordKind,
  type SavedEntry,
} from './savedRecords.ts'
import type { SavedStats } from './savedStats.ts'
import { statsOfLink1 } from './transformers/link1.ts'

/**
 * The version of how a link is packed, apart from that of the items in it
 * (decision 0098, point 15). `1.` is read for ever: its items are of version 1.
 */
const LINK_VERSION = 2

type Named = {
  name: string
  class: string
  spec: string
  /** The game client its steps or slots are for, when it is known. */
  client?: number
}

/** What is shared: at least a combo or a layout. */
export type Shared = {
  combo?: Named & { built?: true; entry: SavedEntry }
  layout?: Named & { entry: Pick<Layout, 'inputs' | 'keys' | 'spacing' | 'cd' | 'qs'> }
  /** What the link between the two adds. */
  link?: Pick<Link, 'inputs' | 'steps'>
  /** The user's stats: only with "Share with my stats" and a combo. */
  stats?: SavedStats
}

/** The records of a link, with new ids: kept in memory until the user saves them. */
export type SharedRecords = readonly LiveRecord<'combo' | 'layout' | 'link'>[]

export type ReadLink =
  | { ok: true; records: SharedRecords }
  /** `newer`: made by a newer version of the app. `damaged`: anything else. */
  | { ok: false; reason: 'newer' | 'damaged' }

/** The most a link may unpack to: a small one could otherwise fill the memory. */
const MOST_BYTES = 100_000

// ------------------------------------------------------------------ stats

/** The typed stats in the order a link has them. A new one goes at the end of `StatsList`: never change this. */
const TYPED = [
  'ap',
  'critRate',
  'critDamage',
  'attackSpeed',
  'backDamage',
  'downDamage',
  'airDamage',
  'backShare',
  'downShare',
  'airShare',
] as const satisfies readonly (keyof TypedStats)[]

/** The stats with no field names, which would make a long link longer than a chat message takes. */
type StatsList = [
  typed: string[],
  attackSpeedLevel: number,
  critRateLevel: number,
  /** The id of a zone, or a custom DP. */
  monster: string | number | null,
  ticks: readonly string[],
  alwaysOn: readonly string[],
  addOns: [skill: number | null, ...addOns: string[]][],
]

function toList(stats: SavedStats): StatsList {
  const { typed, monster } = stats
  return [
    TYPED.map((stat) => typed[stat]),
    stats.attackSpeedLevel,
    stats.critRateLevel,
    !monster ? null : 'zone' in monster ? monster.zone : monster.dp,
    stats.ticks,
    stats.alwaysOn,
    stats.addOns.map(({ skill, addOns }) => [skill ?? null, ...addOns]),
  ]
}

const listOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

/** The list in the shape of a record's `stats`. Its values are not checked here: `readRecord` does. */
function fromList(list: readonly unknown[]) {
  const [typed, attackSpeedLevel, critRateLevel, monster, ticks, alwaysOn, rows] = list
  const texts = listOf(typed)
  return {
    typed: Object.fromEntries(TYPED.map((stat, i) => [stat, texts[i]])),
    attackSpeedLevel,
    critRateLevel,
    ...(monster !== null && { monster: typeof monster === 'number' ? { dp: monster } : { zone: monster } }),
    ticks,
    alwaysOn,
    addOns: listOf(rows).map((row) => {
      const [skill, ...addOns] = listOf(row)
      return { ...(skill !== null && { skill }), addOns }
    }),
  }
}

// ---------------------------------------------------------------- writing

const slotsOf = (slots: readonly LayoutSlot[]) =>
  slots.map(({ slot, skill, dx, dy }) => ({ slot, skill, dx, dy }) as LayoutSlot)

/**
 * Only the fields a link may have, each by its name: characters, `from`, ids
 * and the stats a combo was made with never get in.
 */
function content({ combo, layout, link, stats }: Shared) {
  return {
    version: RECORD_VERSION,
    ...(combo && {
      combo: {
        name: combo.name,
        class: combo.class,
        spec: combo.spec,
        client: combo.client,
        built: combo.built,
        entry: savedEntry(combo.entry),
      },
    }),
    ...(layout && {
      layout: {
        name: layout.name,
        class: layout.class,
        spec: layout.spec,
        client: layout.client,
        entry: {
          inputs: layout.entry.inputs,
          keys: layout.entry.keys,
          spacing: layout.entry.spacing,
          cd: slotsOf(layout.entry.cd),
          qs: slotsOf(layout.entry.qs),
        },
      },
    }),
    ...(link && { link: { inputs: link.inputs, steps: link.steps } }),
    ...(combo && stats && { stats: toList(stats) }),
  }
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

const fromBase64Url = (text: string) =>
  Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (one) => one.charCodeAt(0))

/** What is shared as the end of an address: `<version>.<data>`. */
export async function writeLink(shared: Shared): Promise<string> {
  const packed = new Blob([JSON.stringify(content(shared))])
    .stream()
    .pipeThrough(new CompressionStream('deflate-raw'))
  const bytes = new Uint8Array(await new Response(packed).arrayBuffer())
  return `${LINK_VERSION}.${toBase64Url(bytes)}`
}

// ---------------------------------------------------------------- reading

/** The text in packed bytes. Throws when they are cut short, damaged or too much. */
async function unpack(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  const reader = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream('deflate-raw'))
    .getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let text = ''
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return text + decoder.decode()
    size += value.length
    if (size > MOST_BYTES) {
      await reader.cancel()
      throw new Error('The link holds too much')
    }
    text += decoder.decode(value, { stream: true })
  }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * The combo, the layout and their link in the end of an address, as records
 * with new ids. They go through the check of every record, so a link follows
 * the same rules as a saved item.
 */
export async function readLink(text: string): Promise<ReadLink> {
  const damaged: ReadLink = { ok: false, reason: 'damaged' }
  const parts = /^(\d+)\.([\w-]+)$/.exec(text)
  if (!parts) return damaged
  const linkVersion = Number(parts[1])
  // What a newer version wrote may not even be packed the same way.
  if (linkVersion > LINK_VERSION) return { ok: false, reason: 'newer' }
  let shared: unknown
  try {
    shared = JSON.parse(await unpack(fromBase64Url(parts[2])))
  } catch {
    return damaged
  }
  if (!isObject(shared)) return damaged
  const version = linkVersion === 1 ? 1 : shared.version
  if (Number.isInteger(version) && (version as number) > RECORD_VERSION) {
    return { ok: false, reason: 'newer' }
  }

  const { now, newId } = making()
  const records: LiveRecord<'combo' | 'layout' | 'link'>[] = []
  /** Reads one part as a record, and says whether it could. */
  function add(kind: Exclude<RecordKind, 'character'>, data: Record<string, unknown>) {
    const record = { format: RECORD_FORMAT, version, id: newId(), kind, updatedAt: now.toISOString(), data }
    const read = readRecord(JSON.stringify(record))
    if (!read.ok || !isLive(read.record, 'combo', 'layout', 'link')) return undefined
    records.push(read.record)
    return { saved: read.record.id }
  }

  const { combo, layout, link, stats } = shared
  if (combo === undefined && layout === undefined) return damaged
  const ends: { combo?: { saved: string }; layout?: { saved: string } } = {}
  if (combo !== undefined) {
    if (!isObject(combo) || (stats !== undefined && !Array.isArray(stats))) return damaged
    const { name, class: className, spec, client, built, entry } = combo
    ends.combo = add('combo', {
      name,
      class: className,
      spec,
      characters: [],
      client,
      built,
      entry,
      ...(stats && { stats: linkVersion === 1 ? statsOfLink1(stats) : fromList(stats) }),
    })
    if (!ends.combo) return damaged
  }
  if (layout !== undefined) {
    if (!isObject(layout)) return damaged
    const { name, class: className, spec, client, entry } = layout
    ends.layout = add('layout', { name, class: className, spec, characters: [], client, entry })
    if (!ends.layout) return damaged
  }
  if (ends.combo && ends.layout) {
    if (link !== undefined && !isObject(link)) return damaged
    const { class: className, spec } = (isObject(combo) ? combo : layout) as Record<string, unknown>
    const data = { ...ends, class: className, spec, inputs: link?.inputs, steps: link?.steps }
    if (!add('link', data)) return damaged
  }
  return { ok: true, records }
}

// -------------------------------------------------------------- addresses

/** What a link opens: a ready-made item as it is, or what is written in the link. */
export type LinkTarget =
  | {
      kind: 'combo' | 'layout'
      /** `ninja-succession/C1`, `ninja-succession:c1`. */
      id: string
      /** The id of the layout or combo shown with it, when it is not the one its page starts with. */
      shown?: string
    }
  | { shared: Shared }

/**
 * The end of a ready-made item's own address, `combo/ninja-succession/C1/`: a
 * small page that `scripts/build/previews.mjs` makes, with a preview for
 * chats, which sends a person on to the app (decision 0093, point 3).
 */
export const readyMadePath = (kind: 'combo' | 'layout', id: string) =>
  `${kind}/${id.replace(':', '/')}/`

/** The whole address to copy. */
export async function linkAddress(target: LinkTarget): Promise<string> {
  const site = window.location.origin
  if ('shared' in target) {
    return `${site}${import.meta.env.BASE_URL}#/shared/${await writeLink(target.shared)}`
  }
  const { kind, id, shown } = target
  const other = shown ? `?${new URLSearchParams({ [kind === 'combo' ? 'layout' : 'combo']: shown })}` : ''
  return `${site}${import.meta.env.BASE_URL}${readyMadePath(kind, id)}${other}`
}
