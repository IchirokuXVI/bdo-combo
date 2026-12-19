import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { Emblem } from './components/Emblem/Emblem.tsx'
import { Navbar, type NavbarPage } from './components/Navbar/Navbar.tsx'
import { PageHeader } from './components/PageHeader/PageHeader.tsx'
import { BrowseRoute } from './pages/Browse/BrowseRoute.tsx'
import { ComboRoute } from './pages/Combo/ComboRoute.tsx'

const base = import.meta.env.BASE_URL

// Hash addresses (decision 0029). Library shows no count until saving exists.
const pages = [
  { id: 'browse', label: 'Browse', path: '/' },
  { id: 'library', label: 'Library', path: '/library' },
  { id: 'builder', label: 'Combo builder', path: '/builder' },
] as const

const navbarPages: NavbarPage[] = pages.map((page) => ({
  id: page.id,
  label: page.label,
  href: `${base}#${page.path}`,
}))

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const current = pages.find((page) => page.path === pathname)?.id ?? 'browse'

  return (
    <>
      <Navbar
        pages={navbarPages}
        current={current}
        onNavigate={(id) => navigate(pages.find((page) => page.id === id)!.path)}
      />
      <Routes>
        <Route path="/" element={<BrowseRoute />} />
        <Route path="/combo/:folder/:id" element={<ComboRoute kind="combo" />} />
        <Route path="/layout/:id" element={<ComboRoute kind="layout" />} />
        {/* Only the header until their plans build them (mocks 4 and 5). */}
        <Route
          path="/library"
          element={
            <PageHeader
              title="Library"
              emblem={<Emblem symbol="library" />}
              details="The combos and layouts you saved. They are stored on this PC."
            />
          }
        />
        <Route
          path="/builder"
          element={<PageHeader title="Combo builder" emblem={<Emblem symbol="builder" />} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
