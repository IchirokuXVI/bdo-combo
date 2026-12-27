import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import novaFile from '../../../docs/research/nova-succession/game-skills.json'
import rangerFile from '../../../docs/research/ranger-awakening/game-skills.json'
import rangerSuccessionFile from '../../../docs/research/ranger-succession/game-skills.json'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import type { ClassSpec } from '../../data/classes.ts'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { MONSTER_ROWS, SITE_ROWS, skillSourceRows } from '../../data/otherSources.ts'
import { OVERRIDES } from '../../data/ourChanges.ts'
import { OtherSourcesPage } from './OtherSourcesPage.tsx'

const FILES: Readonly<Record<string, unknown>> = {
  'Hashashin, Succession': hashashinFile,
  'Nova, Succession': novaFile,
  'Ranger, Awakening': rangerFile,
  'Ranger, Succession': rangerSuccessionFile,
}
const fileOf = (of: ClassSpec) => FILES[`${of.class}, ${of.spec}`] as GameSkillsFile

const meta = preview.meta({
  component: OtherSourcesPage,
  parameters: { layout: 'fullscreen' },
  args: {
    skills: skillSourceRows(OVERRIDES.overrides, fileOf),
    monsters: MONSTER_ROWS,
    sites: SITE_ROWS,
    onRetry: fn(),
    backHref: '#skills',
    iconOf: () => undefined,
    hrefOf: (_, no) => `#skill-${no}`,
  },
})

/** Every value of today. */
export const Today = meta.story()

export const Loading = meta.story({ args: { skills: undefined } })

export const NotLoaded = meta.story({
  name: 'Not loaded',
  args: { skills: undefined, failed: true },
})

/** Mock 97. */
export const Phone = Today.extend({ globals: { viewport: { value: 'phone' } } })
