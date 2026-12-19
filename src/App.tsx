import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { Emblem } from './components/Emblem/Emblem.tsx'
import { Navbar, type NavbarPage } from './components/Navbar/Navbar.tsx'
import { PageHeader } from './components/PageHeader/PageHeader.tsx'
import { BrowseRoute } from './pages/Browse/BrowseRoute.tsx'
import { ComboRoute, SavedRoute } from './pages/Combo/ComboRoute.tsx'
import { LibraryRoute } from './pages/Library/LibraryRoute.tsx'
import { startFolder } from './data/gameFolder.ts'
import { savedItems } from './data/savedItems.ts'
import { useSaved } from './data/savedStore.ts'

const base = import.meta.env.BASE_URL

// Hash addresses (decision 0029).
const pages = [
  { id: 'browse', label: 'Browse', path: '/' },
  { id: 'library', label: 'Library', path: '/library' },
  { id: 'builder', label: 'Combo builder', path: '/builder' },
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
  useEffect(() => void startFolder(), [])
  const current = pathname.startsWith('/saved/')
    ? 'library'
    : (pages.find((page) => page.path === pathname)?.id ?? 'browse')

  return (
    <>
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
        {/* Only the header until its plan builds it (mock 5). */}
        <Route
          path="/builder"
          element={<PageHeader title="Combo builder" emblem={<Emblem symbol="builder" />} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
