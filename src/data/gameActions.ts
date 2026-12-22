// What a key does on a character, in words, for the key picker. The names
// are those of the `ShortcutKey` block of a character's file (format.md,
// "The other keys of a character"). Each text is read from the name alone,
// not checked in the game, so only names that say what they do are here.
const KNOWN: Readonly<Record<string, string>> = {
  MoveFront: 'moves forward',
  MoveBack: 'moves back',
  MoveLeft: 'moves left',
  MoveRight: 'moves right',
  Attack1: 'attacks',
  Attack2: 'attacks',
  Dash: 'dashes',
  Jump: 'jumps',
  Kick: 'kicks',
  GrabOrGuard: 'grabs or guards',
  Interaction: 'interacts',
  AutoRun: 'starts auto-run',
  WeaponInOut: 'draws or puts away the weapon',
  PushToTalk: 'push to talk',
  CameraReset: 'resets the camera',
  CameraUp: 'turns the camera',
  CameraDown: 'turns the camera',
  CameraLeft: 'turns the camera',
  CameraRight: 'turns the camera',
  CameraSpeedUp: 'changes the camera speed',
  CameraSpeedDown: 'changes the camera speed',
  MouseCursorOnOff: 'shows or hides the mouse cursor',
  Inventory: 'opens the inventory',
  FamilyInven: 'opens the family inventory',
  Skill: 'opens the skills',
  WorldMap: 'opens the world map',
  Guild: 'opens the guild',
  FriendList: 'opens the friend list',
  Mail: 'opens the mail',
  Pet: 'opens the pets',
  Worker: 'opens the workers',
  Maid: 'opens the maids',
  House: 'opens the houses',
  QuestHistory: 'opens the quests',
  QuestJournal: 'opens the quest journal',
  MentalKnowledge: 'opens the knowledge',
  PlayerInfo: "opens the character's information",
  BlackSpirit: 'calls the Black Spirit',
  Chat: 'opens the chat',
  ChatTabNext: 'changes the chat tab',
  ChatTabPrev: 'changes the chat tab',
  CashShop: 'opens the shop',
  BeautyShop: 'opens the beauty shop',
  Dyeing: 'opens dyeing',
  Help: 'opens the help',
  Memo: 'opens the notes',
  AlchemyStone: 'uses the alchemy stone',
  DeleteNavigation: 'removes the navigation path',
}

const OTHER = 'another action'

/** "opens the inventory"; "another action" for a name the app has no words for. */
function actionText(action: string): string {
  if (/^SocialAction\d+$/.test(action)) return 'a social action'
  if (/^PingType_/.test(action)) return 'sends a ping'
  return KNOWN[action] ?? OTHER
}

/**
 * What a key does on a character, never the raw names: "opens the inventory",
 * "moves forward and another action", "jumps and 2 more actions".
 */
export function actionsText(actions: readonly string[]): string {
  // The actions with words first; the same words are said once.
  const texts = [...new Set(actions.map(actionText))].sort(
    (a, b) => Number(a === OTHER) - Number(b === OTHER),
  )
  if (texts.length <= 2) return texts.join(' and ')
  return `${texts[0]} and ${texts.length - 1} more actions`
}
