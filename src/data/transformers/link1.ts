// The data of a shared link that starts with `1.` (saved-data.md, "The data in
// a link"). Such links are in chats, so this never changes, and it imports
// nothing. Its items are of version 1.

/** The typed stats, in the order the list has them. */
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
]

const listOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

/** The list of stats as the `stats` of a combo of version 1. What is in it is not checked here. */
export function statsOfLink1(list: readonly unknown[]) {
  const [typed, attackSpeedLevel, critRateLevel, monster, ticks, alwaysOn, rows] = list
  const texts = listOf(typed)
  return {
    typed: Object.fromEntries(TYPED.map((stat, i) => [stat, texts[i]])),
    attackSpeedLevel,
    critRateLevel,
    ...(monster !== null && { monster: typeof monster === 'number' ? { dp: monster } : { zone: monster } }),
    ticks,
    alwaysOn,
    // By class and spec folder; only the rows are read on.
    addOns: {
      own: listOf(rows).map((row) => {
        const [skill, ...addOns] = listOf(row)
        return { ...(skill !== null && { skill }), addOns }
      }),
    },
  }
}
