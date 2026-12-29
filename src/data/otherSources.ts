// The rows of "Other sources": every value of the app that is not from the
// game's files, with what was read from them and where ours is from
// (decision 0078). What we corrected is in overrides.json, the damage of a
// class sheet in `sheet` of its skill, the monsters' HP in monster-hp.json,
// and what other sites give in parameters.json and buffs.json.
import sheetFile from '../../docs/research/damage/sheet-figures.json'
import stepsFile from '../../docs/research/game-files/steps.json'
import { CLASS_MECHANICS } from './classMechanics.ts'
import { CLASS_SPECS, type ClassSpec } from './classes.ts'
import { MOVE_WAIT } from './dpsMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { MONSTERS } from './monsters.ts'
import { OVERRIDES, sourceText, specOf, type Override, type SourceText } from './ourChanges.ts'
import { DEFAULT_TICKS, PARAMETERS, ticksGive } from './parameterTicks.ts'
import { TYPICAL, TYPICAL_ZONE } from './parameters.ts'
import { cooldownText, damageLines, fieldText, mechanicTexts, nameOf } from './skillPage.ts'

/** A value, and a quiet line under it. */
export type SourcedValue = { text: string; detail?: string }

export type SkillSourceRow = {
  id: string
  no: string
  of: ClassSpec
  name: string
  read: SourcedValue
  /** Our value, or the skill the app uses. None: nothing is used in its place. */
  inApp?: SourcedValue
  why: string
  sources: readonly SourceText[]
}

export type MonsterSourceRow = {
  id: string
  name: string
  zone: string
  inApp: SourcedValue
  sources: readonly SourceText[]
}

export type SiteRow = {
  what: string
  detail: string
  usedIn: string
  sources: readonly SourceText[]
}

/** What a class's mechanic adds that only a class sheet gives: the folder and skill of each. */
const MECHANICS = Object.entries(CLASS_MECHANICS).flatMap(([spec, { added = [], stronger = [], versions = [] }]) =>
  [...new Set([...stronger, ...added, ...versions].filter(({ source }) => source).map(({ skill }) => skill))].map(
    (skill) => ({ spec, skill }),
  ),
)

/** The classes and specs whose files the rows of skills need. */
export const SOURCED_SPECS: readonly ClassSpec[] = CLASS_SPECS.filter((of) =>
  [...OVERRIDES.overrides, ...sheetFile.figures, ...MECHANICS].some((entry) => specOf(entry) === of),
)

const FIELDS: Readonly<Record<string, string>> = { crit: 'Critical hit rate', mp: 'MP', hp: 'HP' }
const fieldName = (field: string) =>
  FIELDS[field] ?? field.charAt(0).toUpperCase() + field.slice(1)

/** The skills with a value of ours, then those left out, in the order of their files. */
export function skillSourceRows(
  entries: readonly Override[],
  fileOf: (of: ClassSpec) => GameSkillsFile | undefined,
): { values: SkillSourceRow[]; leftOut: SkillSourceRow[] } {
  const values: SkillSourceRow[] = []
  const leftOut: SkillSourceRow[] = []
  for (const entry of entries) {
    const of = specOf(entry)
    const file = fileOf(of)
    const no = String(entry.skill)
    const row = {
      id: `${entry.spec} ${no} ${entry.kind === 'ignore' ? '' : entry.field}`,
      no,
      of,
      why: entry.why,
      sources: [sourceText(entry.source)],
    }
    if (entry.kind === 'ignore') {
      const used = entry.use === undefined ? undefined : file?.skills[String(entry.use)]
      leftOut.push({
        ...row,
        name: nameOf(file?.ignored[no], no),
        read: { text: damageLines(entry.was.damage), detail: cooldownText(entry.was.cooldown) },
        inApp: used && {
          text: nameOf(used, String(entry.use)),
          detail: `${damageLines(used.damage)}, ${cooldownText(used.cooldown)}`,
        },
      })
    } else {
      const detail = fieldName(entry.field)
      values.push({
        ...row,
        name: nameOf(file?.skills[no], no),
        read: { text: fieldText(entry.field, entry.kind === 'set' ? entry.was : null), detail },
        inApp: { text: fieldText(entry.field, entry.value), detail },
      })
    }
  }
  const sheets = new Set(sheetFile.figures.map(({ spec, skill }) => `${spec} ${skill}`))
  for (const key of sheets) {
    const [spec, no] = key.split(' ')
    const of = specOf({ spec })
    const skill = fileOf(of)?.skills[no]
    for (const { what, game, damage, why, source } of skill?.sheet ?? []) {
      values.push({
        id: `${key} ${what}`,
        no,
        of,
        name: nameOf(skill, no),
        read: { text: damageLines(game), detail: what },
        inApp: { text: damageLines(damage), detail: what },
        why,
        sources: [sourceText(source)],
      })
    }
  }
  for (const { spec, skill } of MECHANICS) {
    const of = specOf({ spec })
    const file = fileOf(of)
    const no = String(skill)
    if (!file) continue
    for (const { title, why, ours, read, source } of mechanicTexts(file, no)) {
      // One whose damage the tooltip gives is not from another source.
      if (!source.href) continue
      const what = title.replace(/^[^:]+: /, '')
      values.push({
        id: `${spec} ${no} ${title}`,
        no,
        of,
        name: nameOf(file.skills[no], no),
        read: { text: read, detail: what },
        inApp: { text: ours, detail: what },
        why,
        sources: [source],
      })
    }
  }
  return { values, leftOut }
}

