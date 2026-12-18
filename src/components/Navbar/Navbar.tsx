import type { MouseEvent } from 'react'
import { APP_NAME } from '../../appName.ts'
import { CurrentMarker } from '../CurrentMarker/CurrentMarker.tsx'
import styles from './Navbar.module.scss'

export type NavbarPage = {
  id: string
  /** What the link says, such as "Library (4)". */
  label: string
  href: string
}

export type NavbarProps = {
  pages: readonly NavbarPage[]
  /** The id of the page being shown. */
  current: string
  /**
   * Called when the user chooses a page with a plain click. When given, the
   * browser does not follow the link, so a router can show the page. A click
   * with a modifier key still opens the link as usual.
   */
  onNavigate?: (id: string) => void
}

/**
 * The bar at the top of every page: the app's name and the main pages, the
 * current one marked. On a phone the pages go to a second row. It renders
 * plain links and knows no router. Use `Tabs` to switch between views inside
 * one page.
 */
export function Navbar({ pages, current, onNavigate }: NavbarProps) {
  function follow(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (!onNavigate) return
    const modified =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    if (modified) return
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.bar}>
        <span className={styles.name}>
          <span aria-hidden="true" className={styles.nameDiamond} />
          {APP_NAME}
        </span>
        <nav aria-label="Main">
          <ul className={styles.pages}>
            {pages.map((page) => (
              <li key={page.id} className={styles.item}>
                <a
                  href={page.href}
                  className={styles.page}
                  aria-current={page.id === current ? 'page' : undefined}
                  onClick={(event) => follow(event, page.id)}
                >
                  {page.label}
                  <CurrentMarker />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div aria-hidden="true" className={styles.doubleLine} />
    </header>
  )
}
