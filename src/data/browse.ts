// What Browse lists and what each card needs, worked out once here so no
// component reads the data files (ui-workflow: pages take their data from
// outside).
import type {
  MiniatureLayout,
  MiniatureSlot,
} from '../components/LayoutMiniature/LayoutMiniature.tsx'
import type { CardNumber } from '../components/Card/Card.tsx'
import type { BrowseItem } from '../pages/Browse/BrowsePage.tsx'
import { CLASS_PASSIVES } from './classPassives.ts'
import { scoreWith, shortSpeedsText, speedMessage, type ScoredCombo } from './comboFigures.ts'
import type { ComboInput } from './dpsMethod.ts'
import { givesText } from './format.ts'
import { methodDataOf } from './gameMethod.ts'
import { specFolder, specKey } from './gameSkills.ts'
import { parseSeq, skillsOfSeq } from './seq.ts'
import { loadedSkillInfo } from './skillInfo.ts'
import { placedSlots, slotName } from './layoutEditing.ts'
import { asDrawn } from './layoutSpacing.ts'
import { cardLink, isSavedId, ownLinks } from './links.ts'
import { picture } from './miniatureView.ts'
import { ADD_ONS } from './parameterTicks.ts'
import { defaultParameters, hasSetStats, type Parameters } from './parameters.ts'
import {
  COMBO_SOURCES,
  LAYOUTS,
  SAVED_FOLDER,
  skillName,
  withFetched,
  type ComboSource,
  type Layout,
  type LayoutSlot,
  type LayoutsFile,
} from './researchData.ts'

/**
 * The slots of a layout that hold a skill, as the miniature draws them. One
 * with no skill, or not shown on the layout, is hidden in game, so a card
 * leaves it out.
 */
function usedSlots(layout: Layout): MiniatureSlot[] {
  const known = loadedSkillInfo(layout.class, layout.spec)
  return (['cd', 'qs'] as const).flatMap((kind) =>
    placedSlots(layout[kind]).flatMap(({ slot, skill, dx, dy }) =>
      skill === null
        ? []
        : [{ name: slotName(kind, slot), skill, icon: known?.[skill]?.iconUrl, dx, dy }],
    ),
  )
}

/**
 * What a card's miniature shows of a layout: its view (app-screens.md, "The
 * layout miniature on a card") and the slots whole inside it. The slots are
 * drawn at the spacing the layout remembers.
 */
export function miniature(layout: Layout): MiniatureLayout {
  return picture(usedSlots(asDrawn(layout)))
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
  return parseSeq(seq).length
}

/**
 * The parameters of a first visit (decision 0058, point 7), for a caller
 * that gives none, such as a story of a part. One object, because
 * `scoreWith` remembers by it. A route gives the user's (`useParameters`).
 */
export const FIRST_PARAMETERS: Parameters = defaultParameters()

/**
 * A combo's figures with the parameters (decision 0058, point 10), for a
 * card or a page. None for a class and spec with no skill data. A saved
 * combo is scored as its class and spec: the folder of its source is
 * `saved`, which has no passives, class buff or add-on rows.
 */
export function comboScore(
  source: ComboSource,
  entry: ComboInput,
  parameters: Parameters,
): ScoredCombo | undefined {
  const folder = specFolder(source)
  const data = methodDataOf({ ...source, folder })
  return data && scoreWith(entry, data, parameters, { folder, skills: source.file.skills })
}

/** A buff as `runsOut` names it, in words: an effect of a skill, an add-on or a passive. */
function buffName(source: ComboSource, seq: string, code: string): string {
  const folder = specFolder(source)
  const effect = methodDataOf({ ...source, folder })
    ?.source.effects(skillsOfSeq(seq))
    .find((one) => one.code === code)
  if (effect) return effect.name.charAt(0).toUpperCase() + effect.name.slice(1)
  const addOn = ADD_ONS.find(({ kind }) => kind === code)
  if (addOn) return `the add-on ${givesText(addOn.gives)}`
  const passive = CLASS_PASSIVES.specs[folder]?.find(({ skill }) => `passive:${skill}` === code)
  return passive?.name ?? code
}

