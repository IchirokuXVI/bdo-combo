// The worked example of decision 0038, on the real table, and the block of
// a character's file that must not count (docs/research/skill-classes.md).
import { expect, test } from 'vitest'
import { findClass, loadSkillClasses, placedSkills } from './characterClass.ts'

test('the class is the one every placed skill has, not each class of any skill', async () => {
  const table = await loadSkillClasses()
  // 700 is of Ninja and Kunoichi; 4707, Prime: Blade Spin III, of Ninja only.
  expect(findClass([700, 4707], table)).toEqual({ classes: ['Ninja'], spec: 'Succession' })
  expect(findClass([700], table)).toEqual({ classes: ['Kunoichi', 'Ninja'] })
})

test('the skills of the memos are not the character\'s own', () => {
  const file = [
    '<SkillCoolTimeSlot Version="2">',
    '\t<SkillCoolTimeSlot SlotNo="0" SkillNo="4707"/>',
    '\t<SkillCoolTimeSlot SlotNo="1" SkillNo="0"/>',
    '</SkillCoolTimeSlot>',
    '<SkillCoolTimeMemo Version="1">',
    '\t<SkillCoolTimeMemo SkillNo="7010" Memo="S+F"/>',
    '</SkillCoolTimeMemo>',
    '<QuickSlotData Version="3">',
    '\t<QuickSlotSkillData Key="0" SkillNo="700" SkillLevel="1" Position="0" KeyboardKey="0"/>',
    '</QuickSlotData>',
  ].join('\r\n')
  expect(placedSkills(file).sort()).toEqual([4707, 700])
})
