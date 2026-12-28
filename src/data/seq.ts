// The text of a combo's steps, `seq` (specs/saved-data.md): skills separated
// by spaces. `~X` is a wait before X, and `X:1` is X left after 1 of its hits
// (decision 0067, point 7).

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
}

/** The steps of a `seq`. */
export function parseSeq(seq: string): SeqStep[] {
  return seq
    .split(/\s+/)
    .filter((step) => step !== '' && step !== '~')
    .map((step) => {
      const [skill, hits] = step.replace(/^~/, '').split(/:(?=\d+$)/)
      return {
        skill,
        wait: step.startsWith('~'),
        ...(hits !== undefined && { hits: Number(hits) }),
      }
    })
}

/** The skills of a `seq`, in order. */
export const skillsOfSeq = (seq: string): string[] => parseSeq(seq).map(({ skill }) => skill)

/** The steps as a `seq`. */
export const toSeq = (steps: readonly SeqStep[]): string =>
  steps
    .map(({ skill, wait, hits }) => `${wait ? '~' : ''}${skill}${hits === undefined ? '' : `:${hits}`}`)
    .join(' ')
