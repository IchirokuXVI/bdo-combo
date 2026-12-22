// The icon of each class, cut from the official site's class pages
// (docs/research/classes.md, "Class icons"). The files are named after the
// class with no space: `DarkKnight.webp`.
const files = import.meta.glob<string>('../../docs/research/ui-layout/icons/classes/*.webp', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
})

const urls: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, -'.webp'.length),
    url,
  ]),
)

/** The address of a class's icon, or none for a name that is not a class. */
export const classIconUrl = (name: string): string | undefined => urls[name.replaceAll(' ', '')]
