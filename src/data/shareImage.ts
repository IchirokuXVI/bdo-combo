// The image that Share copies, drawn on a canvas (decision 0093, point 6;
// screen 190): the layout, then the name, DPS and duration, then the combo's
// skills in order. Every size is in px of the image. No component.
import type { ScreenshotPicture } from '../components/Screenshot/screenshotContext.ts'
import type { ViewSlot } from '../components/LayoutView/LayoutView.tsx'
import { seconds, wholeNumber } from './format.ts'
import { drawnAt, everySlotView, ICON, type Spacing } from './layoutEditing.ts'

export type ShareImage = {
  name: string
  /** "Ninja, Succession". */
  details: string
  /** None for a layout with no combo. */
  figures?: { dps?: number; duration?: number }
  /** The combo's skills in order, with a code to draw for one with no icon. */
  skills: readonly { code: string; icon?: string }[]
  layout?: { slots: readonly ViewSlot[]; spacing: Spacing }
  /** Behind the layout. None: a plain ground. */
  screenshot?: Pick<ScreenshotPicture, 'url' | 'width' | 'height'>
}

const WIDTH = 1600
/** 16:9, as the layout view. */
const LAYOUT_HEIGHT = 900
const SIDE = 40
const ABOVE = 36
const INSIDE = WIDTH - 2 * SIDE
const NAME = { size: 60, line: 66 }
const DETAILS = { size: 28, line: 35 }
const FIGURE = { size: 64, line: 64, gap: 56 }
const NAME_GAP = 48
const ABOVE_SKILLS = 32
/** The skills under a layout, and those of a combo with none. */
const UNDER_LAYOUT = { icon: 62, columns: 22, rowGap: 8 }
const ALONE = { icon: 120, columns: 11, rowGap: 20 }
const EDGE = 2
const CORNER = 4
/** An icon is 40 px in the middle of its 50 px slot, as in the layout view. */
const ART = 0.8
/** The key and the number of times are 14 px on a page about 1280 wide. */
const TAG = { size: 17.5, onIcon: 55 }

const rowsOf = ({ skills, layout }: ShareImage) => {
  const grid = layout ? UNDER_LAYOUT : ALONE
  return { ...grid, rows: Math.ceil(skills.length / grid.columns) }
}

/** The size of the image, known before it is drawn. */
export function shareImageSize(image: ShareImage): { width: number; height: number } {
  const { icon, rowGap, rows } = rowsOf(image)
  const skills = rows > 0 ? ABOVE_SKILLS + rows * (icon + rowGap) - rowGap : 0
  const texts = ABOVE + NAME.line + DETAILS.line + skills + SIDE
  return { width: WIDTH, height: (image.layout ? LAYOUT_HEIGHT : 0) + texts }
}

/** A picture, or none when it does not load. */
async function load(url: string | undefined): Promise<HTMLImageElement | undefined> {
  if (!url) return undefined
  const picture = new Image()
  picture.src = url
  try {
    await picture.decode()
    return picture
  } catch {
    return undefined
  }
}

/** The colours and fonts of the design standard. */
function look() {
  const style = getComputedStyle(document.documentElement)
  const value = (name: string) => style.getPropertyValue(name).trim()
  return {
    page: value('--color-page'),
    panel: value('--color-panel'),
    raised: value('--color-raised'),
    border: value('--color-border'),
    quiet: value('--color-quiet-text'),
    text: value('--color-text'),
    black: value('--color-black'),
    title: (size: number) => `600 ${size}px ${value('--font-title')}`,
    body: (size: number) => `400 ${size}px ${value('--font-text')}`,
  }
}

type Look = ReturnType<typeof look>
type Pen = CanvasRenderingContext2D

/** One line of text with its middle in a line box, as a browser sets it. */
function write(
  pen: Pen,
  text: string,
  { font, color, x, top, line }: { font: string; color: string; x: number; top: number; line: number },
) {
  pen.font = font
  pen.fillStyle = color
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = pen.measureText(text)
  pen.fillText(text, x, top + (line - up - down) / 2 + up)
}

/** The text, cut with "…" when it is wider than there is room for. */
function cut(pen: Pen, text: string, font: string, room: number): string {
  pen.font = font
  if (pen.measureText(text).width <= room) return text
  const letters = [...text]
  while (letters.length > 0 && pen.measureText(`${letters.join('').trimEnd()}…`).width > room) letters.pop()
  return `${letters.join('').trimEnd()}…`
}

