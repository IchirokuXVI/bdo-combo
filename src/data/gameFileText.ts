// The game's settings files as text: one character for each byte, so that
// every byte the app does not mean to change stays as it was (decision 0002,
// point 5). Never an XML parser: the files have no root element. The form of
// the files: docs/research/ui-file/format.md, "Byte details". No folder and
// no component.

/** The new text of a file, or why nothing may be written. */
export type Changed = { text: string } | { refused: string }

/** What is wrong with one block of a file. */
export type FileProblem = { block: string; text: string }

/** The bytes of a file as text, one character for each byte. Not UTF-8: that loses bytes. */
export function fromBytes(bytes: Uint8Array): string {
  let text = ''
  // In pieces: a whole account file is too many arguments for one call.
  for (let i = 0; i < bytes.length; i += 8192) {
    text += String.fromCharCode(...bytes.subarray(i, i + 8192))
  }
  return text
}

/** The bytes to write. Throws on a character that is not one byte: it did not come from a file. */
export function toBytes(text: string): Uint8Array {
  const bytes = new Uint8Array(text.length)
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i)
    if (code > 255) throw new Error(`Character ${i} of the text is not one byte`)
    bytes[i] = code
  }
  return bytes
}

/** The lines of a file. Each keeps its `\r`, so joining them gives the same bytes. */
export const splitLines = (text: string): string[] => text.split('\n')

export const joinLines = (lines: readonly string[]): string => lines.join('\n')

/** A line without its `\r`. */
const bare = (line: string) => (line.endsWith('\r') ? line.slice(0, -1) : line)

/** A top-level block: its `Version`, and the numbers of its first and last line. */
export type Block = { version: string; first: number; last: number }

/**
 * The top-level blocks of that name. A block starts at the left edge; its
 * entries have a tab in front. An empty one (`<Name Version="2"/>`) has no
 * line inside.
 */
export function findBlocks(lines: readonly string[], name: string): Block[] {
  const blocks: Block[] = []
  const opening = new RegExp(`^<${name} Version="(\\d+)"(/?)>$`)
  for (let i = 0; i < lines.length; i++) {
    const found = opening.exec(bare(lines[i]))
    if (!found) continue
    const [, version, empty] = found
    let last = i
    if (!empty) {
      last = lines.findIndex((line, at) => at > i && bare(line) === `</${name}>`)
      // Not closed: not a block the app knows.
      if (last < 0) continue
    }
    blocks.push({ version, first: i, last })
  }
  return blocks
}

/** What is wrong with the blocks a write needs: block name → the only version the app knows. */
export function blockProblems(
  lines: readonly string[],
  versions: Readonly<Record<string, string>>,
): FileProblem[] {
  const problems: FileProblem[] = []
  for (const [block, version] of Object.entries(versions)) {
    const found = findBlocks(lines, block)
    if (found.length === 0) {
      problems.push({ block, text: `The file has no ${block} block.` })
    } else if (found.length > 1) {
      problems.push({ block, text: `The file has ${found.length} ${block} blocks.` })
    } else if (found[0].version !== version) {
      problems.push({
        block,
        text: `The ${block} block is of version ${found[0].version}. The app knows only version ${version}.`,
      })
    }
  }
  return problems
}

/**
 * The entries of a block that start with this text after their tab, by line
 * number. Give the text with the quote that ends its number, so that
 * `Index="12"` never finds `Index="128"`.
 */
export function entryLines(lines: readonly string[], block: Block, start: string): number[] {
  const found: number[] = []
  for (let i = block.first + 1; i < block.last; i++) {
    if (lines[i].startsWith(`\t<${start}`) && bare(lines[i]).endsWith('/>')) found.push(i)
  }
  return found
}

const attributePattern = (name: string) => new RegExp(` ${name}="([^"]*)"`, 'g')

/** The value of an attribute of a line; none when the line has not exactly one. */
export function attribute(line: string, name: string): string | undefined {
  const found = [...line.matchAll(attributePattern(name))]
  return found.length === 1 ? found[0][1] : undefined
}

/** The line with another value for an attribute; none when the line has not exactly one. */
export function withAttribute(line: string, name: string, value: string): string | undefined {
  if (attribute(line, name) === undefined) return undefined
  return line.replace(attributePattern(name), ` ${name}="${value}"`)
}