/** The HP of every monster. The game's files give none. */
export const MONSTER_ROWS: readonly MonsterSourceRow[] = MONSTERS.map((monster) => ({
  id: `${monster.zone} ${monster.name}`,
  name: monster.name,
  zone: monster.zone,
  inApp: {
    text: monster.hp.toLocaleString('en-US'),
    detail:
      [
        monster.toughest && `the toughest, ${monster.toughest}`,
        monster.average && `average of ${monster.average}`,
        monster.less_sure && 'less sure',
      ]
        .filter(Boolean)
        .join(', ') || undefined,
  },
  sources: monster.sources.map(sourceText),
}))

/** A page of another site, with the day it was read. */
const page = (text: string, href: string, read?: string): SourceText => ({
  text,
  href,
  date: read && `read ${read}`,
})

/** The skills of a class and spec whose place in a combo is our rule. */
const LINKED = stepsFile.steps.filter(({ kind }) => kind === 'needs' || kind === 'begins').length

const GEAR = PARAMETERS.gear
const STONES = GEAR.filter(({ group }) => group === 'reforge stone')

/** What is taken from other sites and sheets as a whole: a line for each set (sources.md has them all). */
export const SITE_ROWS: readonly SiteRow[] = [
  {
    what: 'Monster DP and AP Cap',
    detail: `${PARAMETERS.zones.length} zones`,
    usedIn: 'Parameters, and the damage of every combo',
    sources: [page('Garmoth, AP caps', 'https://garmoth.com/character/default/pve/caps', '2026-12-24')],
  },
  {
    what: 'Equipment and buffs',
    detail: `${PARAMETERS.items.length} items and ${PARAMETERS.lightstone_sets.length} lightstone sets`,
    usedIn: 'Parameters',
    sources: [
      page('Garmoth, consumables', 'https://garmoth.com/consumable-planner/user', '2026-12-24'),
      page('Garmoth, crystals', 'https://garmoth.com/crystal-planner/user', '2026-12-24'),
      page('BDO Codex', 'https://bdocodex.com/us/item/15672/', '2026-12-24'),
    ],
  },
  {
    what: 'Skill add-ons',
    detail: `What ${PARAMETERS.addons.length} add-ons give, and the skills that take them`,
    usedIn: 'Parameters',
    sources: [page('Garmoth, add-ons', 'https://garmoth.com/skill-addon-planner/user', '2026-12-24')],
  },
  {
    what: 'Levels of attack speed and critical hit rate',
    detail: 'What each level gives, in percent',
    usedIn: 'Parameters',
    sources: [page('grumpygreen.cricket', 'https://grumpygreen.cricket/ability-stats/', '2026-12-24')],
  },
  {
    what: 'Weapons and rings',
    detail: `What ${GEAR.length - STONES.length} pieces of gear give`,
    usedIn: 'Parameters',
    sources: [{ text: 'Tooltips in the game', date: 'read 2026-12-28' }],
  },
  {
    what: 'Reforge stones',
    detail: `What ${STONES.length} kinds of stone give`,
    usedIn: 'Parameters',
    sources: [page("Adventurer's Guide, Sovereign Weapons", 'https://www.naeu.playblackdesert.com/en-US/Wiki?wikiNo=415', '2026-12-28')],
  },
  {
    what: 'Total AP, until you enter yours',
    detail: `${TYPICAL.ap.toLocaleString('en-US')} AP: the total recommended for 405 AP, 2,220, less the ${ticksGive(DEFAULT_TICKS, 'edania').ap} AP of the consumables ticked at the start`,
    usedIn: 'Parameters',
    sources: [page('Patch notes', 'https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10451&countryType=en-US', '2026-12-28')],
  },
  {
    what: 'Monster and back attacks, until you enter yours',
    detail: `${TYPICAL_ZONE} and ${TYPICAL.backShare}% of the hits from behind`,
    usedIn: 'Parameters',
    sources: [{ text: 'Our own choice', date: '2026-12-24' }],
  },
  {
    what: 'Wait before a skill that needs a step, a run or a jump',
    detail: `${MOVE_WAIT.toFixed(2)} s, an estimate`,
    usedIn: 'Combo builder',
    sources: [{ text: 'Our own choice', date: '2026-12-27' }],
  },
  {
    what: 'Skills that need another skill before them',
    detail: `${LINKED} skills, where the game's files do not say it`,
    usedIn: 'Combo builder',
    sources: [{ text: 'Our own choice', date: '2026-12-28' }],
  },
  {
    what: "Black Spirit's Rage and the class buffs",
    detail: 'The text of the game, read on another site',
    usedIn: 'Parameters',
    sources: [
      page('Patch notes', 'https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=7083&countryType=en-US', '2026-12-23'),
      page('BDO Codex', 'https://bdocodex.com/us/', '2026-12-23'),
    ],
  },
  {
    what: 'Names, icons and keys of the skills',
    detail: 'The text of the game, read on another site',
    usedIn: 'Combos and layouts',
    sources: [page('BDO Codex', 'https://bdocodex.com/us/', '2026-12-22')],
  },
]
