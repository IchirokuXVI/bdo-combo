import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Navbar } from './Navbar.tsx'

const meta = preview.meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  args: {
    pages: [
      { id: 'browse', label: 'Browse', href: '/bdo-combo/' },
      { id: 'library', label: 'Library (4)', href: '/bdo-combo/library' },
      { id: 'builder', label: 'Combo builder', href: '/bdo-combo/builder' },
      { id: 'skills', label: 'Skills', href: '/bdo-combo/skills' },
    ],
    current: 'browse',
    onNavigate: fn(),
  },
})

export const CurrentPage = meta.story({
  name: 'Current page',
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('link', { name: 'Browse' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(
      canvas.getByRole('link', { name: 'Library (4)' }),
    ).not.toHaveAttribute('aria-current')

    await userEvent.click(canvas.getByRole('link', { name: 'Library (4)' }))
    await expect(args.onNavigate).toHaveBeenCalledWith('library')
  },
})

export const AnotherPageCurrent = meta.story({
  name: 'Another page current',
  args: { current: 'builder' },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})
