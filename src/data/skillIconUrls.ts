// The icons of the skills that are known by their number, as BDO Codex
// names the files (research-data-files.md, "skill-tooltips.json"). There
// are thousands: this file is fetched only with the first class that
// needs one, and no icon is put inside the code.
const files = import.meta.glob<string>(
  '../../docs/research/ui-layout/icons/skills/*.webp',
  { eager: true, import: 'default', query: '?url&no-inline' },
)

/** File name without `.webp` → the icon's address. */
export const SKILL_ICON_URLS: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, -'.webp'.length),
    url,
  ]),
)
