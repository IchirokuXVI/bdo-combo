import { useState } from 'react'
import styles from './DesignStandard.module.scss'

// What each value is for, from specs/design-standard.md. The values
// themselves are read from tokens.scss, so this page cannot drift from it.
const COLOURS = [
  ['page', 'Page', 'Background, fields, text on amber'],
  ['panel', 'Panel', 'Cards, dialogs, bars'],
  ['raised', 'Raised', 'Anything on top of a panel'],
  ['line', 'Line', 'Dividers, current item'],
  ['border', 'Border', 'Anything that can be pressed, chart bars'],
  ['quiet-text', 'Quiet text', 'Labels, help'],
  ['text', 'Text', 'Text, fill of a pressed button'],
  ['accent', 'Accent', 'The main action, on, the current skill'],
  ['faster', 'Faster', 'Only the time of a skill made faster by the one before'],
  ['in-use', 'In use', 'Only a key in use in the key picker'],
  ['black', 'Black', 'Bars beside a screenshot, the edge under the title line, shadows'],
] as const

const TEXT = [
  [56, 'title', 'Page title'],
  [40, 'title', 'Main number, page title on a phone'],
  [28, 'title', 'Dialog title, other numbers'],
  [22, 'title', 'Headings, card names, tabs'],
  [18, 'title', 'Small numbers'],
  [16, 'text', 'Text, fields, buttons'],
  [14, 'text', 'Labels, help, notes'],
] as const

const SPACING = [4, 8, 12, 16, 24, 32, 48] as const

// The styles are loaded before the first render, so the values can be read then.
function readTokens(names: readonly string[]) {
  const style = getComputedStyle(document.documentElement)
  return Object.fromEntries(names.map((name) => [name, style.getPropertyValue(name).trim()]))
}

const colourNames = COLOURS.map(([name]) => `--color-${name}`)

/**
 * The colours, text sizes and spacing of the design standard, drawn from
 * the shared values. Only Storybook shows it. To read a value in a
 * component, use its custom property, never a copy of it.
 */
export function DesignStandard() {
  const [colours] = useState(() => readTokens(colourNames))

  return (
    <main className={styles.page}>
      <section className={styles.section}>
        <h2 className={styles.heading}>Colours</h2>
        <ul className={styles.colours}>
          {COLOURS.map(([name, label, use]) => (
            <li key={name} className={styles.colour}>
              <span
                aria-hidden="true"
                className={styles.swatch}
                style={{ background: `var(--color-${name})` }}
              />
              <span>
                <span className={styles.name}>{label}</span>{' '}
                {colours[`--color-${name}`]?.toUpperCase()}
                <br />
                <span className={styles.quiet}>{use}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Text sizes</h2>
        {TEXT.map(([size, font, use]) => (
          <div key={size} className={styles.textRow}>
            <span
              className={font === 'title' ? styles.titleText : undefined}
              style={{ fontSize: `var(--text-${size})` }}
            >
              {use}
            </span>
            <span className={styles.size}>{size} px</span>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Spacing, in px</h2>
        <div className={styles.spacing}>
          {SPACING.map((space) => (
            <span key={space} className={styles.step}>
              <span
                aria-hidden="true"
                className={styles.block}
                style={{ width: `var(--space-${space})`, height: `var(--space-${space})` }}
              />
              {space}
            </span>
          ))}
        </div>
      </section>
    </main>
  )
}