/** A box with rounded corners and its edge inside it. */
function box(pen: Pen, x: number, y: number, size: number, fill: string, edge: string) {
  pen.beginPath()
  pen.roundRect(x, y, size, size, CORNER)
  pen.fillStyle = edge
  pen.fill()
  pen.beginPath()
  pen.roundRect(x + EDGE, y + EDGE, size - 2 * EDGE, size - 2 * EDGE, CORNER - EDGE)
  pen.fillStyle = fill
  pen.fill()
}

/** A skill's icon, or its code when it has none. */
function drawSkill(
  pen: Pen,
  skill: { code: string; picture?: HTMLImageElement },
  { x, y, size }: { x: number; y: number; size: number },
  colors: Look,
) {
  const { code, picture } = skill
  if (picture) {
    box(pen, x, y, size, colors.raised, colors.page)
    pen.drawImage(picture, x + EDGE, y + EDGE, size - 2 * EDGE, size - 2 * EDGE)
    return
  }
  box(pen, x, y, size, colors.panel, colors.border)
  pen.save()
  pen.clip()
  pen.textAlign = 'center'
  write(pen, code, { font: colors.title(size * 0.4), color: colors.text, x: x + size / 2, top: y, line: size })
  pen.restore()
}

/** A small tag, such as a key: `at` is its middle, or its right edge. */
function drawTag(
  pen: Pen,
  lines: readonly string[],
  { x, y, size, right }: { x: number; y: number; size: number; right?: boolean },
  { fill, color, font }: { fill: string; color: string; font: string },
) {
  pen.font = font
  const width = Math.max(...lines.map((line) => pen.measureText(line).width)) + 0.58 * size
  const line = 1.1 * size
  const left = right ? x - width : x - width / 2
  pen.fillStyle = fill
  pen.fillRect(left, y, width, line * lines.length)
  pen.save()
  pen.textAlign = 'center'
  lines.forEach((text, i) => write(pen, text, { font, color, x: left + width / 2, top: y + i * line, line }))
  pen.restore()
}

type Loaded = (url: string | undefined) => HTMLImageElement | undefined

function drawLayout(pen: Pen, image: ShareImage, loaded: Loaded, colors: Look) {
  const { slots, spacing } = image.layout!
  const view = everySlotView(slots, spacing)
  const scale = WIDTH / view.width
  const picture = loaded(image.screenshot?.url)
  pen.save()
  pen.beginPath()
  pen.rect(0, 0, WIDTH, LAYOUT_HEIGHT)
  pen.clip()
  pen.fillStyle = picture ? colors.black : colors.raised
  pen.fillRect(0, 0, WIDTH, LAYOUT_HEIGHT)
  if (picture) {
    const { width, height } = image.screenshot!
    pen.drawImage(
      picture,
      (-width / 2 - view.x) * scale,
      (-height / 2 - view.y) * scale,
      width * scale,
      height * scale,
    )
  }
  const size = ICON * scale
  const placed = slots.map((slot) => {
    const { dx, dy } = drawnAt(slot, spacing)
    return { ...slot, x: (dx - view.x) * scale, y: (dy - view.y) * scale }
  })
  const tag = TAG.size * Math.min(1, size / TAG.onIcon)
  const font = colors.title(tag)
  for (const { skill, icon, times, x, y } of placed) {
    if (skill === undefined) {
      box(pen, x, y, size, colors.raised, colors.page)
      continue
    }
    const inset = (size * (1 - ART)) / 2
    drawSkill(pen, { code: skill, picture: loaded(icon) }, { x: x + inset, y: y + inset, size: size * ART }, colors)
    if (times) {
      drawTag(pen, [`${times}x`], { x: x + size, y, size: tag, right: true }, { fill: colors.text, color: colors.page, font })
    }
  }
  // Over every icon, so a key can always be read.
  for (const { hotkey, x, y } of placed) {
    if (!hotkey) continue
    pen.font = font
    // Too wide for its icon, it goes on after the "+".
    const lines = pen.measureText(hotkey).width + 0.58 * tag > size ? hotkey.split(/(?<=\+) /) : [hotkey]
    drawTag(pen, lines, { x: x + size / 2, y, size: tag }, { fill: colors.page, color: colors.text, font })
  }
  pen.restore()
}

