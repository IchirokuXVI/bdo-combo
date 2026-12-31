import { createContext } from 'react'

/** The dialogs of the navbar, which open over any page. */
export type AppDialog = 'stats' | 'characters'

export type OpenDialog = {
  /** The one open now. */
  open?: AppDialog
  show: (dialog: AppDialog) => void
  close: () => void
}

/**
 * `App` keeps which dialog of the navbar is open, and the page draws Stats,
 * because the class and the combo it shows are the page's.
 */
export const OpenDialogContext = createContext<OpenDialog>({ show: () => {}, close: () => {} })
