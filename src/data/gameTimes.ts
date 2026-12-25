// How long a skill of game-skills.json takes: the time rule of
// docs/research/game-files/timing.md over the pieces of a route. The plain
// variant of that file's "Worked examples from game-skills.json": no hit
// freeze, no speed change lost to a hit's freeze, nothing added per piece.
// A port of `time_to` in scripts/research/game_files_lib.py, as
// scripts/research/game_skills_times.py applies it; both give the same
// figures. Every time is an estimate (decision 0049).
import type { GameCut, GamePiece } from './gameSkills.ts'

/** File frames a second. */
const FILE_FRAMES = 30
/** The times are given in 60ths of a second, as the frames of dps-method.md. */
const SIXTIETHS = 60

/**
 * 60ths of a second from a piece's start to a file frame, at an attack
 * speed bonus (0.2 is +20%).
 *
 * - Attack speed changes a piece only when it `scales`.
 * - A speed change replaces the piece's speed. With 0 seconds it lasts, and
 *   it is the speed that comes back after a later change that lasts some
 *   seconds. That length shrinks with attack speed.
 * - Slow motion multiplies the speed for its seconds, in real time.
 * - A change placed before the piece's start still counts.
 */
export function pieceTime(piece: GamePiece, frame: number, attackSpeed: number): number {
  const bonus = piece.scales ? 1 + attackSpeed : 1
  const changes = (piece.changes ?? [])
    .map((change) =>
      'speed' in change
        ? { at: change.frame, slow: false, value: change.speed, seconds: change.seconds }
        : { at: change.frame, slow: true, value: change.slow_rate, seconds: change.slow_seconds },
    )
    .sort(
      (a, b) =>
        Math.max(a.at, piece.start) - Math.max(b.at, piece.start) ||
        a.at - b.at ||
        Number(a.slow) - Number(b.slow),
    )
  let time = 0
  let at = piece.start
  let base = piece.speed
  let pace = piece.speed
  let paceUntil: number | undefined
  let slow = 1
  let slowUntil: number | undefined
  let i = 0
  for (;;) {
    while (i < changes.length && changes[i].at <= at + 1e-9) {
      const { slow: isSlow, value, seconds } = changes[i]
      if (isSlow) {
        slow = value
        slowUntil = time + seconds
      } else {
        pace = value
        paceUntil = seconds ? time + seconds / bonus : undefined
        if (!seconds) base = value
      }
      i += 1
    }
    if (at >= frame - 1e-9) return time * SIXTIETHS
    const rate = pace * slow * bonus * FILE_FRAMES
    const goal = Math.min(frame, i < changes.length ? changes[i].at : frame)
    const step = rate > 0 ? (goal - at) / rate : 1e9
    const ends = [paceUntil, slowUntil].filter(
      (until): until is number => until !== undefined && until < time + step - 1e-12,
    )
    if (ends.length > 0) {
      const until = Math.min(...ends)
      at += (until - time) * rate
      time = until
    } else {
      time += step
      at = goal
    }
    if (paceUntil !== undefined && paceUntil <= time + 1e-12) {
      pace = base
      paceUntil = undefined
    }
    if (slowUntil !== undefined && slowUntil <= time + 1e-12) {
      slow = 1
      slowUntil = undefined
    }
  }
}

/**
 * 60ths of a second from the start of a route to a cut, or to its end with
 * none: every piece before the cut's played to its `end`, then that piece
 * from its `start` to the cut's frame. A cut after the last piece (its
 * piece is the number of pieces) is made from the waiting pose, which is
 * not in the file: it takes the time to the end, whatever its frame. A
 * frame a rounding hair past its piece's `end` is played as it is written.
 */
export function routeTime(
  pieces: readonly GamePiece[],
  attackSpeed: number,
  cut?: GameCut,
): number {
  const last = cut ? Math.min(cut[0], pieces.length) : pieces.length
  let time = 0
  for (let n = 0; n < last; n++) time += pieceTime(pieces[n], pieces[n].end, attackSpeed)
  if (cut && last < pieces.length) time += pieceTime(pieces[last], cut[1], attackSpeed)
  return time
}
