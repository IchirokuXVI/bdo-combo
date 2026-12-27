import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { Navbar, type NavbarSection } from './components/Navbar/Navbar.tsx'
import { BrowseRoute } from './pages/Browse/BrowseRoute.tsx'
import { BuilderRoute } from './pages/Builder/BuilderRoute.tsx'
import { ComboRoute, SavedRoute } from './pages/Combo/ComboRoute.tsx'
import { LibraryRoute } from './pages/Library/LibraryRoute.tsx'
import { OtherSourcesRoute, SkillsRoute } from './pages/Skills/SkillsRoute.tsx'
import { ScreenshotContext } from './components/Screenshot/screenshotContext.ts'
import { startScreenshot, useScreenshot } from './data/screenshot.ts'
import { startFound } from './data/foundCharacters.ts'
import { startFolder } from './data/gameFolder.ts'
import { savedItems } from './data/savedItems.ts'
import { useSaved } from './data/savedStore.ts'

const base = import.meta.env.BASE_URL

// Hash addresses (decision 0029).
const paths = {
  browse: '/',
  saved: '/library',
  combo: '/builder',
  parameters: '/builder/parameters',
  generator: '/builder/generator',
  skills: '/skills',
} as const

type PageId = keyof typeof paths

const link = (id: PageId, label: string) => ({ id, label, href: `${base}#${paths[id]}` })

/** Saved shows how many combos and layouts are saved, when there are any. */
function navbarSections(saved: number): NavbarSection[] {
  return [
    {
      ...link('browse', 'Library'),
      pages: [link('browse', 'Browse'), link('saved', saved > 0 ? `Saved (${saved})` : 'Saved')],
    },
    {
      ...link('combo', 'Combo builder'),
      pages: [
        link('combo', 'Combo'),
        link('parameters', 'Parameters'),
        link('generator', 'Generator'),
      ],
    },
    link('skills', 'Skills'),
  ]
}

/** The page the navbar marks. The page of a ready-made combo or layout is part of Browse. */
function currentPage(pathname: string): PageId {
  if (pathname.startsWith('/saved/')) return 'saved'
  if (pathname.startsWith('/skills/')) return 'skills'
  const ids = Object.keys(paths) as PageId[]
  return ids.find((id) => paths[id] === pathname) ?? 'browse'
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

  return (
    <ScreenshotContext value={picture}>
      <Navbar
        home={link('browse', 'Browse')}
        sections={navbarSections(savedItems(records).length)}
        current={currentPage(pathname)}
        onNavigate={(id) => navigate(paths[id as PageId])}
      />
      <Routes>
        <Route path="/" element={<BrowseRoute />} />
        <Route path="/combo/:folder/:id" element={<ComboRoute kind="combo" />} />
        <Route path="/layout/:id" element={<ComboRoute kind="layout" />} />
        <Route path="/library" element={<LibraryRoute />} />
        <Route path="/saved/:id" element={<SavedRoute />} />
        {/* One route for the three tabs: the builder keeps its combo and Undo between them. */}
        <Route path="/builder" element={<BuilderRoute />}>
          <Route path="parameters" element={null} />
          <Route path="generator" element={null} />
        </Route>
        <Route path="/skills" element={<SkillsRoute />} />
        <Route path="/skills/other-sources" element={<OtherSourcesRoute />} />
        {/* The address until 2026-12-27. */}
        <Route path="/skills/changes" element={<Navigate to="/skills/other-sources" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ScreenshotContext>
  )
}
