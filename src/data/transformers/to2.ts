// From version 1 of a saved item to version 2 (decision 0098; saved-data.md,
// "Old formats"): one function for each kind, from `data` to `data`. People
// have items of version 1, so this never changes, and it imports nothing:
// what it needs is written here.

type Json = { readonly [key: string]: unknown }

/** The skill codes of Succession Ninja, as they were saved, and their numbers. `BH1`, the first hit of `BH`, has its skill's. */
const CODES: Readonly<Record<string, number>> = {
  BH1: 4719, BH: 4719, M: 4711, EM: 4723, HA: 6796, BM: 4704, BS: 4707, CT: 2078,
  FB: 4721, SF: 4715, MD: 2756, DC: 2811, FC: 4720, GC: 4038, RR: 4724, SM: 4722,
  ST: 3111, SS: 4701, DF: 4725, AC: 3112, CS: 3113, SC: 3116, GG: 3117, BO: 3129,
  DD: 3107, TK: 3105, MC: 4691, NS: 1684, BJ: 700, CC: 1701, TC: 1670, GS: 920,
  AS: 6797,
}

const inNumber = (skill: string) => (Object.hasOwn(CODES, skill) ? String(CODES[skill]) : skill)

/** `~M EM:1` is `~4711 4723:1`. */
const seqTo2 = (seq: string) =>
  seq
    .split(/\s+/)
    .filter((step) => step !== '' && step !== '~')
    .map((step) => {
      const [, wait, skill, hits] = /^(~?)(.*?)((?::\d+)?)$/.exec(step)!
      return `${wait}${inNumber(skill)}${hits}`
    })
    .join(' ')

/** The texts by skill. A key that is a number already wins over a code of the same skill. */
function inputsTo2(inputs: Json): Json {
  const texts = Object.entries(inputs)
  return {
    ...Object.fromEntries(texts.map(([skill, text]) => [inNumber(skill), text])),
    ...Object.fromEntries(texts.filter(([skill]) => inNumber(skill) === skill)),
  }
}

/** The id of a zone that was saved by its name: `Star's End` is `stars-end`. */
export const zoneTo2 = (name: string): string =>
  name
    .toLowerCase()
    .replace(/['\u2019]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function statsTo2(stats: Json): Json {
  const { typed, attackSpeedLevel, critRateLevel, ticks, alwaysOn } = stats
  const monster = stats.monster as { zone?: string } | undefined
  // By class and spec folder, and only ever that of the combo.
  const [rows = []] = Object.values(stats.addOns as Json)
  return {
    typed,
    attackSpeedLevel,
    critRateLevel,
    ...(monster && { monster: monster.zone === undefined ? monster : { zone: zoneTo2(monster.zone) } }),
    ticks,
    alwaysOn,
    addOns: rows,
  }
}

function combo({ entry, stats, ...data }: Json): Json {
  const { kind, seq, source, about } = entry as { kind: string; seq: string; source: string; about?: string }
  const built = source.startsWith('user,')
  return {
    ...data,
    ...(built && { built }),
    entry: {
      kind,
      seq: seqTo2(seq),
      ...(!built && { source }),
      ...(about !== undefined && { about }),
    },
    ...(stats !== undefined && { stats: statsTo2(stats as Json) }),
  }
}

function layout({ entry, ...data }: Json): Json {
  const { inputs, cd, qs, ...rest } = entry as { inputs?: Json; cd: Json[]; qs: Json[] }
  const slotTo2 = (slot: Json) =>
    typeof slot.skill === 'string' ? { ...slot, skill: inNumber(slot.skill) } : slot
  return {
    ...data,
    entry: {
      ...(inputs && { inputs: inputsTo2(inputs) }),
      ...rest,
      cd: cd.map(slotTo2),
      qs: qs.map(slotTo2),
    },
  }
}

const link = ({ inputs, ...data }: Json): Json => ({
  ...data,
  ...(inputs !== undefined && { inputs: inputsTo2(inputs as Json) }),
})

export const to2 = { combo, layout, link, character: (data: Json): Json => data }
