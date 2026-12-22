import preview from '../../../.storybook/preview'
import { NotSavedMessage } from './NotSavedMessage.tsx'

const meta = preview.meta({ component: NotSavedMessage })

export const NoRoomLeft = meta.story({ name: 'No room left', args: { reason: 'full' } })

export const StorageTurnedOff = meta.story({ name: 'Storage turned off', args: { reason: 'off' } })

export const ItemGone = meta.story({ name: 'Item gone', args: { reason: 'gone' } })

/** The combo builder's combo turned empty or grey before it was saved, such as in another tab. */
export const ComboNotValid = meta.story({ name: 'Combo that cannot be saved', args: { reason: 'broken' } })
