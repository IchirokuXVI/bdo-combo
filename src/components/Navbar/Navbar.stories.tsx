import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Navbar } from './Navbar.tsx'

const meta = preview.meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  // Room for an open menu.
  decorators: [(Story) => <div style={{ minHeight: '200px' }}><Story /></div>],
  args: {
    home: { id: 'browse', href: '#/' },
    sections: [
      {
        id: 'browse',
        label: 'Library',
        href: '#/',
        pages: [
          { id: 'browse', label: 'Browse', href: '#/' },
          { id: 'saved', label: 'Saved (4)', href: '#/library' },
        ],
      },
      {
        id: 'combo',
        label: 'Combo builder',
        href: '#/builder',
        pages: [
          { id: 'combo', label: 'Combo', href: '#/builder' },
          { id: 'parameters', label: 'Parameters', href: '#/builder/parameters' },
        ],
      },
      { id: 'skills', label: 'Skills', href: '#/skills' },
    ],
    current: 'browse',
    onNavigate: fn(),
  },
})

export const OnBrowse = meta.story({ name: 'On Browse' })

export const OnParameters = meta.story({
  name: 'On Parameters',
  args: { current: 'parameters' },
})

/** A section with no pages of its own: no arrow and no menu. */
export const OnSkills = meta.story({ name: 'On Skills', args: { current: 'skills' } })

export const NameOpensBrowse = meta.story({
  name: "The app's name opens Browse",
  args: { current: 'skills' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'BDO Combo' }))
    await expect(args.onNavigate).toHaveBeenCalledWith('browse')
  },
})

export const MenuWithTheMouse = meta.story({
  name: 'Menu with the mouse',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('link', { name: 'Library' }))
    await userEvent.click(canvas.getByRole('link', { name: 'Saved (4)' }))
    await expect(args.onNavigate).toHaveBeenCalledWith('saved')
    await expect(canvas.getByText('Saved (4)')).not.toBeVisible()
  },
})

export const MenuWithTheKeyboard = meta.story({
  name: 'Menu with the keyboard',
  play: async ({ canvas, userEvent }) => {
    // The app's name, Library, then the menu it opens.
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Browse' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByText('Browse')).not.toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Library' })).toHaveFocus()
  },
})

/** A tap on a name opens its menu and stays on the page. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole('link', { name: 'Combo builder' })
    await userEvent.pointer({ keys: '[TouchA]', target: name })
    await expect(canvas.getByRole('link', { name: 'Parameters' })).toBeVisible()
    await expect(args.onNavigate).not.toHaveBeenCalled()
    await userEvent.pointer({ keys: '[TouchA]', target: name })
    await expect(canvas.getByText('Parameters')).not.toBeVisible()
  },
})