/**
 * The message when the user's attack speed does not fit a combo (mock 112;
 * 0058, point 15): `detail` for the combo's own page, `lines` for a card. None
 * while the user has set no stats: they never set that speed (0094, point 12).
 */
export function speedNote(
  source: ComboSource,
  entry: ComboInput,
  scored: ScoredCombo,
  parameters: Parameters,
  /** The page shows the figures for other stats than these. */
  elsewhere = false,
) {
  if (!hasSetStats(parameters, specFolder(source))) return undefined
  return speedMessage(
    scored,
    {
      skill: (code) => skillName(source, code),
      buff: (code) => buffName(source, entry.seq, code),
    },
    elsewhere,
  )
}

/**
 * A combo card's numbers (dps-method.md, "What is shown when data is
 * missing"; mocks 1 and 112): DPS then duration, duration alone, or the
 * number of skills when it has neither; then the attack speed needed.
 */
export function comboNumbers(figures: {
  dps?: number
  duration?: number
  skills: number
  /** "≤43%", as `shortSpeedsText` writes it. */
  attackSpeed?: string
  /** Why the user's attack speed does not fit, for the icon beside it. */
  warning?: CardNumber['warning']
}): CardNumber[] {
  const numbers: CardNumber[] = []
  if (figures.dps !== undefined) {
    numbers.push({ value: Math.round(figures.dps).toLocaleString('en-US'), label: 'DPS (%/s)' })
  }
  if (figures.duration !== undefined) {
    numbers.push({ value: `${figures.duration.toFixed(2)} s`, label: 'Duration' })
  }
  if (numbers.length === 0) numbers.push({ value: String(figures.skills), label: 'Skills' })
  if (figures.attackSpeed !== undefined) {
    numbers.push({
      value: figures.attackSpeed,
      label: 'Atk speed',
      fullLabel: 'Attack speed needed',
      warning: figures.warning,
    })
  }
  return numbers
}

/**
 * The classes of the ready-made combos and layouts: those whose tooltip data
 * a page that shows them needs (`useSkillInfo`).
 */
export const READY_MADE_CLASSES: readonly string[] = [
  ...new Set([...COMBO_SOURCES, ...LAYOUTS.layouts].map((one) => one.class)),
]

/** The classes and specs of the ready-made combos: a card's figures need their game-file data (`useGameSkills`). */
export const READY_MADE_SPECS: readonly string[] = COMBO_SOURCES.map(specKey)

/**
 * Every item Browse lists: combos and loops not set aside (`adopted` is not
 * `false`), then every layout. A combo's card shows the layout of its marked
 * link, else of its first one (saved-data.md, "Which link comes first").
 * A combo's numbers are those with `parameters` (decision 0058, point 10);
 * with `null` no combo is scored and its card has the number of its skills,
 * for a list that shows no figure.
 */
export function browseItems(
  sources: readonly ComboSource[] = COMBO_SOURCES,
  layoutsFile: LayoutsFile = LAYOUTS,
  parameters: Parameters | null = FIRST_PARAMETERS,
): BrowseItem[] {
  const { layouts, links } = layoutsFile
  const layoutById = new Map(layouts.map((layout) => [layout.id, layout]))

  const combos = sources.map(withFetched).flatMap((source) => {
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
        const scored = parameters ? comboScore(source, entry, parameters) : undefined
        const score = scored?.result
        const note = parameters && scored ? speedNote(source, entry, scored, parameters) : undefined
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
            attackSpeed: shortSpeedsText(scored?.speeds),
            warning: note && {
              label: 'Attack speed does not fit',
              title: note.what,
              lines: note.lines,
            },
          }),
        }
      })
  })

  const used = (slots: readonly LayoutSlot[]) => placedSlots(slots).filter(({ skill }) => skill !== null).length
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
        { value: String(used(layout.cd)), label: 'Cooldown', fullLabel: 'Cooldown slots' },
        { value: String(used(layout.qs)), label: 'Quick', fullLabel: 'Quick slots' },
      ],
    }),
  )

  return [...combos, ...layoutItems]
}
