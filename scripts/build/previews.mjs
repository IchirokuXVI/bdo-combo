// Adds to dist/ what a chat shows of a link (decision 0093, points 3 and 7):
// a small page with an image for each ready-made combo and layout, which
// sends a person on to the app, and the tags of every other link.
//
// Run it after `npm run build`: `npm run build:previews`. It needs the
// browser of the tests: `npx playwright install chromium`.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'

// Chats need whole addresses. It changes if the repository is renamed, as `base` in vite.config.ts.
const SITE = 'https://ichirokuxvi.github.io'
const PAGE_COLOR = '--color-page'
/** A drawn image is far bigger: the smallest was 67 kB on 2026-12-31. */
const LEAST_BYTES = 20_000
const root = path.resolve(import.meta.dirname, '../..')
const dist = path.join(root, 'dist')

const escaped = (text) =>
  text.replace(/[&<>"']/g, (one) => `&#${one.charCodeAt(0)};`)

/** Draws every preview, in the browser, with the app's own code. */
async function draw() {
  const server = await createServer({
    root,
    // Its own, so it never disturbs a dev server that is running.
    cacheDir: 'node_modules/.vite-previews',
    logLevel: 'warn',
    // A reload in the middle would lose the work.
    server: { hmr: false, watch: null },
  })
  let browser
  try {
    await server.listen()
    const { base } = server.config
    const address = new URL(base, server.resolvedUrls.local[0])
    browser = await chromium.launch()
    const page = await browser.newPage()
    // A picture that does not load leaves a hole in the image, and no error.
    const problems = []
    page.on('response', (one) => {
      if (one.status() >= 400) problems.push(`${one.status()} ${one.url()}`)
    })
    page.on('requestfailed', (one) => problems.push(`failed ${one.url()}`))
    const blank = new URL('previews-blank', address).href
    await page.route(blank, (route) =>
      route.fulfill({ contentType: 'text/html', body: '<!doctype html><html lang="en"></html>' }),
    )
    await page.goto(blank)
    const result = await page.evaluate(
      async ({ module, color }) => {
        const { previews } = await import(module)
        const made = await previews()
        const style = getComputedStyle(document.documentElement)
        return { made, color: style.getPropertyValue(color).trim() }
      },
      { module: `${base}scripts/build/previewsPage.ts`, color: PAGE_COLOR },
    )
    if (problems.length > 0) throw new Error(`Did not load:\n${problems.join('\n')}`)
    return { ...result, base }
  } finally {
    await browser?.close()
    await server.close()
  }
}

function check(made) {
  const paths = new Set()
  for (const { path: at, title, image } of made) {
    // Windows and macOS write C1 and c1 in one folder.
    const key = at.toLowerCase()
    if (paths.has(key)) throw new Error(`Two previews want the address ${at}`)
    paths.add(key)
    if (!title) throw new Error(`The preview ${at} has no name`)
    if (Buffer.byteLength(image, 'base64') < LEAST_BYTES) throw new Error(`The image of ${at || 'the site'} is empty`)
  }
}

/** What chats read. */
function tags({ path: at, title, description, width, height }, { base, color }) {
  const url = `${SITE}${base}${at}`
  const property = (name, content) => `<meta property="${name}" content="${escaped(String(content))}" />`
  const named = (name, content) => `<meta name="${name}" content="${escaped(content)}" />`
  return [
    named('description', description),
    named('theme-color', color),
    property('og:site_name', 'BDO Combo'),
    property('og:type', 'website'),
    property('og:title', title),
    property('og:description', description),
    property('og:url', url),
    property('og:image', `${url}preview.jpg`),
    property('og:image:width', width),
    property('og:image:height', height),
    named('twitter:card', 'summary_large_image'),
  ].join('\n    ')
}

/** The page of a ready-made item: a person goes on to the app, a chat reads the tags. */
function pageOf(preview, how) {
  const [kind, folder, name] = preview.path.split('/')
  const id = kind === 'layout' ? `${folder}:${name}` : `${folder}/${name}`
  const app = `${how.base}#/${kind}/${id}`
  // What it was opened with, such as `?layout=`, belongs after the `#` in the app.
  const script = `location.replace(${JSON.stringify(app).replaceAll('<', '\\u003c')} + location.search)`
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escaped(preview.title)} - BDO Combo</title>
    ${tags(preview, how)}
    <script>${script}</script>
  </head>
  <body>
    <a href="${escaped(app)}">Open ${escaped(preview.title)} in BDO Combo</a>
  </body>
</html>
`
}

const index = path.join(dist, 'index.html')
await access(index).catch(() => {
  throw new Error('There is no dist/index.html: run `npm run build` first')
})
const html = await readFile(index, 'utf8')
if (html.includes('og:image')) throw new Error('dist/ has its previews already: run `npm run build` first')

const { made, ...how } = await draw()
check(made)
for (const preview of made) {
  const folder = path.join(dist, preview.path)
  await mkdir(folder, { recursive: true })
  await writeFile(path.join(folder, 'preview.jpg'), preview.image, 'base64')
  const page =
    preview.path === ''
      ? html.replace('</head>', () => `  ${tags(preview, how)}\n  </head>`)
      : pageOf(preview, how)
  await writeFile(path.join(folder, 'index.html'), page)
}
const bytes = made.reduce((sum, { image }) => sum + Buffer.byteLength(image, 'base64'), 0)
console.log(`Wrote ${made.length} previews, ${(bytes / 1e6).toFixed(1)} MB of images.`)
