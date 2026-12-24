import { ArrowsInIcon, ArrowsOutIcon } from '@phosphor-icons/react'
import { Button } from '../Button/Button.tsx'

/** The two buttons that set what a layout view shows (decision 0046), for the bar under it. */
export function ViewButtons({
  onShowWholeScreen,
  onShowEverySlot,
}: {
  onShowWholeScreen: () => void
  onShowEverySlot: () => void
}) {
  return (
    <>
      <Button
        kind="other"
        aria-label="Show the whole screen"
        title="Show the whole screen"
        onClick={onShowWholeScreen}
      >
        <ArrowsOutIcon weight="bold" />
      </Button>
      <Button
        kind="other"
        aria-label="Show every slot"
        title="Show every slot"
        onClick={onShowEverySlot}
      >
        <ArrowsInIcon weight="bold" />
      </Button>
    </>
  )
}
