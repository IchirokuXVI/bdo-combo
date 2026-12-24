# Corrections to the game's files

Client 3554, EU. Started 2026-12-24.

Where the game itself differs from its files. The data files here always keep the
game's value; nothing in them is changed by hand. Whoever builds the app's own values
(the ones that overwrite the game's) must apply this list.

| class and spec | skill | in the files | what the app must do | how sure |
|---|---|---|---|---|
| Hashashin Succession | 7152 Succession: Hourglass of Death | 100% x2, cooldown 13 s, `removed` in [`hashashin-succession.json`](hashashin-succession.json) | **ignore it completely**; use 5493 Absolute: Hourglass of Death (6955% x2, 10 s) as it is | confirmed: patch notes and a test in the game |
| Hashashin Succession | 5703 Succession: Haladie Assault | 1828% x2 + 1828% x2, `removed` in the same file | ignore it; use 5603 Absolute: Haladie Assault, which has the same damage | confirmed by the patch notes; not tested in the game |
| Nova Succession | 5968 Succession: Face the Darkness | 986% x4, `removed` in [`nova-succession.json`](nova-succession.json) | ignore it; use 5758 Absolute: Face the Darkness (3550% x2) | confirmed by a test in the game; no patch note found that says so |

Seven more Succession versions have lost their pointer, all without damage, so nothing
has to be overwritten for them: Berserker's Flow: Windstorm (1814) and Falling Rock
(1815), Ninja's Shuriken Throw (5324), Lahn's Nimbus Stride (5452, another version is
pointed to), Striker's or Mystic's Crouching Wolf (5465), Warrior's War Cry (6760) and
Meditation (6761). Not looked up in patch notes.

## Hourglass of Death

- **Patch notes** of 2025-03-27, Hashashin: "Removed the Succession variation."
  ([source](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8353#Hashashin),
  read 2026-12-24). They say the same of Haladie Assault.
- **In the game** (the owner, 2026-12-24, Marni's Combat Analyzer on a scarecrow): the
  skill window lists only the Absolute. In Succession it hits twice, for 1,039.0 each,
  both critical, and is named "Absolute: Hourglass of Death". In Awakening the damage is
  the same.
- The record in the files is old: its cooldown is 13 s, the last one before that patch.

## Face the Darkness

- **In the game** (the owner, 2026-12-24, Marni's Combat Analyzer on a scarecrow, a Nova
  with Prime skills learned): it hits twice, for 519.7 each, both critical, and is named
  "Absolute: Face the Darkness". The Succession version would hit 4 times.
- The skill window lists the Absolute, still active beside the learned Primes, and no
  Prime for it. Its tooltip has the values of the files: 3550% x2, cooldown 4 s, 10
  targets, 80.92% damage in PvP.
- Neither a web search nor the owner found a patch note about the removal.

## How the script knows that a skill was removed

A skill that has a Succession version points to it (`link_tooltip` in the skill table),
so that the game can show its tooltip. When the version is removed the pointer goes, but
the version's record, texts and keys stay. `game_files_class.py` therefore takes a
"Succession: ..." skill as removed when no skill points to it, it stands in no skill
window and it is not the class's own passive. It writes them to `removed` in the data
file and prints them.

- The pointer is gone for both versions the patch notes removed, and for Face the
  Darkness, which the script flagged before it was tested. It is there for the
  two Hashashin versions the same notes changed and kept (Arid Assault, Hourglass of
  Defiance).
- No attack and no condition in a class's file uses a version taken as removed.
- It is a sign, not a proof: a version could lose its pointer by mistake. A new entry
  should be looked up in the patch notes or tried in the game.
- Any other skill in the data stands in a skill window or is pointed to. The script
  prints "IN NO WINDOW, AND NO SKILL POINTS TO IT" for one that is neither.
