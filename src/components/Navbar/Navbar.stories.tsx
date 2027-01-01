import { SlidersHorizontalIcon, UsersIcon } from '@phosphor-icons/react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Navbar } from './Navbar.tsx'

const openCharacters = fn()
const openStats = fn()

const meta = preview.meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  // Room for More.
  decorators: [(Story) => <div style={{ minHeight: '200px' }}><Story /></div>],
  args: {
    home: { id: 'saved', href: '#/library' },
    links: [
      { id: 'browse', label: 'Browse', href: '#/' },
      { id: 'saved', label: 'Library (4)', phoneLabel: 'Library', href: '#/library' },
      { id: 'combo', label: 'Combo builder', phoneLabel: 'Builder', href: '#/builder' },
      { id: 'skills', label: 'Skills', href: '#/skills', inMore: true },
    ],
    buttons: [
      {
        id: 'characters',
        label: 'Characters',
        icon: <UsersIcon weight="bold" aria-hidden />,
        onPress: openCharacters,
      },
      {
        id: 'stats',
        label: 'Stats',
        icon: <SlidersHorizontalIcon weight="bold" aria-hidden />,
        onPress: openStats,
      },
    ],
    current: 'browse',
    onNavigate: fn(),
  },
})

export const OnBrowse = meta.story({ name: 'On Browse' })

export const OnLibrary = meta.story({ name: 'On Library', args: { current: 'saved' } })

export const OnComboBuilder = meta.story({ name: 'On Combo builder', args: { current: 'combo' } })

export const OnSkills = meta.story({ name: 'On Skills', args: { current: 'skills' } })

export const NameOpensLibrary = meta.story({
  name: "The app's name opens the Library",
  args: { current: 'skills' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'BDO Combo' }))
    await expect(args.onNavigate).toHaveBeenCalledWith('saved')
  },
})

/** A link goes to its page; the buttons open a dialog and go nowhere. */
export const LinksAndButtons = meta.story({
  name: 'Links and buttons',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Characters' }))
    await expect(openCharacters).toHaveBeenCalledOnce()
    await userEvent.click(canvas.getByRole('button', { name: 'Stats' }))
    await expect(openStats).toHaveBeenCalledOnce()
    await expect(args.onNavigate).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('link', { name: 'Library (4)' }))
    await expect(args.onNavigate).toHaveBeenCalledWith('saved')
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { current: 'saved' },
})

/** More holds Skills, Characters and Stats, and has the mark on Skills. */
export const PhoneMore = meta.story({
  name: 'Phone, More',
  globals: { viewport: { value: 'phone' } },
  args: { current: 'skills' },
  play: async ({ args, canvas, userEvent }) => {
    const more = canvas.getByRole('button', { name: 'More' })
    await userEvent.click(more)
    await userEvent.click(canvas.getByRole('button', { name: 'Stats' }))
    await expect(openStats).toHaveBeenCalledOnce()
    await expect(canvas.queryByRole('button', { name: 'Stats' })).toBeNull()
    await expect(more).toHaveFocus()

    await userEvent.click(more)
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Skills' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('link', { name: 'Skills' })).toBeNull()
    await expect(more).toHaveFocus()

    await userEvent.click(more)
    await userEvent.click(canvas.getByRole('link', { name: 'Skills' }))
    await expect(args.onNavigate).toHaveBeenCalledWith('skills')
    await expect(canvas.queryByRole('link', { name: 'Skills' })).toBeNull()
  },
})

/** More is left open, to look at it. */
export const PhoneMoreOpen = meta.story({
  name: 'Phone, More open',
  globals: { viewport: { value: 'phone' } },
  args: { current: 'skills' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'More' }))
    await expect(canvas.getByRole('link', { name: 'Skills' })).toBeVisible()
  },
})
