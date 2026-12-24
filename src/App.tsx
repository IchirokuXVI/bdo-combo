import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { Navbar, type NavbarPage } from './components/Navbar/Navbar.tsx'
import { BrowseRoute } from './pages/Browse/BrowseRoute.tsx'
import { BuilderRoute } from './pages/Builder/BuilderRoute.tsx'
import { ComboRoute, SavedRoute } from './pages/Combo/ComboRoute.tsx'
import { LibraryRoute } from './pages/Library/LibraryRoute.tsx'
import { OurChangesRoute, SkillsRoute } from './pages/Skills/SkillsRoute.tsx'
import { ScreenshotContext } from './components/Screenshot/screenshotContext.ts'
import { startScreenshot, useScreenshot } from './data/screenshot.ts'
import { startFound } from './data/foundCharacters.ts'
import { startFolder } from './data/gameFolder.ts'
import { savedItems } from './data/savedItems.ts'
import { useSaved } from './data/savedStore.ts'

const base = import.meta.env.BASE_URL

// Hash addresses (decision 0029).
const pages = [
  { id: 'browse', label: 'Browse', path: '/' },
  { id: 'library', label: 'Library', path: '/library' },
  { id: 'builder', label: 'Combo builder', path: '/builder' },
  { id: 'skills', label: 'Skills', path: '/skills' },
] as const

/** The Library shows how many combos and layouts are saved, when there are any. */
function navbarPages(saved: number): NavbarPage[] {
  return pages.map((page) => ({
    id: page.id,
    label: page.id === 'library' && saved > 0 ? `${page.label} (${saved})` : page.label,
    href: `${base}#${page.path}`,
  }))
}

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { records } = useSaved()
  const { picture } = useScreenshot()
  useEffect(() => {
    void startFound()
    void startFolder()
    startScreenshot()
  }, [])
  // Links are plain ones, such as a card's. The router must follow them
  // itself: it can only ask before a page is left when it did.
  useEffect(() => {
    const inApp = `${base}#`
    function follow(event: MouseEvent) {
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      if (event.defaultPrevented || event.button !== 0 || modified) return
      const href = (event.target as Element).closest('a')?.getAttribute('href')
      if (!href?.startsWith(inApp)) return
      event.preventDefault()
      navigate(href.slice(inApp.length))
    }
    document.addEventListener('click', follow)
    return () => document.removeEventListener('click', follow)
  }, [navigate])
  const current = pathname.startsWith('/saved/')
    ? 'library'
    : pathname.startsWith('/skills/')
      ? 'skills'
      : (pages.find((page) => page.path === pathname)?.id ?? 'browse')

  return (
    <ScreenshotContext value={picture}>
      <Navbar
        pages={navbarPages(savedItems(records).length)}
        current={current}
        onNavigate={(id) => navigate(pages.find((page) => page.id === id)!.path)}
      />
      <Routes>
        <Route path="/" element={<BrowseRoute />} />
        <Route path="/combo/:folder/:id" element={<ComboRoute kind="combo" />} />
        <Route path="/layout/:id" element={<ComboRoute kind="layout" />} />
        <Route path="/library" element={<LibraryRoute />} />
        <Route path="/saved/:id" element={<SavedRoute />} />
        <Route path="/builder" element={<BuilderRoute />} />
        <Route path="/skills" element={<SkillsRoute />} />
        <Route path="/skills/changes" element={<OurChangesRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ScreenshotContext>
  )
}
