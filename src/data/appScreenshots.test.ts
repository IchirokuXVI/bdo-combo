// Which of the app's screenshots a screen gets, and at which size
// (app-screens.md, "The screenshot"). The sizes are those the app has.
import { expect, test } from 'vitest'
import { bestScreenshot, fittedSize } from './appScreenshots.ts'

const size = (width: number, height: number) => ({ width, height })
const SHOTS = [size(3440, 1440), size(2560, 1440), size(1920, 1080), size(1600, 900)]

test('a screen with no screenshot of its own gets the smallest that is at least as big', () => {
  expect(bestScreenshot(SHOTS, size(1366, 768))).toEqual(size(1600, 900))
})

test('a screen bigger than every screenshot of its shape gets the biggest of that shape', () => {
  expect(bestScreenshot(SHOTS, size(3840, 2160))).toEqual(size(2560, 1440))
})

test('a 21:9 screen gets the 21:9 screenshot, also when a 16:9 one is nearer in size', () => {
  expect(bestScreenshot(SHOTS, size(2560, 1080))).toEqual(size(3440, 1440))
})

test('a 16:10 screen gets a 16:9 screenshot as wide as the screen, with bars above and below', () => {
  const screen = size(1920, 1200)
  const shot = bestScreenshot(SHOTS, screen)!
  expect([shot, fittedSize(shot, screen)]).toEqual([size(2560, 1440), size(1920, 1080)])
})
