import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import novaFile from '../../../docs/research/nova-succession/game-skills.json'
import rangerFile from '../../../docs/research/ranger-awakening/game-skills.json'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { changeRows } from '../../data/changeRows.ts'
import type { ClassSpec } from '../../data/classes.ts'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { OVERRIDES, type Override } from '../../data/ourChanges.ts'
import { OurChangesPage } from './OurChangesPage.tsx'

const FILES: Readonly<Record<string, unknown>> = {
  Hashashin: hashashinFile,
  Nova: novaFile,
  Ranger: rangerFile,
}
const fileOf = (of: ClassSpec) => FILES[of.class] as GameSkillsFile

const meta = preview.meta({
  component: OurChangesPage,
  parameters: { layout: 'fullscreen' },
  args: {
    changes: changeRows(OVERRIDES.overrides, fileOf),
    onRetry: fn(),
    read: "Read from the game's files. Client 3554, NA/EU, 2026-12-24.",
    backHref: '#skills',
    iconOf: () => undefined,
    hrefOf: (_, no) => `#skill-${no}`,
  },
})

/** The changes of today: three skills left out. */
export const Today = meta.story()

/** Mock 93: with a changed value, the example of the mock. */
export const WithAChangedValue = meta.story({
  name: 'With a changed value',
  args: {
    changes: changeRows(
      [
        ...OVERRIDES.overrides,
        {
          spec: 'ranger-awakening',
          skill: 2866,
          kind: 'set',
          field: 'damage',
          was: [[2360, 2], [2360, 1]],
          value: [[2360, 2], [2360, 3]],
          why: 'The skill hits one enemy 5 times. The automatic reading found only 3.',
          source: 'user, 2026-12-24',
          client: 3554,
        } as Override,
      ],
      fileOf,
    ),
  },
})

export const Loading = meta.story({ args: { changes: undefined } })

export const NotLoaded = meta.story({
  name: 'Not loaded',
  args: { changes: undefined, failed: true },
})

/** Mock 97. */
export const Phone = WithAChangedValue.extend({ globals: { viewport: { value: 'phone' } } })
