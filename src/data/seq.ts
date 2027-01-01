// The text of a combo's steps, `seq` (specs/saved-data.md): skills separated
// by spaces. `~X` is a wait before X, and `X:1` is X left after 1 of its hits
// (decision 0067, point 7); `X:3h` and `X:3t` also say which of its two ways.

/**
 * Which of its two ways a skill is played (dps-method.md, "Both ways of a
 * skill"): with its keys, held or pressed on, or its start alone.
 */
export type Way = 'held' | 'plain'

/** How a skill is left early: the hits it lands, and for one with two ways which of them. */
export type Left = { hits: number; way?: Way }

/** One step of a sequence. */
export type SeqStep = {
  skill: string
  /** A wait comes before it. */
  wait: boolean
  /**
   * The hits it lands before the next skill cuts it short. None: all it can
   * land before that skill.
   */
  hits?: number
  /** With `hits` only, on a skill with two ways. None: the quicker one that lands them. */
  way?: Way
}

const WAYS: Readonly<Record<string, Way>> = { h: 'held', t: 'plain' }
const letterOf = (way: Way | undefined) => (way === undefined ? '' : way === 'held' ? 'h' : 't')

/** How a step is left early; none when it lands all it can. */
export const leftOf = ({ hits, way }: SeqStep): Left | undefined =>
  hits === undefined ? undefined : { hits, ...(way && { way }) }

/** A step left early like this; with none it lands all it can. */
export function withLeft(step: SeqStep, left: Left | undefined): SeqStep {
  const { hits: _hits, way: _way, ...whole } = step
  return { ...whole, ...left }
}

/** The steps of a `seq`. */
export function parseSeq(seq: string): SeqStep[] {
  return seq
    .split(/\s+/)
    .filter((step) => step !== '' && step !== '~')
    .map((step) => {
      const [, skill, hits, letter] = /^~?(.*?)(?::(\d+)([ht])?)?$/.exec(step)!
      return {
        skill,
        wait: step.startsWith('~'),
        ...(hits !== undefined && { hits: Number(hits) }),
        ...(letter !== undefined && { way: WAYS[letter] }),
      }
    })
}

/** The skills of a `seq`, in order. */
export const skillsOfSeq = (seq: string): string[] => parseSeq(seq).map(({ skill }) => skill)

/** The steps as a `seq`. */
export const toSeq = (steps: readonly SeqStep[]): string =>
  steps
    .map(({ skill, wait, hits, way }) =>
      `${wait ? '~' : ''}${skill}${hits === undefined ? '' : `:${hits}${letterOf(way)}`}`,
    )
    .join(' ')
