import { useEffect, useState } from 'react'

/** Play speeds (owner, 2026-12-18); it starts on 1x. */
export const SPEEDS = [0.25, 0.5, 1] as const

export type PlayClock = {
  /** Seconds into the combo. */
  time: number
  playing: boolean
  speed: number
  play: () => void
  pause: () => void
  seek: (time: number) => void
  setSpeed: (speed: number) => void
}

/**
 * The play clock of a combo `duration` seconds long: the only moving part of
 * the page. It counts time at its speed while playing and stops at the end;
 * playing again from the end starts over. With no duration it never runs.
 */
export function usePlayClock(duration: number | undefined, start = 0): PlayClock {
  const [time, setTime] = useState(start)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState<number>(1)

  useEffect(() => {
    if (!playing || duration === undefined) return
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const passed = ((now - last) / 1000) * speed
      last = now
      setTime((before) => {
        const next = Math.min(duration, before + passed)
        if (next >= duration) setPlaying(false)
        return next
      })
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing, duration, speed])

  return {
    time,
    playing,
    speed,
    play: () => {
      if (duration === undefined) return
      if (time >= duration) setTime(0)
      setPlaying(true)
    },
    pause: () => setPlaying(false),
    seek: (to) => setTime(Math.max(0, Math.min(duration ?? 0, to))),
    setSpeed,
  }
}
