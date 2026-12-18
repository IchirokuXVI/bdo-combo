import preview from '../../../.storybook/preview'
import beheading from '../../../docs/research/ui-layout/icons/BH.webp'
import fatalBlow from '../../../docs/research/ui-layout/icons/FB.webp'
import malice from '../../../docs/research/ui-layout/icons/M.webp'
import { Emblem } from './Emblem.tsx'

const meta = preview.meta({ component: Emblem })

/** Community combo (C1): Beheading the Dead, Shuriken Malice, Fatal Blow. */
export const Combo = meta.story({
  args: { skills: [beheading, malice, fatalBlow] },
})

export const PageSymbol = meta.story({
  name: 'Page symbol',
  args: { symbol: 'browse' },
})

export const LayoutWithNoCombo = meta.story({
  name: 'Layout with no combo',
  args: { symbol: 'layout' },
})
