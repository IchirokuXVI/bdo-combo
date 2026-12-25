// How an input is written on a layout, and in the game's input guide when the
// layout is applied (decision 0052): short. Saved items and the research files keep the long form ("Shift +
// C"), so the short one can change with no change to them.

/** What Shift is called on a layout. The owner may still change it (decision 0051). */
const SHIFT = 'SFT'

/** The key alone, and not a word in the name of a skill ("Stratus Shift"). */
const SHIFT_KEY = /\bShift(?=\)?\s*\+)|(?<=\+\s*)Shift\b|(?<=^(?:Hold )?)Shift$/g

/** "S+LMB" for "S + LMB", and "SFT+E" for "Shift + E", also when the key may be left out: "(Shift) + LMB". */
export function shortInput(input: string): string {
  return input.replace(SHIFT_KEY, SHIFT).replace(/\s*\+\s*/g, '+')
}
