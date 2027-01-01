// Icons by the skill codes of Succession Ninja's footage-combos.json, for the samples of
// tests and stories; the app has every icon by skill number (skillInfo.ts).
// Bundled by Vite from where the research keeps them; nothing is copied. A
// skill code with no file has no icon, and the app shows the
// code instead (decision 0027).
const files = import.meta.glob<string>(
  '../../docs/research/ui-layout/icons/*.webp',
  { eager: true, import: 'default', query: '?url' },
)

const byCode = new Map<string, string>()
for (const [path, url] of Object.entries(files)) {
  const code = path.slice(path.lastIndexOf('/') + 1, -'.webp'.length)
  byCode.set(code, url)
}

/** The icon's address for a skill code, or `undefined` when there is none. */
export function skillIcon(code: string): string | undefined {
  return byCode.get(code)
}
