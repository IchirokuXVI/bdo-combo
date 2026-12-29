import { expect, test } from 'vitest'
import agentFile from '../../docs/research/agent-succession/game-skills.json'
import deadeyeFile from '../../docs/research/deadeye-ascension/game-skills.json'
import drakaniaFile from '../../docs/research/drakania-awakening/game-skills.json'
import kunoichiFile from '../../docs/research/kunoichi-succession/game-skills.json'
import musaFile from '../../docs/research/musa-succession/game-skills.json'
import mysticFile from '../../docs/research/mystic-succession/game-skills.json'
import seraphFile from '../../docs/research/seraph-ascension/game-skills.json'
import { builderChecks, type BuilderSkills } from './builderView.ts'
import { fromSeq, scoreBuilt } from './comboBuilder.ts'
import { methodDataOf } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { defaultParameters } from './parameters.ts'
import { sourceFor } from './researchData.ts'

const PARAMETERS = defaultParameters()

/** A combo at the parameters of a first visit, and what Checks says of it under one title. */
function built(of: { class: string; spec: string }, file: unknown, seq: string, picks: string[] = []) {
  const game = file as GameSkillsFile
  const source = { ...sourceFor(of.class, of.spec), game }
  const steps = fromSeq(seq)
  const folder = `${of.class}-${of.spec}`.toLowerCase()
  const scored = scoreBuilt(steps, false, methodDataOf(source, picks)!, PARAMETERS, { folder, skills: {} })
  const skills: BuilderSkills = {
    source,
    data: scored.data,
    nameOf: (code) => game.skills[code]?.name ?? { 9993: 'Piercing Round', 9994: 'Explosive Round' }[code] ?? code,
    iconOf: () => undefined,
  }
  const checks = builderChecks(scored.result, steps, false, skills, scored.speed, scored.better)
  return {
    ...scored,
    said: (title: string) => checks.filter((one) => one.title === title).map(({ text }) => text),
  }
}
const KUNOICHI = { class: 'Kunoichi', spec: 'Succession' }
const AGENT = { class: 'Agent', spec: 'Succession' }

// The words are those of mock 177, and the figures those of the tooltip of 4664.
test('Checks says what a skill does less, and why', () => {
  const weak = built(KUNOICHI, kunoichiFile, '4650 4640 4664 4643 4654 4664')
  expect(weak.said('Lower damage')).toEqual([
    'Step 3, Prime: Wheel of Wrath does 13,472%, not 29,020%: Spirit is not up.',
  ])
  // 2 hits of 3 fragments, then in a row 2 of 6.
  const shards = built({ class: 'Mystic', spec: 'Succession' }, mysticFile, '5403 5384 5404')
  expect(shards.said('Lower damage')).toEqual([
    'Step 3, Prime: Roaring Tiger does its normal damage: 18 of 30 Martial Spirit fragments.',
  ])
  // class-mechanics.md, "Musa Succession": Blooming does 42% on cooldown.
  const again = built({ class: 'Musa', spec: 'Succession' }, musaFile, '4756 4758 4756 4758')
  expect(again.said('Lower damage')).toContain(
    'Step 4, Prime: Blooming does 42% of its damage: it is used on cooldown.',
  )
})

test('Checks says nothing of the other ammo: it is another way to play, not a mistake', () => {
  const deadeye = built({ class: 'Deadeye', spec: 'Ascension' }, deadeyeFile, '8911 8990 8945')
  expect(deadeye.result.break).toBeUndefined()
  expect(deadeye.said('Lower damage')).toEqual([])
})

test('a skill of the other form says which skill leads into it', () => {
  const drakania = built({ class: 'Drakania', spec: 'Awakening' }, drakaniaFile, '7063 7040')
  expect(drakania.said('timing')).toEqual(['Sundering Roar IV needs Dragonblood. Legacy leads into it.'])
})

// Tooltip of 9993: the four skills lower the monster's DP by 25 on a hit. At the parameters of a first visit
// that is 270 / 245 for what comes after (the 20 of class-mechanics.md, "Musa Succession", is 265 / 245).
test('a picked round changes its skills, and the skill that gives it gains nothing', () => {
  const [first, next] = [['9993'], ['9994']].map((picks) => built(AGENT, agentFile, '7987 7971', picks).result.steps)
  expect(first[0].damage).toBeCloseTo(next[0].damage!, 6)
  expect(first[1].damage! / next[1].damage!).toBeCloseTo(270 / 245, 4)
})

test('with no pick the better round for the combo counts, and Checks says so', () => {
  const [piercing, explosive] = ['9993', '9994'].map((pick) => built(AGENT, agentFile, '7984', [pick]).result.dps!)
  // 7984 alone: only Explosive Round changes its own damage.
  expect(explosive).toBeGreaterThan(piercing)
  const open = built(AGENT, agentFile, '7984')
  expect(open.result.dps).toBeCloseTo(explosive, 6)
  expect(open.said('Learned skills')[0]).toMatch(/^Counts Explosive Round, the better one for this combo\./)
})

// class-mechanics.md, "Seraph Ascension": at the start, the picked form.
test('a picked form is the one the combo starts in', () => {
  const inForm = (pick: string[]) => built({ class: 'Seraph', spec: 'Ascension' }, seraphFile, '9795', pick).result.break
  expect(inForm([])).toBeUndefined()
  expect(inForm(['9769'])).toBeUndefined()
  expect(inForm(['9796'])).toMatchObject({ kind: 'form', step: 1 })
})
