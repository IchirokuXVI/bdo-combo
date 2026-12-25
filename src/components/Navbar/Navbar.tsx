import { CaretDownIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { APP_NAME } from '../../appName.ts'
import { CurrentMarker } from '../CurrentMarker/CurrentMarker.tsx'
import styles from './Navbar.module.scss'

export type NavbarLink = {
  id: string
  /** What the link says, such as "Saved (4)". */
  label: string
  href: string
}

/** The `id` and `href` of a section are those of its first page. */
export type NavbarSection = NavbarLink & {
  /** The section's pages. With fewer than two, the name is a single link. */
  pages?: readonly NavbarLink[]
}

export type NavbarProps = {
  /** The page the app's name opens. */
  home: { id: string; href: string }
  sections: readonly NavbarSection[]
  /** The id of the page being shown: one of a section's pages, or a section with none. */
  current: string
  /**
   * Called when the user chooses a page with a plain click. When given, the
   * browser does not follow the link, so a router can show the page. A click
   * with a modifier key still opens the link as usual.
   */
  onNavigate?: (id: string) => void
}

const onPhone = () => window.matchMedia('(max-width: 767px)').matches

const isModified = (event: MouseEvent) =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

/**
 * The bar at the top of every page: the app's name and the sections, the
 * current one marked. The app's name opens `home` and is never marked: the
 * section marks the page. The name of a section opens its first page. A section
 * with more pages has a menu of them, which opens under the pointer or the
 * keyboard focus; by touch and on a phone, a tap on the name opens the menu
 * instead of the page. It renders plain links and knows no router. Use `Tabs`
 * to switch between views inside one page, and `Menu` for the options of a
 * button.
 */
export function Navbar({ home, sections, current, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState<string>()
  const baseId = useId()
  const list = useRef<HTMLUListElement>(null)
  /** What the last press came from, until a key is pressed. */
  const press = useRef<string>(undefined)
  /** The focus is being put on a name by us, which must not open its menu. */
  const placingFocus = useRef(false)

  function close(id: string) {
    setOpen((now) => (now === id ? undefined : now))
  }

  /** Puts the focus on the name when it is in the menu, which is about to hide. */
  function leaveMenu(section: Element | null | undefined) {
    if (!section?.contains(document.activeElement)) return
    placingFocus.current = true
    section.querySelector('a')?.focus()
    placingFocus.current = false
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      press.current = event.pointerType
      if (!list.current?.contains(event.target as Node)) setOpen(undefined)
    }
    // On the document: a menu opened by the pointer closes too, with the focus elsewhere.
    function onKeyDown(event: KeyboardEvent) {
      press.current = undefined
      if (event.key !== 'Escape') return
      leaveMenu(document.activeElement?.closest('[data-section]'))
      setOpen(undefined)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [])

  function follow(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (isModified(event)) return
    leaveMenu(event.currentTarget.closest('[data-section]'))
    setOpen(undefined)
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(id)
  }

  function pressName(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const byTouch = press.current !== undefined && press.current !== 'mouse'
    if (isModified(event) || !(byTouch || onPhone())) return follow(event, id)
    event.preventDefault()
    setOpen(open === id ? undefined : id)
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.bar}>
        <a
          href={home.href}
          className={styles.appName}
          onClick={(event) => follow(event, home.id)}
        >
          {APP_NAME}
        </a>
        <nav aria-label="Main">
          <ul ref={list} className={styles.sections}>
            {sections.map(({ id, label, href, pages = [] }) => {
              const word = (
                <span className={styles.word}>
                  {label}
                  <CurrentMarker size="small" />
                </span>
              )
              if (pages.length < 2) {
                return (
                  <li key={id} className={styles.section}>
                    <a
                      href={href}
                      className={styles.name}
                      aria-current={id === current ? 'page' : undefined}
                      onClick={(event) => follow(event, id)}
                    >
                      {word}
                    </a>
                  </li>
                )
              }
              const menuId = `${baseId}-${id}`
              return (
                <li
                  key={id}
                  data-section
                  className={styles.section}
                  onPointerEnter={(event) => {
                    // On a phone the click opens it: opened here, the click would close it.
                    if (event.pointerType === 'mouse' && !onPhone()) setOpen(id)
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === 'mouse') close(id)
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) close(id)
                  }}
                >
                  <a
                    href={href}
                    className={styles.name}
                    aria-current={pages.some((page) => page.id === current) ? 'true' : undefined}
                    aria-expanded={open === id}
                    aria-controls={menuId}
                    onFocus={(event) => {
                      if (placingFocus.current || press.current !== undefined) return
                      if (event.currentTarget.matches(':focus-visible')) setOpen(id)
                    }}
                    onClick={(event) => pressName(event, id)}
                  >
                    {word}
                    <CaretDownIcon className={styles.arrow} weight="bold" aria-hidden />
                  </a>
                  <ul
                    id={menuId}
                    aria-label={label}
                    className={open === id ? `${styles.menu} ${styles.open}` : styles.menu}
                  >
                    {pages.map((page) => (
                      <li key={page.id}>
                        <a
                          href={page.href}
                          className={styles.page}
                          aria-current={page.id === current ? 'page' : undefined}
                          onClick={(event) => follow(event, page.id)}
                        >
                          {page.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
