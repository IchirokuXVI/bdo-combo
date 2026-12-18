import styles from './CurrentMarker.module.scss'

/**
 * The diamond on the line under the current page or tab. Used only by
 * `Navbar` and `Tabs`: nothing else gets an amber diamond.
 *
 * Place it inside a positioned item. The item sets `--marker-color`
 * (the accent when current, quiet text under the pointer) and
 * `--marker-visibility: visible`. Use the item's own styles for anything
 * else that marks a choice.
 */
export function CurrentMarker() {
  return <span aria-hidden="true" className={styles.marker} />
}
