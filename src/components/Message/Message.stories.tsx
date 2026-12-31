import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { Message } from './Message.tsx'

const meta = preview.meta({ component: Message })

export const Information = meta.story({
  args: {
    kind: 'information',
    title: '1 saved item could not be read.',
    children: 'It is kept as it is.',
  },
})

export const Problem = meta.story({
  args: {
    kind: 'problem',
    title: 'Not saved',
    children: 'The browser has no room left for this site. Remove a saved item, then try again.',
  },
})

export const WithAButton = meta.story({
  name: 'With a button',
  args: {
    ...Information.input.args,
    action: (
      <Button kind="other" onClick={fn()}>
        Reload the page
      </Button>
    ),
  },
})

/** Something to know that changed nothing, such as the stats a combo was made with. */
export const Quiet = meta.story({ args: { ...WithAButton.input.args, outline: 'quiet' } })

/** A view of the page that is on now. */
export const Marked = meta.story({ args: { ...WithAButton.input.args, outline: 'marked' } })
