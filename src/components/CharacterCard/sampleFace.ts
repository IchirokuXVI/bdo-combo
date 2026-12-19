// For stories only: a drawn head in place of a face picture of the game, as
// in mock 43, in the size of the real ones.
import type { ReadFace } from './FacePicture.tsx'

export const sampleFace: ReadFace = () => {
  const canvas = new OffscreenCanvas(624, 804)
  const draw = canvas.getContext('2d')!
  const colour = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name)
  draw.fillStyle = colour('--color-page')
  draw.fillRect(0, 0, 624, 804)
  draw.fillStyle = colour('--color-line')
  for (const [x, y, width, height] of [
    [312, 320, 150, 200],
    [312, 804, 310, 230],
  ]) {
    draw.beginPath()
    draw.ellipse(x, y, width, height, 0, 0, 2 * Math.PI)
    draw.fill()
  }
  return createImageBitmap(canvas)
}
