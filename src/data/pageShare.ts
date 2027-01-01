// What Share copies from a page (decision 0093, points 2 to 6): what its link
// opens and what its image shows. No component.
import type { ComboPageData } from '../pages/Combo/ComboPage.tsx'
import { comboScore } from './browse.ts'
import { findCombo } from './comboPage.ts'
import { specFolder } from './gameSkills.ts'
import { CLIENT } from './client.ts'
import { isSavedId } from './links.ts'
import { hasSetStats, type Parameters } from './parameters.ts'
import { LAYOUTS } from './researchData.ts'
import { everyFile, linkEnd } from './savedItems.ts'
import { isLive, savedEntry, type SavedRecord } from './savedRecords.ts'
import { toSavedStats } from './savedStats.ts'
import type { ShareImage } from './shareImage.ts'
import type { LinkTarget } from './shareLink.ts'

/** What the page shows. */
export type SharedPage = Pick<ComboPageData, 'title' | 'class' | 'spec' | 'combo' | 'layout'> & {
  /** What the page is of. */
  kind: 'combo' | 'layout'
}

const NO_SPACING = { rows: 0, columns: 0 }

const comboOf = (id: string, records: readonly SavedRecord[]) => {
  const [folder, comboId] = id.split('/')
  return findCombo(folder, comboId, everyFile(records).sources)
}

/** The game client an item is for: a ready-made one is for that of the app's data. None: a saved one that does not say. */
function clientOf(id: string, records: readonly SavedRecord[]): number | undefined {
  const end = linkEnd(id)
  if ('shipped' in end) return CLIENT
  return records.filter((one) => isLive(one, 'combo', 'layout')).find((one) => one.id === end.saved)?.data.client
}

/** Whether "Share with my stats" is there, and whether there are any: on a combo's page only. */
export function shareStats(page: SharedPage, parameters: Parameters): 'set' | 'unset' | undefined {
  if (page.kind !== 'combo') return undefined
  return hasSetStats(parameters, specFolder(page)) ? 'set' : 'unset'
}

/** The id of what a ready-made item's page starts with: it is not in the link. */
function startsWith(kind: 'combo' | 'layout', id: string): string | undefined {
  const other = kind === 'combo' ? 'layout' : 'combo'
  const own = LAYOUTS.links.filter((link) => link[kind] === id)
  return (own.find((link) => kind === 'combo' && link.card) ?? own[0])?.[other]
}

/**
 * What the link opens. Ready-made items without stats: their own address.
 * Anything else is written in the link, from `records`, which have the
 * changes that are not saved yet.
 */
export function shareTarget(
  page: SharedPage,
  records: readonly SavedRecord[],
  stats?: Parameters,
): LinkTarget {
  const { kind, combo, layout, class: className, spec } = page
  const ids = [combo?.id, layout?.id].filter((id) => id !== undefined)
  if (!stats && !ids.some(isSavedId)) {
    const [id, shown] = kind === 'combo' ? [combo!.id, layout?.id] : [layout!.id, combo?.id]
    return { kind, id, ...(shown && shown !== startsWith(kind, id) && { shown }) }
  }
  const { layoutsFile } = everyFile(records)
  const of = { class: className, spec }
  const entry = combo && comboOf(combo.id, records)?.entry
  const places = layout && layoutsFile.layouts.find(({ id }) => id === layout.id)
  const link = layoutsFile.links.find(
    (one) => one.combo === combo?.id && one.layout === layout?.id,
  )
  return {
    shared: {
      ...(entry && {
        combo: {
          ...of,
          name: combo!.name,
          client: clientOf(combo!.id, records),
          built: entry.built,
          entry: savedEntry(entry),
        },
      }),
      ...(places && {
        layout: {
          ...of,
          name: places.name,
          client: clientOf(layout!.id, records),
          entry: places,
        },
      }),
      ...(link && { link }),
      ...(stats && { stats: toSavedStats(stats, of) }),
    },
  }
}

/**
 * What the image shows: the figures on the page, or those with the user's
 * stats when the link has them, so that both agree.
 */
export function pageShareImage(
  page: SharedPage,
  records: readonly SavedRecord[],
  screenshot: ShareImage['screenshot'],
  stats?: Parameters,
): ShareImage {
  const { combo, layout } = page
  const found = combo && stats && comboOf(combo.id, records)
  const figures = found ? comboScore(found.source, found.entry, stats)?.result : combo?.figures
  return {
    name: page.title,
    details: `${page.class}, ${page.spec}`,
    ...(figures?.dps !== undefined && {
      figures: { dps: figures.dps, duration: figures.duration },
    }),
    skills: (combo?.steps ?? []).map(({ skill, icon }) => ({ code: skill, icon })),
    ...(layout && {
      layout: { slots: layout.slots, spacing: layout.spacing ?? NO_SPACING },
      screenshot: screenshot && {
        url: screenshot.url,
        width: screenshot.width,
        height: screenshot.height,
      },
    }),
  }
}
