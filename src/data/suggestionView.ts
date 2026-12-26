// What the block "Suggestions" of the combo builder shows, from what the
// search found (decision 0064; app-screens.md, "Suggestions"). Every figure is
// that of the DPS method. No component.
import type { ExcludedItem } from '../components/Suggestions/Suggestions.tsx'
import type { SuggestionItem } from '../components/Suggestions/SuggestionRow.tsx'
import { buffName, inputOf, type BuilderSkills } from './builderView.ts'
import { addSequence, type BuildStep } from './comboBuilder.ts'
import type { Suggestion, SuggestionLabel } from './comboSearch.ts'
import type { ComboResult, MethodData } from './dpsMethod.ts'
import { listed, wholeNumber } from './format.ts'

/** The labels in bold. A buff renewed is a fact any row can have. */
const LABELS: Partial<Record<SuggestionLabel, string>> = {
  next: 'Next in the sequence you started',
  ahead: 'Best over the next 4 s',
  now: 'Best right now',
}

/** "Best over the next 4 s, and best right now". */
function labelText(labels: readonly SuggestionLabel[], starts: boolean): string | undefined {
  const texts = labels
    .map((label) => (starts && label === 'ahead' ? 'Best over the first 4 s' : LABELS[label]))
    .filter((text) => text !== undefined)
  if (texts.length === 0) return undefined
  const [first, ...rest] = texts
  return [first, ...rest.map((text) => text.charAt(0).toLowerCase() + text.slice(1))].join(', and ')
}

/** "the DP debuff", but "Melee AP +20". */
const buffText = (name: string) => (/debuff$/i.test(name) ? `the ${name}` : name)

/** The facts of a row that the score gives: the buffs it renews, the wait it adds. */
function facts({ renews, wait }: Suggestion, steps: readonly BuildStep[], data: MethodData) {
  const names = renews.map((code) => buffText(buffName(code, data, steps)))
  return [
    names.length > 0 ? `Renews ${listed(names)}` : undefined,
    wait > 0 ? `Adds a wait of ${wait.toFixed(1)} s` : undefined,
  ].filter((fact) => fact !== undefined)
}

const iconsOf = (codes: readonly string[], skills: BuilderSkills) =>
  codes.map((code) => ({ code, src: skills.iconOf(code) }))

/**
 * One row. `before`: the combo as it is, none for an empty one; `score`: the figures the builder
 * shows for these steps.
 */
export function suggestionItem(
  suggestion: Suggestion,
  steps: readonly BuildStep[],
  before: ComboResult | undefined,
  skills: BuilderSkills & { data: MethodData },
  score: (steps: readonly BuildStep[]) => ComboResult,
): SuggestionItem {
  const { pick, labels, sequence, leaves, dps } = suggestion
  const after = score(addSequence(steps, { steps: sequence, leaves }))
  const label = labelText(labels, steps.length === 0)
  const reasons = facts(suggestion, steps, skills.data)
  // With nothing else to say: what the lists say of it.
  const plain = pick.kind === 'string' ? `${pick.skills.length} skills` : inputOf(pick.id, skills)
  return {
    id: pick.id,
    name: pick.name,
    icons: iconsOf(pick.skills, skills),
    label,
    reason: reasons.length > 0 ? reasons.join('. ') : label ? undefined : plain,
    sequence: sequence.map(({ skill }, i) => ({
      code: skill,
      src: skills.iconOf(skill),
      name: skills.nameOf(skill),
      input: inputOf(skill, skills),
      seconds: after.steps[steps.length + i]?.seconds,
    })),
    count: pick.skills.length,
    dps,
    adds: {
      seconds: (after.duration ?? 0) - (before?.duration ?? 0),
      damage: (after.damage ?? 0) - (before?.damage ?? 0),
      dps: after.dps ?? 0,
    },
  }
}

/** An excluded skill or string that would be in the list. */
export function excludedItem({ pick, dps }: Suggestion, skills: BuilderSkills): ExcludedItem {
  const cooldown = pick.kind === 'skill' ? skills.data?.source.cooldown(pick.id) : undefined
  const about =
    pick.kind === 'string'
      ? `${pick.skills.length} skills. `
      : cooldown !== undefined
        ? `Cooldown ${cooldown} s. `
        : ''
  return {
    id: pick.id,
    name: pick.name,
    icons: iconsOf(pick.skills, skills),
    line: `${about}DPS: ${wholeNumber(dps)}`,
  }
}
