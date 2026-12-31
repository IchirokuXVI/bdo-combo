import { ListIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { APP_NAME } from '../../appName.ts'
import { CurrentMarker } from '../CurrentMarker/CurrentMarker.tsx'
import styles from './Navbar.module.scss'

export type NavbarLink = {
  id: string
  /** What the link says, such as "Library (4)". */
  label: string
  href: string
  /** What it says on a phone, where the row has less room, such as "Library". */
  phoneLabel?: string
  /** On a phone it is behind the More button. */
  inMore?: boolean
}

/** A button at the right end that opens a dialog over the page. On a phone it is behind More. */
export type NavbarButton = {
  id: string
  label: string
  /** An icon of 16 px. */
  icon: ReactNode
  onPress: () => void
}

export type NavbarProps = {
  /** The page the app's name opens. */
  home: { id: string; href: string }
  links: readonly NavbarLink[]
  buttons: readonly NavbarButton[]
  /** The id of the link of the page being shown. */
  current?: string
  /**
   * Called when the user chooses a page with a plain click. When given, the
   * browser does not follow the link, so a router can show the page. A click
   * with a modifier key still opens the link as usual.
   */
  onNavigate?: (id: string) => void
}

const isModified = (event: MouseEvent) =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

/** The word of a link, with the diamond and the glow while it is the current one. */
const Word = ({ children }: { children: ReactNode }) => (
  <span className={styles.word}>
    {children}
    <CurrentMarker size="small" />
  </span>
)

/**
 * The bar at the top of every page (mock 198): the app's name, the pages with
 * the current one marked, and at the right end the buttons that open a dialog
 * over the page. On a phone it is one row, and the pages with `inMore` and the
 * buttons are behind a More button, which has the mark when it holds the
 * current page. The app's name opens `home` and is never marked. It renders
 * plain links and knows no router. Use `Tabs` to switch between views inside
 * one page, and `Menu` for the options of a button.
 */
export function Navbar({ home, links, buttons, current, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const moreId = useId()
  const more = useRef<HTMLDivElement>(null)
  const moreButton = useRef<HTMLButtonElement>(null)
  const hidden = links.filter((link) => link.inMore)

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!more.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      moreButton.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function follow(event: MouseEvent, id: string) {
    if (isModified(event)) return
    setOpen(false)
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(id)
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
        <nav aria-label="Main" className={styles.main}>
          <ul className={styles.links}>
            {links.map(({ id, label, phoneLabel, href, inMore }) => (
              <li key={id} className={inMore ? styles.notPhone : undefined}>
                <a
                  href={href}
                  className={styles.name}
                  aria-current={id === current ? 'page' : undefined}
                  onClick={(event) => follow(event, id)}
                >
                  <Word>
                    {phoneLabel === undefined ? (
                      label
                    ) : (
                      <>
                        <span className={styles.notPhone}>{label}</span>
                        <span className={styles.phoneOnly}>{phoneLabel}</span>
                      </>
                    )}
                  </Word>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={`${styles.buttons} ${styles.notPhone}`}>
          {buttons.map(({ id, label, icon, onPress }) => (
            <button
              key={id}
              type="button"
              aria-haspopup="dialog"
              className={styles.name}
              onClick={onPress}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
        <div ref={more} className={styles.phoneOnly}>
          <button
            ref={moreButton}
            type="button"
            aria-label="More"
            aria-expanded={open}
            aria-controls={moreId}
            aria-current={hidden.some(({ id }) => id === current) ? 'true' : undefined}
            className={`${styles.name} ${styles.more}`}
            onClick={() => setOpen(!open)}
          >
            <Word>
              <ListIcon weight="bold" aria-hidden />
            </Word>
          </button>
          <ul id={moreId} aria-label="More" hidden={!open} className={styles.box}>
            {hidden.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  className={styles.choice}
                  aria-current={id === current ? 'page' : undefined}
                  onClick={(event) => follow(event, id)}
                >
                  <span className={styles.noIcon} />
                  {label}
                </a>
              </li>
            ))}
            {buttons.map(({ id, label, icon, onPress }) => (
              <li key={id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  className={styles.choice}
                  onClick={() => {
                    // The dialog gives the focus back to what had it when it opened.
                    moreButton.current?.focus()
                    setOpen(false)
                    onPress()
                  }}
                >
                  {icon}
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
