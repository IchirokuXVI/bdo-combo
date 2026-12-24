import preview from '../../../.storybook/preview'
import { ChangedMark } from './ChangedMark.tsx'

const meta = preview.meta({ component: ChangedMark })

export const Changed = meta.story({ args: { children: 'Changed, 11,800%, 7 s' } })

export const LeftOut = meta.story({ name: 'Left out', args: { children: 'Changed, left out' } })
