/**
 * How a saved item's page opens. It goes with the navigation and not in the
 * address, so a copied address or a reload opens the layout locked.
 */
export type OpenState = { unlocked?: boolean } | null

/** Opens the layout unlocked, such as a new one (decision 0012, point 7). */
export const UNLOCKED: OpenState = { unlocked: true }
