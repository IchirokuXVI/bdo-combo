import { SlidersHorizontalIcon, UsersIcon } from '@phosphor-icons/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { ConnectedCharacters } from './components/CharactersDialog/ConnectedCharacters.tsx'
import { Navbar, type NavbarLink } from './components/Navbar/Navbar.tsx'
import { OpenDialogContext, type AppDialog } from './components/StatsDialog/openDialog.ts'
import { BrowseRoute } from './pages/Browse/BrowseRoute.tsx'
import { BuilderRoute } from './pages/Builder/BuilderRoute.tsx'
import { ComboRoute, SavedRoute } from './pages/Combo/ComboRoute.tsx'
import { SharedRoute } from './pages/Combo/SharedRoute.tsx'
import { LibraryRoute } from './pages/Library/LibraryRoute.tsx'
import { OtherSourcesRoute, SkillsRoute } from './pages/Skills/SkillsRoute.tsx'
import { ScreenshotContext } from './components/Screenshot/screenshotContext.ts'
import { startScreenshot, useScreenshot } from './data/screenshot.ts'
import { CLASSES } from './data/classes.ts'
import { startFound, useCharacters } from './data/foundCharacters.ts'
import {
  allowFolder,
  chooseFolder,
  gameCharacters,
  gameFace,
  retryFolder,
  startFolder,
  useFolder,
} from './data/gameFolder.ts'
import { nameCharacter, removeSavedCharacter } from './data/savedActions.ts'
import { savedItems } from './data/savedItems.ts'
import type { SavedRecord } from './data/savedRecords.ts'
import { useSaved } from './data/savedStore.ts'

const base = import.meta.env.BASE_URL

// Hash addresses (decision 0029).
const paths = {
  browse: '/',
  saved: '/library',
  combo: '/builder',
  skills: '/skills',
} as const

type PageId = keyof typeof paths

const link = (id: PageId, label: string) => ({ id, label, href: `${base}#${paths[id]}` })

/** The Library says how many combos and layouts are saved, when there are any. */
function navbarLinks(saved: number): NavbarLink[] {
  return [
    link('browse', 'Browse'),
    {
      ...link('saved', saved > 0 ? `Library (${saved})` : 'Library'),
      phoneLabel: 'Library',
    },
    { ...link('combo', 'Combo builder'), phoneLabel: 'Builder' },
    { ...link('skills', 'Skills'), inMore: true },
  ]
}

/**
 * The page the navbar marks. The page of a ready-made combo or layout is part
 * of Browse; that of a shared link is part of none.
 */
function currentPage(pathname: string): PageId | undefined {
  if (pathname.startsWith('/shared/')) return undefined
  if (pathname.startsWith('/saved/')) return 'saved'
  if (pathname.startsWith('/builder/')) return 'combo'
  if (pathname.startsWith('/skills/')) return 'skills'
  const ids = Object.keys(paths) as PageId[]
  return ids.find((id) => paths[id] === pathname) ?? 'browse'
}

/** Characters, over any page, with the characters of the game's folder and the records. */
function Characters({
  records,
  onClose,
}: {
  records: readonly SavedRecord[]
  onClose: () => void
}) {
  const { kind } = useFolder()
  const items = savedItems(records)
  return (
    <ConnectedCharacters
      folder={kind}
      onChooseFolder={chooseFolder}
      onConnectAgain={() => void (kind === 'ask' ? allowFolder() : retryFolder())}
      readCharacters={gameCharacters}
      readFace={gameFace}
      characters={useCharacters(records)}
      itemsOf={(id) =>
        items.filter(({ data }) => data.characters.includes(id)).map(({ data }) => data.name)
      }
      classes={CLASSES}
      onSave={({ account, number }, values) => nameCharacter({ account, number, ...values })}
      onRemove={({ id }) => removeSavedCharacter(id)}
      onClose={onClose}
    />
  )
}

export default function App() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const { records } = useSaved()
  // The dialog of the navbar that is open. Another page, such as with Back, closes it.
  const at = pathname + search
  const [dialog, setDialog] = useState<{ which: AppDialog; at: string }>()
  if (dialog && dialog.at !== at) setDialog(undefined)
  const show = useCallback((which: AppDialog) => setDialog({ which, at }), [at])
  const close = useCallback(() => setDialog(undefined), [])
  const open = dialog?.which
  const openDialog = useMemo(() => ({ open, show, close }), [open, show, close])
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
      <OpenDialogContext value={openDialog}>
        <Navbar
          home={link('saved', 'Library')}
          links={navbarLinks(savedItems(records).length)}
          buttons={[
            {
              id: 'characters',
              label: 'Characters',
              icon: <UsersIcon size={16} weight="bold" aria-hidden />,
              onPress: () => show('characters'),
            },
            {
              id: 'stats',
              label: 'Stats',
              icon: <SlidersHorizontalIcon size={16} weight="bold" aria-hidden />,
              onPress: () => show('stats'),
            },
          ]}
          current={currentPage(pathname)}
          onNavigate={(id) => navigate(paths[id as PageId])}
        />
        <Routes>
          <Route path="/" element={<BrowseRoute />} />
          <Route path="/combo/:folder/:id" element={<ComboRoute kind="combo" />} />
          <Route path="/layout/:id" element={<ComboRoute kind="layout" />} />
          <Route path="/library" element={<LibraryRoute />} />
          <Route path="/saved/:id" element={<SavedRoute />} />
          <Route path="/shared/*" element={<SharedRoute />} />
          {/* One route for both tabs: the builder keeps its combo and Undo between them. */}
          <Route path="/builder" element={<BuilderRoute />}>
            <Route path="generator" element={null} />
          </Route>
          {/* Its Parameters tab until 2026-12-31: now the Stats dialog. */}
          <Route path="/builder/parameters" element={<Navigate to="/builder" replace />} />
          <Route path="/skills" element={<SkillsRoute />} />
          <Route path="/skills/other-sources" element={<OtherSourcesRoute />} />
          {/* The address until 2026-12-27. */}
          <Route path="/skills/changes" element={<Navigate to="/skills/other-sources" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        {open === 'characters' && <Characters records={records} onClose={close} />}
      </OpenDialogContext>
    </ScreenshotContext>
  )
}
