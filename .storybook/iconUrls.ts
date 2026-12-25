/**
 * Sends the addresses of the pictures as one list, on Storybook's dev server
 * only. There, Vite turns each picture of an `import.meta.glob` with `?url`
 * into a file of its own that holds nothing but the address: thousands of
 * requests for each story of a class. A review opens dozens of stories at
 * once, the browser then refuses requests (ERR_INSUFFICIENT_RESOURCES), and
 * stories stay empty. The app, its build and the tests are not touched.
 */
import { globSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

/** `import.meta.glob<string>('…/*.webp', { eager: true, …, query: '?url' })`. */
const PICTURES = /import\.meta\.glob<string>\(\s*'([^']+\.webp)',\s*(\{[^}]*\}),?\s*\)/g

export function iconUrls(): Plugin {
  let root = ''
  return {
    name: 'icon-urls',
    enforce: 'pre',
    apply: (_, { command }) => command === 'serve' && !process.env.VITEST,
    configResolved(config) {
      root = config.root
    },
    transform(code, id) {
      const file = id.split('?')[0]
      if (!file.includes('/src/') || !code.includes('import.meta.glob<string>')) return
      const folder = path.dirname(file)
      const made = code.replace(PICTURES, (whole, pattern: string, options: string) => {
        if (!options.includes('eager: true') || !options.includes('?url')) return whole
        const urls = globSync(pattern, { cwd: folder }).map((found) => {
          const from = found.replaceAll('\\', '/')
          const url = path.relative(root, path.resolve(folder, found)).replaceAll('\\', '/')
          return [from, `/${url}`]
        })
        return JSON.stringify(Object.fromEntries(urls.sort()))
      })
      return made === code ? undefined : { code: made, map: null }
    },
  }
}
