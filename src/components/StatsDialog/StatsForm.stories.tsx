import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/footage-combos.json'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import type { ClassSpec } from '../../data/classes.ts'
import { ADD_ON_SKILLS, type ScoredClass } from '../../data/comboFigures.ts'
import { methodData, sourceData, type MethodData } from '../../data/dpsMethod.ts'
import { gameSource } from '../../data/gameMethod.ts'
import { loadedGameSkills, loadGameSkills, specFolder } from '../../data/gameSkills.ts'
import { skillIcon } from '../../data/icons.ts'
import { defaultParameters, stepNames, type Parameters } from '../../data/parameters.ts'
import type { CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { StatsForm, type StatsFormProps, type StatsCombo } from './StatsForm.tsx'

const NINJA = 'ninja-succession'
const ninjaSkills = (combosFile as unknown as CombosFile).skills
const ninja: ScoredClass = { folder: NINJA, skills: ninjaSkills }
const ninjaData = methodData(NINJA_SUCCESSION_SKILLS, ninjaSkills, NINJA)

/** A combo of Succession Ninja as a page gives it to the form. */
const ninjaCombo = (seq: string, kind: 'combo' | 'loop' = 'combo'): StatsCombo => ({
  input: { seq, kind, source: 'user' },
  data: ninjaData,
})

/** The combo of mocks 183 and 184. */
const MOCK_COMBO = ninjaCombo('SS FB RR SF FC BH BM GC SS M')

/** The icon of a skill that takes add-ons: by its code where the class has codes, else by its number. */
const iconOf = (of: ScoredClass) => (no: number) => {
  const skill = ADD_ON_SKILLS.classes[of.folder]?.find((one) => one.no === no)
  if (!skill) return undefined
  const code = stepNames(of.skills)(skill)[0]
  const src =
    (code === undefined ? undefined : skillIcon(code)) ??
    skill.skills.map((one) => SKILL_ICON_URLS[`pnw_skill_${one}`]).find(Boolean)
  return src ? <SkillIcon code={code ?? String(no)} src={src} size="fill" /> : undefined
}

/** The planner's number of a skill of Succession Ninja that takes add-ons. */
const planner = (name: string) =>
  ADD_ON_SKILLS.classes[NINJA].find((skill) => skill.name === name)!.no

const start = defaultParameters()

/** The five rows of add-ons of mocks 183 and 184. */
const FIVE_ROWS: Parameters['addOns'] = {
  [NINJA]: [
    { skill: planner('Shadow Slash'), addOns: ['back_damage', 'crit_damage'] },
    { skill: planner('Fatal Blow'), addOns: ['crit_rate', 'crit_damage'] },
    { skill: planner('Beheading the Dead'), addOns: ['monster_dp'] },
    { skill: planner('Shuriken Malice'), addOns: ['back_damage', 'crit_damage'] },
    { skill: planner('Blade Spin'), addOns: ['crit_rate', 'crit_damage'] },
    { addOns: [] },
  ],
}

/** Mock 184: every stat typed as the game's window shows it, Hermesia Castle, the ticks of the start. */
const MOCK_184: Parameters = {
  ...start,
  typed: {
    ...start.typed,
    ap: '2,117',
    critRate: '0',
    critDamage: '48.5',
    attackSpeed: '18',
    backDamage: '20',
    downDamage: '12',
    airDamage: '12',
  },
  monster: { zone: 'Hermesia Castle' },
  addOns: FIVE_ROWS,
}

// Keeps the parameters, as the page does: never in the browser's storage.
function Kept(props: StatsFormProps) {
  const [parameters, setParameters] = useState(props.parameters)
  return (
    <StatsForm
      {...props}
      parameters={parameters}
      onChange={(next) => {
        setParameters(next)
        props.onChange(next)
      }}
    />
  )
}

/** The data of a class from the game's files, made once for each file: a loader has fetched it. */
const gameData = new Map<string, MethodData>()
function fromGameFiles(of: ClassSpec, seq: string): { of: ScoredClass; combo: StatsCombo } {
  const folder = specFolder(of)
  const file = loadedGameSkills(of)
  if (!file) throw new Error(`No game-file data was read for ${of.class}, ${of.spec}`)
  const data = gameData.get(folder) ?? sourceData(gameSource(file), folder)
  gameData.set(folder, data)
  return {
    of: { folder, skills: {} },
    combo: { input: { seq, kind: 'combo', source: 'user' }, data },
  }
}

const GUARDIAN: ClassSpec = { class: 'Guardian', spec: 'Awakening' }

const meta = preview.meta({
  component: StatsForm,
  render: (args) => <Kept {...args} />,
  args: {
    parameters: MOCK_184,
    onChange: fn(),
    of: ninja,
    combo: MOCK_COMBO,
    icon: iconOf(ninja),
  },
  // The room it has in the dialog.
  decorators: [
    (Story) => (
      <div
        style={{ maxWidth: 'calc(var(--width-dialog-wide) - 2 * var(--space-24))', margin: '0 auto' }}
      >
        <Story />
      </div>
    ),
  ],
})

/**
 * Mock 184: Succession Ninja, stats typed, five rows of add-ons. Blade Spin
 * is not in the combo. The typed stats have the passives and the gear already,
 * so those rows say "In the number you typed" and "In yours".
 */
export const StatsTyped = meta.story({
  name: 'Stats typed',
  globals: { viewport: { value: 'desktop' } },
})

/** Mock 183: nothing typed. What the class passives and the ticked gear give shows in grey. */
export const NothingTyped = meta.story({
  name: 'Nothing typed',
  args: {
    parameters: { ...start, monster: { zone: 'Hermesia Castle' }, addOns: FIVE_ROWS },
  },
  globals: { viewport: { value: 'desktop' } },
})

/**
 * Only critical hit damage typed: what gives that alone is "In yours". Vicious
 * Shadows and Unyielding Might also give a stat that is empty, so they still count.
 */
export const OneStatTyped = meta.story({
  name: 'One stat typed',
  args: { parameters: { ...start, typed: { ...start.typed, critDamage: '48.5' } } },
})

/** No combo on the page: no row says what it adds, and no skill "Not in this combo". */
export const NoCombo = meta.story({
  name: 'No combo',
  args: { parameters: { ...start, addOns: FIVE_ROWS }, combo: undefined },
})

/** A monster DP of the user's own: no AP Cap, and a draught against one type of monster always counts. */
export const CustomDp = meta.story({
  name: 'Custom DP',
  args: { parameters: { ...MOCK_184, monster: { dp: 1900 } } },
})

/**
 * The AP is not above the monster's DP. There is no damage then, so what a
 * row adds is its share of the `%/s`.
 */
export const TooWeak = meta.story({
  name: 'Too weak for the monster',
  args: {
    parameters: {
      ...MOCK_184,
      typed: { ...MOCK_184.typed, ap: '1,900' },
      monster: { zone: 'Magaia Temple' },
    },
  },
})

/** A typed AP under 700 is taken for the AP shown on the character. */
export const CheckYourAp = meta.story({
  name: 'Check your AP',
  args: { parameters: { ...MOCK_184, typed: { ...MOCK_184.typed, ap: '405' } } },
})

/**
 * Guardian Awakening, from the game's files: Dragon's Calling is set off by
 * skills and stacks (decision 0060). The class buff has another name, and
 * the add-on skills are Guardian's.
 */
export const PassivesSetOffBySkills = meta.story({
  name: 'Passives set off by skills',
  loaders: [() => loadGameSkills(GUARDIAN)],
  render: (args) => {
    const { of, combo } = fromGameFiles(GUARDIAN, '5180 5168 5123')
    return <Kept {...args} of={of} combo={combo} icon={iconOf(of)} />
  },
  args: { parameters: start },
})

/** Succession Witch: an always-on passive with casting speed, and two that are not counted, with the reason. */
export const PassivesNotCounted = meta.story({
  name: 'Passives that are not counted',
  args: {
    parameters: start,
    of: { folder: 'witch-succession', skills: {} },
    combo: undefined,
    icon: undefined,
  },
})

/** Plan 20, check 8: the loop of 20 steps. Typing in a stat shows at once; the figures follow. */
export const TwentyStepLoop = meta.story({
  name: 'A loop of 20 steps',
  args: {
    combo: ninjaCombo('~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM', 'loop'),
  },
})

/** Mock 185: one column in the order Monster, Your stats, Skill add-ons, Equipment and buffs. */
export const OnAPhone = StatsTyped.extend({
  name: 'On a phone',
  globals: { viewport: { value: 'phone' } },
})

export const NothingTypedOnAPhone = NothingTyped.extend({
  name: 'Nothing typed, on a phone',
  globals: { viewport: { value: 'phone' } },
})

/** The longest zone name, and long skill names, in 390 px. */
export const LongNamesOnAPhone = PassivesSetOffBySkills.extend({
  name: 'Long names on a phone',
  args: {
    parameters: {
      ...start,
      monster: { zone: '[Dehkia] Gyfin Rhasia Temple (Upper)' },
      addOns: {
        'guardian-awakening': [
          {
            skill: ADD_ON_SKILLS.classes['guardian-awakening'].find(
              (skill) => skill.name === 'Absolute: Black Blood Slaughter',
            )!.no,
            addOns: ['crit_damage', 'back_damage'],
          },
        ],
      },
    },
  },
  globals: { viewport: { value: 'phone' } },
})

/**
 * A tick in "Equipment and buffs" reaches the page, takes the other draught
 * away, and the figures at the ends of the other rows follow: with less AP,
 * the Villa buff's 10 AP are worth more than the +3.6% of mock 184.
 */
export const TickChangesTheFigures = meta.story({
  name: 'A tick changes the figures',
  play: async ({ args, canvas, userEvent }) => {
    const villa = canvas.getByRole('checkbox', { name: 'Villa buff' })
    await expect(villa).toHaveAccessibleDescription('AP +10 +3.6%')
    await expect(canvas.getByRole('heading', { name: /Equipment and buffs/ })).toHaveTextContent(
      '(17 on)',
    )

    await userEvent.click(canvas.getByRole('checkbox', { name: 'Harmony Draught' }))

    await expect(canvas.getByRole('checkbox', { name: 'Harmony Draught' })).toBeChecked()
    await expect(canvas.getByRole('checkbox', { name: 'Harmony Draught - Edania' })).not.toBeChecked()
    const { ticks } = (args.onChange as ReturnType<typeof fn>).mock.lastCall![0] as Parameters
    await expect(ticks).toContain('harmony-draught')
    await expect(ticks).not.toContain('harmony-draught-edania')
    await expect(ticks).toHaveLength(17)
    // 17 AP less are used, so the same 10 AP add more than before.
    const adds = () => Number(/\+(\d+\.\d)%$/.exec(villa.closest('label')!.textContent)![1])
    await waitFor(() => expect(adds()).toBeGreaterThan(3.6))
  },
})
