import { Emblem } from './components/Emblem/Emblem.tsx'
import { Navbar, type NavbarPage } from './components/Navbar/Navbar.tsx'
import { PageHeader } from './components/PageHeader/PageHeader.tsx'

const base = import.meta.env.BASE_URL

// The pages come with the router, in the Browse plan. Until then a link
// shows where it will go and choosing it does nothing.
const pages: NavbarPage[] = [
  { id: 'browse', label: 'Browse', href: base },
  { id: 'library', label: 'Library', href: `${base}library` },
  { id: 'builder', label: 'Combo builder', href: `${base}builder` },
]

function stay() {}

export default function App() {
  return (
    <>
      <Navbar pages={pages} current="browse" onNavigate={stay} />
      <PageHeader
        title="Combos and layouts"
        emblem={<Emblem symbol="browse" />}
        details="Ready to use. Save the ones you want to keep."
      />
    </>
  )
}
