import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { FolderBar } from './FolderBar.tsx'

// Every state of mock 42.
const meta = preview.meta({
  component: FolderBar,
  args: { state: { kind: 'off' }, onConnect: fn(), onExport: fn() },
})

export const NotConnected = meta.story({
  name: 'Not connected',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect folder' }))
    await expect(args.onConnect).toHaveBeenCalledOnce()
  },
})

export const Connected = meta.story({
  args: { state: { kind: 'connected', lastCopy: 'today at 14:32' } },
})

/** No mock: only for a moment, when the app opens. */
export const Checking = meta.story({ args: { state: { kind: 'checking' } } })

export const PermissionNeeded = meta.story({
  name: 'Permission needed',
  args: { state: { kind: 'ask', lastCopy: 'yesterday at 21:05' } },
})

export const CopyFailed = meta.story({
  name: 'Copy failed',
  args: { state: { kind: 'failed', lastCopy: 'today at 14:32' } },
})

/** No mock: the browser is full, not the disk. */
export const NoRoomInTheBrowser = meta.story({
  name: 'No room in the browser',
  args: { state: { kind: 'failed', browserRefused: true } },
})

/** Where the browser cannot open folders, the button exports instead. */
export const BrowserCannotDoIt = meta.story({
  name: 'Browser cannot do it',
  args: { state: { kind: 'none' } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Export everything' }))
    await expect(args.onExport).toHaveBeenCalledOnce()
    await expect(args.onConnect).not.toHaveBeenCalled()
  },
})