/** The figures from the right edge, and how much room they took. */
function drawFigures(pen: Pen, { figures }: ShareImage, bottom: number, colors: Look): number {
  const shown = [
    ...(figures?.duration === undefined ? [] : [{ value: seconds(figures.duration), label: 'Duration' }]),
    ...(figures?.dps === undefined ? [] : [{ value: wholeNumber(figures.dps), label: 'DPS (%/s)' }]),
  ]
  const top = bottom - DETAILS.line - FIGURE.line
  let right = WIDTH - SIDE
  pen.save()
  pen.textAlign = 'right'
  for (const { value, label } of shown) {
    write(pen, value, { font: colors.title(FIGURE.size), color: colors.text, x: right, top, line: FIGURE.line })
    const width = pen.measureText(value).width
    write(pen, label, {
      font: colors.body(DETAILS.size),
      color: colors.quiet,
      x: right,
      top: top + FIGURE.line,
      line: DETAILS.line,
    })
    right -= Math.max(width, pen.measureText(label).width) + FIGURE.gap
  }
  pen.restore()
  return shown.length > 0 ? WIDTH - SIDE - right - FIGURE.gap + NAME_GAP : 0
}

/** Draws the image. PNG: the only picture browsers copy. */
export async function drawShareImage(image: ShareImage): Promise<Blob> {
  const colors = look()
  const urls = new Set(
    [image.screenshot?.url, ...image.skills.map(({ icon }) => icon), ...(image.layout?.slots ?? []).map(({ icon }) => icon)]
      .filter((url) => url !== undefined),
  )
  const words = `${image.name}${image.details}`
  const [pictures] = await Promise.all([
    Promise.all([...urls].map(async (url) => [url, await load(url)] as const)),
    // A canvas does not wait for a font: it would draw with another one.
    document.fonts.load(colors.title(NAME.size), `${words}0123456789.,+s…`),
    document.fonts.load(colors.body(DETAILS.size), `${words}DPS (%/s)`),
  ])
  const byUrl = new Map(pictures)
  const loaded: Loaded = (url) => (url === undefined ? undefined : byUrl.get(url))

  const canvas = document.createElement('canvas')
  const { width, height } = shareImageSize(image)
  canvas.width = width
  canvas.height = height
  const pen = canvas.getContext('2d')!
  pen.imageSmoothingQuality = 'high'
  pen.fillStyle = colors.panel
  pen.fillRect(0, 0, width, height)
  if (image.layout) drawLayout(pen, image, loaded, colors)

  const top = (image.layout ? LAYOUT_HEIGHT : 0) + ABOVE
  const bottom = top + NAME.line + DETAILS.line
  const room = INSIDE - drawFigures(pen, image, bottom, colors)
  const title = colors.title(NAME.size)
  const line = { x: SIDE, color: colors.text, top, line: NAME.line }
  write(pen, cut(pen, image.name, title, room), { ...line, font: title })
  const body = colors.body(DETAILS.size)
  write(pen, cut(pen, image.details, body, room), {
    font: body,
    color: colors.quiet,
    x: SIDE,
    top: top + NAME.line,
    line: DETAILS.line,
  })

  const { icon, columns, rowGap } = rowsOf(image)
  const step = (INSIDE - icon) / (columns - 1)
  image.skills.forEach(({ code, icon: url }, i) => {
    const place = {
      x: SIDE + (i % columns) * step,
      y: bottom + ABOVE_SKILLS + Math.floor(i / columns) * (icon + rowGap),
      size: icon,
    }
    drawSkill(pen, { code, picture: loaded(url) }, place, colors)
  })

  // Not toBlob: Chromium makes its PNG only while the page is idle, so on a
  // busy computer the image took more than 5 seconds.
  const data = canvas.toDataURL('image/png')
  if (!data.startsWith('data:image/png')) throw new Error('The image was not made')
  return (await fetch(data)).blob()
}

/** Downloads the image, for a browser that does not copy it. */
export function downloadImage(name: string, image: Blob) {
  const url = URL.createObjectURL(image)
  const link = document.createElement('a')
  link.href = url
  link.download = `${name.replace(/[\\/:*?"<>|]/g, '-')}.png`
  link.click()
  // After the browser has started the download.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
