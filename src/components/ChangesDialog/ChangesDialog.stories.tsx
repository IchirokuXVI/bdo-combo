import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ChangesDialog, type BringBackRefusal } from './ChangesDialog.tsx'

const meta = preview.meta({
  component: ChangesDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    task: 'restore',
    details: '17 December 2026, 19:02. Start of the day.',
    changes: {
      added: ['Boss opener'],
      replaced: ['Cancel combo', 'Grind loop'],
      unchanged: ['Highest DPS map', 'Buff opener'],
      unreadable: 0,
    },
    folder: true,
    onAgree: fn(async (): Promise<BringBackRefusal | undefined> => undefined),
    onClose: fn(),
  },
})

/** Mock 47. */
export const Restore = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Restore' }))
    await expect(args.onAgree).toHaveBeenCalledWith({ download: false })
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

const imported = {
  task: 'import',
  details: 'bdo-combo-data 2026-12-10.json',
  folder: false,
} as const

/** Mock 48. Without the folder, the download starts ticked. */
export const ImportWithNoFolder = meta.story({
  name: 'Import with no folder',
  args: imported,
  play: async ({ args, canvas, userEvent }) => {
    const tick = canvas.getByRole('checkbox', { name: 'Download the 2 replaced versions first' })
    await expect(tick).toBeChecked()
    await userEvent.click(tick)
    await userEvent.click(canvas.getByRole('button', { name: 'Import' }))
    await expect(args.onAgree).toHaveBeenCalledWith({ download: false })
  },
})

export const NothingChanges = meta.story({
  name: 'Nothing changes',
  args: {
    changes: { added: [], replaced: [], unchanged: ['Cancel combo'], unreadable: 1 },
  },
})

/** What is replaced could not be kept: nothing is done and the dialog stays. */
export const NotKept = meta.story({
  name: 'Not kept',
  args: { onAgree: fn(async (): Promise<BringBackRefusal | undefined> => 'no copy') },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Restore' }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Nothing was changed')
    await expect(args.onClose).not.toHaveBeenCalled()
  },
})

export const Phone = meta.story({
  args: imported,
  globals: { viewport: { value: 'phone' } },
})
