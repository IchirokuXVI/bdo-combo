import styles from './CurrentMarker.module.scss'

export type CurrentMarkerProps = {
  /** `small`: under a section of the navbar. The other one is for tabs. */
  size?: 'small' | 'normal'
}

/**
 * The diamond on the line under the current section or tab. Used only by
 * `Navbar` and `Tabs`: nothing else gets an amber diamond.
 *
 * Place it inside a positioned item. The item sets `--marker-color`
 * (the accent when current, quiet text under the pointer) and
 * `--marker-visibility: visible`. Use the item's own styles for anything
 * else that marks a choice.
 */
export function CurrentMarker({ size = 'normal' }: CurrentMarkerProps) {
  return (
    <span
      aria-hidden="true"
      className={size === 'small' ? `${styles.marker} ${styles.small}` : styles.marker}
    />
  )
}
