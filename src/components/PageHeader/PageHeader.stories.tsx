import preview from '../../../.storybook/preview'
import beheading from '../../../docs/research/ui-layout/icons/BH.webp'
import fatalBlow from '../../../docs/research/ui-layout/icons/FB.webp'
import malice from '../../../docs/research/ui-layout/icons/M.webp'
import { Button } from '../Button/Button.tsx'
import { Emblem } from '../Emblem/Emblem.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { PageHeader } from './PageHeader.tsx'

const meta = preview.meta({
  component: PageHeader,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Combos and layouts',
    emblem: <Emblem symbol="browse" />,
  },
})

const comboActions = (
  <>
    <Button kind="unavailable">Share (later)</Button>
    <Button kind="other">Open in combo builder</Button>
    <Button kind="main">Save</Button>
  </>
)

const builderActions = (
  <>
    <Button kind="other">Undo</Button>
    <Button kind="other">Reset combo</Button>
    <Button kind="main">Save combo</Button>
  </>
)

const builderClass = (
  <SelectField
    label="Class"
    beside
    fill
    options={[{ value: 'Ninja|Succession', label: 'Ninja, Succession' }]}
    value="Ninja|Succession"
    onChange={() => {}}
  />
)

export const TitleOnly = meta.story({ name: 'Title only' })

export const WithActions = meta.story({
  name: 'With actions',
  args: {
    title: 'Community combo',
    emblem: <Emblem skills={[beheading, malice, fatalBlow]} />,
    actions: comboActions,
  },
})

export const WithBackAndDetails = meta.story({
  name: 'With back link and details',
  args: {
    title: 'Community combo',
    emblem: <Emblem skills={[beheading, malice, fatalBlow]} />,
    actions: comboActions,
    back: <Button kind="minor">Back to Browse</Button>,
    details: 'Ninja, Succession. Combo',
  },
})

export const LongestTitle = meta.story({
  name: 'Longest title',
  args: {
    title: 'Blade Spin, Fox Claw into Black Moonlight',
    emblem: <Emblem skills={[beheading, malice, fatalBlow]} />,
    actions: comboActions,
    back: <Button kind="minor">Back to Browse</Button>,
    details: 'Ninja, Succession. Combo',
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: {
    title: 'Blade Spin, Fox Claw into Black Moonlight',
    emblem: <Emblem skills={[beheading, malice, fatalBlow]} />,
    back: <Button kind="minor">Back to Browse</Button>,
    details: 'Ninja, Succession. Combo',
  },
})

/** Mocks 60 to 67: the combo builder's Class under the title line. */
export const WithFields = meta.story({
  name: 'With fields',
  args: {
    title: 'Combo builder',
    emblem: <Emblem symbol="builder" />,
    actions: builderActions,
    fields: builderClass,
  },
})

/** Mock 68: on a phone the Class field and the buttons share one panel. */
export const PhoneWithFields = meta.story({
  name: 'Phone, with fields',
  globals: { viewport: { value: 'phone' } },
  args: WithFields.input.args,
})
