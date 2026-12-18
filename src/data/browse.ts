// What Browse lists and what each card needs, worked out once here so no
// component reads the data files (ui-workflow: pages take their data from
// outside).
import type {
  MiniatureLayout,
  MiniatureSlot,
} from '../components/LayoutMiniature/LayoutMiniature.tsx'
import type { BrowseItem } from '../pages/Browse/BrowsePage.tsx'
import { skillIcon } from './icons.ts'
import { isInView, miniatureView } from './miniatureView.ts'
import {
  COMBO_SOURCES,
  LAYOUTS,
  type ComboSource,
  type Layout,
  type LayoutsFile,
} from './researchData.ts'

/** Every slot of a layout, as the miniature draws them. */
function allSlots(layout: Layout): MiniatureSlot[] {
  return [
    ...layout.cd.map((slot) => ({
      // Cooldown slots are C1 to C20: SlotNo 0 is C1.
      name: `C${slot.slot + 1}`,
      skill: slot.skill,
      icon: skillIcon(slot.skill),
      dx: slot.dx,
      dy: slot.dy,
    })),
    ...layout.qs.map((slot) => ({
      // Quickslots are Q1 to Q20: quickslot 1 is Q1.
      name: `Q${slot.slot}`,
      skill: slot.skill,
      icon: skillIcon(slot.skill),
      dx: slot.dx,
      dy: slot.dy,
    })),
  ]
}

/**
 * What a card's miniature shows of a layout: its view (app-screens.md, "The
 * layout miniature on a card") and the slots whole inside it.
 */
export function miniature(layout: Layout): MiniatureLayout {
  const slots = allSlots(layout)
  const view = miniatureView(slots)
  return { view, slots: slots.filter((slot) => isInView(slot, view)) }
}

/** Steps of a sequence. A wait (`~X`) belongs to its skill, X: not a step. */
export function skillCount(seq: string): number {
  return seq.split(/\s+/).filter((step) => step !== '' && step !== '~').length
}

/**
 * Every item Browse lists: combos and loops not set aside (`adopted` is not
 * `false`), then every layout. A combo's card shows the layout of its first
 * link (research-data-files.md, `links`).
 */
export function browseItems(
  sources: readonly ComboSource[] = COMBO_SOURCES,
  layoutsFile: LayoutsFile = LAYOUTS,
): BrowseItem[] {
  const { layouts, links } = layoutsFile
  const layoutById = new Map(layouts.map((layout) => [layout.id, layout]))

  const combos = sources.flatMap((source) =>
    source.file.combos
      .filter(
        (entry) =>
          (entry.kind === 'combo' || entry.kind === 'loop') &&
          entry.adopted !== false,
      )
      .map((entry): BrowseItem => {
        const linkId = `${source.folder}/${entry.id}`
        const own = links.filter((link) => link.combo === linkId)
        const shown = own.length > 0 ? layoutById.get(own[0].layout) : undefined
        return {
          key: `combo:${linkId}`,
          kind: entry.kind === 'loop' ? 'loop' : 'combo',
          name: entry.name,
          class: source.class,
          spec: source.spec,
          links: own.length,
          layoutName: shown?.name,
          miniature: shown ? miniature(shown) : null,
          // No DPS or duration in the app yet: the number of skills instead
          // (decision 0027).
          numbers: [{ value: String(skillCount(entry.seq)), label: 'Skills' }],
        }
      }),
  )

  const layoutItems = layouts.map(
    (layout): BrowseItem => ({
      key: `layout:${layout.id}`,
      kind: 'layout',
      name: layout.name,
      class: layout.class,
      spec: layout.spec,
      links: links.filter((link) => link.layout === layout.id).length,
      layoutName: layout.name,
      miniature: miniature(layout),
      numbers: [
        { value: String(layout.cd.length), label: 'Cooldown slots' },
        { value: String(layout.qs.length), label: 'Quick slots' },
      ],
    }),
  )

  return [...combos, ...layoutItems]
}
