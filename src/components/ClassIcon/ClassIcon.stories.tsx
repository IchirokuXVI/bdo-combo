import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import { ClassIcon } from './ClassIcon.tsx'

const box = { width: 'var(--icon-option)', height: 'var(--icon-option)' }

const meta = preview.meta({
  component: ClassIcon,
  args: { class: 'Ninja' },
  decorators: [(Story) => <div style={box}><Story /></div>],
})

/** At the size of a row in a list of options, 28 px. */
export const Ninja = meta.story()

/** A name of two words: the file has no space. */
export const DarkKnight = meta.story({ name: 'Dark Knight', args: { class: 'Dark Knight' } })

/** Every class of the game has one. */
export const EveryClass = meta.story({
  name: 'Every class',
  decorators: [],
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
      {CLASSES.map((name) => (
        <div key={name} style={box} title={name}>
          <ClassIcon class={name} />
        </div>
      ))}
    </div>
  ),
})
