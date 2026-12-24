// What the Monster field lists for the text typed in it (app-screens.md,
// "Parameters", row "Monster"; mocks 99, 100 and 102).

/** What the search reads of a zone. */
export type SearchedZone = {
  name: string
  /** As shown, such as "Human" or "Demihuman". */
  monsterType: string
  /** Monster DP. */
  dp: number
}

/** A row of the list: the typed number as a custom DP, or a zone. */
export type ZoneChoice<Zone> = { custom: number } | { zone: Zone }

/** From this number up, the first choice is the number as a custom DP. */
const CUSTOM_FROM = 100
/** From this number up, the nearest zones follow; below it, the zones whose DP starts with it. */
const NEAREST_FROM = 1000
const NEAREST = 6

/** The digits of a whole number, typed with or without thousands separators: "1,900" is "1900". */
function digitsOf(text: string): string | undefined {
  return /^\d[\d,]*$/.test(text) ? text.replaceAll(',', '') : undefined
}

/**
 * The choices for what is typed, in the order of the list.
 *
 * | Typed | Choices |
 * |---|---|
 * | nothing | every zone, in the given order |
 * | words | the zones with them anywhere in the name, or whose type of monster starts with them, in the given order. Capitals do not count |
 * | a number under 100 | the zones whose monster DP starts with it, highest DP first |
 * | 100 to 999 | the number as a custom DP, then the same zones |
 * | 1,000 and up | the number as a custom DP, then the six zones with the nearest monster DP, nearest first |
 *
 * The type must start with the words, because "human" lists no Demihuman
 * zone on mock 102. Zones equally far or with the same DP keep the given order.
 */
export function zoneSearch<Zone extends SearchedZone>(
  zones: readonly Zone[],
  text: string,
): ZoneChoice<Zone>[] {
  const wanted = text.trim().toLowerCase()
  if (wanted === '') return zones.map((zone) => ({ zone }))

  const digits = digitsOf(wanted)
  if (digits === undefined) {
    return zones
      .filter(
        (zone) =>
          zone.name.toLowerCase().includes(wanted) ||
          zone.monsterType.toLowerCase().startsWith(wanted),
      )
      .map((zone) => ({ zone }))
  }

  const dp = Number(digits)
  const found =
    dp >= NEAREST_FROM
      ? zones.toSorted((a, b) => Math.abs(a.dp - dp) - Math.abs(b.dp - dp)).slice(0, NEAREST)
      : zones.filter((zone) => String(zone.dp).startsWith(digits)).toSorted((a, b) => b.dp - a.dp)
  const rows = found.map((zone) => ({ zone }))
  return dp >= CUSTOM_FROM ? [{ custom: dp }, ...rows] : rows
}
