import type { ScreenshotPicture } from './screenshotContext.ts'

/**
 * A drawn picture for the stories, not a screenshot: the repository has none
 * without the game's UI yet (decision 0025). The cross is the screen centre.
 */
export function sampleScreenshot(width: number, height: number): ScreenshotPicture {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="#3d5a73"/>
    <rect y="60%" width="100%" height="40%" fill="#4d5c3a"/>
    <path d="M${width / 2} 0V${height}M0 ${height / 2}H${width}" stroke="#a9b8b0" stroke-width="4"/>
  </svg>`
  const url = `data:image/svg+xml,${encodeURIComponent(svg)}`
  return { url, smallUrl: url, width, height }
}
