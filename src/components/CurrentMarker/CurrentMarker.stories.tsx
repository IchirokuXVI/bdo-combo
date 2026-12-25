import type { CSSProperties } from 'react'
import preview from '../../../.storybook/preview'
import { CurrentMarker } from './CurrentMarker.tsx'

const meta = preview.meta({
  component: CurrentMarker,
  decorators: [
    (Story, { parameters }) => (
      <span
        style={
          {
            position: 'relative',
            display: 'inline-block',
            padding: 'var(--space-16) var(--space-24)',
            borderBottom: 'var(--line-1) solid var(--color-border)',
            '--marker-color': parameters.markerColor,
            '--marker-visibility': 'visible',
          } as CSSProperties
        }
      >
        Library
        <Story />
      </span>
    ),
  ],
})

export const Current = meta.story({
  parameters: { markerColor: 'var(--color-accent)' },
})

/** Under a section of the navbar. */
export const Small = meta.story({
  args: { size: 'small' },
  parameters: { markerColor: 'var(--color-accent)' },
})

export const PointerOnIt = meta.story({
  name: 'Pointer on it',
  parameters: { markerColor: 'var(--color-quiet-text)' },
})
