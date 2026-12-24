// What Browse lists and what each card needs, worked out once here so no
// component reads the data files (ui-workflow: pages take their data from
// outside).
import type {
  MiniatureLayout,
  MiniatureSlot,
} from '../components/LayoutMiniature/LayoutMiniature.tsx'
import type { CardNumber } from '../components/Card/Card.tsx'
import type { BrowseItem } from '../pages/Browse/BrowsePage.tsx'
import { methodData, scoreCombo } from './dpsMethod.ts'
import { skillIcon } from './icons.ts'
import { loadedSkillInfo } from './skillInfo.ts'
import { slotName } from './layoutEditing.ts'
import { cardLink, isSavedId, ownLinks } from './links.ts'
import { isInView, miniatureView } from './miniatureView.ts'
import {
  COMBO_SOURCES,
  isResearched,
  LAYOUTS,
  SAVED_FOLDER,
  sourceFor,
  type ComboSource,
  type Layout,
  type LayoutSlot,
  type LayoutsFile,
} from './researchData.ts'

/**
 * The slots of a layout that hold a skill, as the miniature draws them. One
 * with no skill is hidden in game, so a card leaves it out.
 */
function usedSlots(layout: Layout): MiniatureSlot[] {
  // A skill number has its icon in its class's tooltip data, once fetched.
  const known = loadedSkillInfo(layout.class)
  return (['cd', 'qs'] as const).flatMap((kind) =>
    layout[kind].flatMap(({ slot, skill, dx, dy }) =>
      skill === null
        ? []
        : [{ name: slotName(kind, slot), skill, icon: skillIcon(skill) ?? known?.[skill]?.iconUrl, dx, dy }],
    ),
  )
}

/**
 * What a card's miniature shows of a layout: its view (app-screens.md, "The
 * layout miniature on a card") and the slots whole inside it.
 */
export function miniature(layout: Layout): MiniatureLayout {
  const slots = usedSlots(layout)
  const view = miniatureView(slots)
  return { view, slots: slots.filter((slot) => isInView(slot, view)) }
}

/**
 * The address of an item's page: `#/combo/ninja-succession/C1`,
 * `#/layout/ninja-succession:c1`, or `#/saved/<record id>` for a saved one.
 */
export function itemHref(kind: 'combo' | 'layout', id: string): string {
  return `${import.meta.env.BASE_URL}#${itemPath(kind, id)}`
}

/** The same address inside the app, `/combo/ninja-succession/C1`. */
export function itemPath(kind: 'combo' | 'layout', id: string): string {
  return isSavedId(id)
    ? `/${SAVED_FOLDER}/${id.slice(SAVED_FOLDER.length + 1)}`
    : `/${kind}/${id}`
}

/** Steps of a sequence. A wait (`~X`) belongs to its skill, X: not a step. */
export function skillCount(seq: string): number {
  return seq.split(/\s+/).filter((step) => step !== '' && step !== '~').length
}

/**
 * A combo card's numbers (dps-method.md, "What is shown when data is
 * missing"; mock 1): DPS then duration, duration alone, or the number of
 * skills when it has neither.
 */
export function comboNumbers(figures: {
  dps?: number
  duration?: number
  skills: number
}): CardNumber[] {
  const numbers: CardNumber[] = []
  if (figures.dps !== undefined) {
    numbers.push({ value: Math.round(figures.dps).toLocaleString('en-US'), label: 'DPS (%/s)' })
  }
  if (figures.duration !== undefined) {
    numbers.push({ value: `${figures.duration.toFixed(2)} s`, label: 'Duration' })
  }
  if (numbers.length === 0) numbers.push({ value: String(figures.skills), label: 'Skills' })
  return numbers
}

/**
 * The classes with no combos.json among the ready-made layouts: the classes
 * whose tooltip data a page that shows them needs (`useSkillInfo`).
 */
export const NUMBER_CLASSES: readonly string[] = [
  ...new Set(
    LAYOUTS.layouts
      .filter((one) => !isResearched(sourceFor(one.class, one.spec)))
      .map((one) => one.class),
  ),
]

/**
 * Every item Browse lists: combos and loops not set aside (`adopted` is not
 * `false`), then every layout. A combo's card shows the layout of its marked
 * link, else of its first one (saved-data.md, "Which link comes first").
 */
export function browseItems(
  sources: readonly ComboSource[] = COMBO_SOURCES,
  layoutsFile: LayoutsFile = LAYOUTS,
): BrowseItem[] {
  const { layouts, links } = layoutsFile
  const layoutById = new Map(layouts.map((layout) => [layout.id, layout]))

  const combos = sources.flatMap((source) => {
    const data = source.skillData && methodData(source.skillData, source.file.skills, source.folder)
    return source.file.combos
      .filter(
        (entry) =>
          (entry.kind === 'combo' || entry.kind === 'loop') &&
          entry.adopted !== false,
      )
      .map((entry): BrowseItem => {
        const linkId = `${source.folder}/${entry.id}`
        const own = ownLinks(links, 'combo', linkId)
        const shown = layoutById.get(cardLink(own)?.layout ?? '')
        const score = data ? scoreCombo(entry, data) : undefined
        return {
          key: `combo:${linkId}`,
          id: linkId,
          kind: entry.kind === 'loop' ? 'loop' : 'combo',
          name: entry.name,
          class: source.class,
          spec: source.spec,
          href: itemHref('combo', linkId),
          links: own.length,
          layoutName: shown?.name,
          miniature: shown ? miniature(shown) : null,
          dps: score?.dps,
          duration: score?.duration,
          numbers: comboNumbers({
            dps: score?.dps,
            duration: score?.duration,
            skills: skillCount(entry.seq),
          }),
        }
      })
  })

  const used = (slots: readonly LayoutSlot[]) => slots.filter(({ skill }) => skill !== null).length
  const layoutItems = layouts.map(
    (layout): BrowseItem => ({
      key: `layout:${layout.id}`,
      id: layout.id,
      kind: 'layout',
      name: layout.name,
      class: layout.class,
      spec: layout.spec,
      href: itemHref('layout', layout.id),
      links: ownLinks(links, 'layout', layout.id).length,
      layoutName: layout.name,
      miniature: miniature(layout),
      numbers: [
        { value: String(used(layout.cd)), label: 'Cooldown slots' },
        { value: String(used(layout.qs)), label: 'Quick slots' },
      ],
    }),
  )

  return [...combos, ...layoutItems]
}
