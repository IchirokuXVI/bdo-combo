// For stories only: the made-up characters of mock 57, in the order the game
// would list them, and keys one of them could use. Plan 12 brings the spec and
// "Ninja/Kunoichi"; they are here so the groups are drawn with them.
import type { KnownCharacter } from '../../data/characterGroups.ts'
import type { CharacterKey } from '../../data/quickSlotKeys.ts'

const character = (
  number: string,
  name: string | undefined,
  classes: readonly string[],
  spec?: string,
): KnownCharacter => ({ account: '7654321', number, name, classes, spec })

export const sampleCharacters: readonly KnownCharacter[] = [
  character('1000003', 'Sample Ninja C', ['Ninja'], 'Awakening'),
  character('1000007', 'Sample Witch', ['Witch'], 'Awakening'),
  character('2345678', undefined, []),
  character('1000001', 'Sample Ninja A', ['Ninja'], 'Succession'),
  character('1000002', 'Sample Ninja B', ['Ninja']),
  character('1234567', undefined, ['Ninja', 'Kunoichi']),
  character('1000008', 'Sample Kunoichi', ['Kunoichi'], 'Succession'),
  character('1000004', 'Sample D', []),
]

/** Sample Ninja A. */
export const SAMPLE_NUMBER = '1000001'

const key = (keyCode: number, action: string): CharacterKey => ({ keyCode, action })

/** W, A, S, D and more; F2 for an action the app has no words for; F9 only with ALT. */
export const sampleKeys: readonly CharacterKey[] = [
  key(87, 'MoveFront'),
  key(83, 'MoveBack'),
  key(65, 'MoveLeft'),
  key(68, 'MoveRight'),
  key(16, 'Dash'),
  key(32, 'Jump'),
  key(9, 'WeaponInOut'),
  key(82, 'Interaction'),
  key(84, 'AutoRun'),
  key(73, 'Inventory'),
  key(75, 'Skill'),
  key(77, 'WorldMap'),
  key(71, 'Guild'),
  key(78, 'FriendList'),
  key(66, 'Mail'),
  key(80, 'Pet'),
  key(113, 'Complicated0'),
  { keyCode: 120, alt: true, action: 'Help' },
]
