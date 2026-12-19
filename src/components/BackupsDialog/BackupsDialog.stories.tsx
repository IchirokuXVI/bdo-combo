import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { BackupsDialog, type EarlierVersion } from './BackupsDialog.tsx'

const version = (at: string, kind: string, items: number): EarlierVersion => ({
  id: at,
  at,
  kind,
  items,
})
const versions = [
  version('19 December 2026, 14:32', 'Replaced versions', 1),
  version('19 December 2026, 10:15', 'Start of the day', 3),
  version('17 December 2026, 19:02', 'Start of the day', 3),
  version('16 December 2026, 22:40', 'Replaced versions', 0),
]

const meta = preview.meta({
  component: BackupsDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    versions,
    connect: <Button kind="other">Connect folder</Button>,
    onExport: fn(),
    onImport: fn(),
    onRestore: fn(),
    onClose: fn(),
  },
})

/** Mock 46. */
export const EarlierVersions = meta.story({
  name: 'Earlier versions',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Restore 17 December/ }))
    await expect(args.onRestore).toHaveBeenCalledWith(versions[2])
    await userEvent.click(canvas.getByRole('button', { name: 'Export everything' }))
    await expect(args.onExport).toHaveBeenCalledOnce()
    const file = new File(['{}'], 'bdo-combo-data 2026-12-10.json', { type: 'application/json' })
    await userEvent.upload(canvas.getByLabelText('File to import'), file)
    await expect(args.onImport).toHaveBeenCalledWith(file)
  },
})

export const NoneYet = meta.story({ name: 'None yet', args: { versions: [] } })

export const Reading = meta.story({ args: { versions: 'reading' } })

export const CouldNotBeRead = meta.story({
  name: 'Could not be read',
  args: { versions: 'failed' },
})

/** Mock 49. */
export const NoFolderFileRefused = meta.story({
  name: 'No folder, file refused',
  args: { versions: 'no folder', refused: 'other' },
})

export const FileFromANewerVersion = meta.story({
  name: 'File from a newer version',
  args: { refused: 'newer' },
})

export const BrowserCannotDoIt = meta.story({
  name: 'Browser cannot do it',
  args: { versions: 'no folder', connect: undefined },
})

/** Mock 51. */
export const Phone = meta.story({
  args: { versions: 'no folder' },
  globals: { viewport: { value: 'phone' } },
})
