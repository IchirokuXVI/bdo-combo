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
| Ranger Awakening | 2866 Absolute: Descending Current | tooltip 2360% x2 and x1, so 3 hits; 19 or more attacks in the files | **5 hits on one enemy** | measured by the owner: always 5 |
| Striker, both | 4043 Explosive Jolt | tooltip 2606% x1 and 5241% x2, 13088%; its 3 attacks are all of the first line | **3 hits of 2606%**, 7818%: the tooltip is wrong | measured by the owner: 3 equal hits, in two uses |
| Striker Awakening | 2579 Endless Explosion III | "Attacks 1, 2, and 3 damage 3349% x2" is read as 2 hits in all | **8 hits of 3349%**, 2 for each of its 4 attacks: 31320% with the 4 hits of the Echo Spirit Effect, 17924% as read | measured by the owner; the 8 attacks are in the files |
| Awakening, Ascension and Talent of every class with an Elvia skill, 27 specs (Succession does not have it, [decision 0088](../../../specs/decisions/0088-succession-has-no-awakening-skills.md)) | the 27 skills named "Elvia: ..." | damage, cooldown 12 or 15 s | **ignore them completely**: they need a buff that only Elvia gives, and that is not always up there | the owner, 2026-12-28 ([decision 0083](../../../specs/decisions/0083-elvia-skills-are-left-out.md)) |
| Striker Awakening | 3050 Absolute: Wolf's Hunger | 5 attacks, each at "an enemy to go to"; the files do not say if it goes back to the same one | **5 hits on one enemy**, 7860% | the owner, 2026-12-28 |
| Mystic, both | 2732 Wolf's Frenzy | the same; the tooltip says 1653% x1, "max 5 hits" | **5 hits on one enemy**, 8265% | the owner, 2026-12-28 |
| all | the 23 grabs of [`fixed-damage.md`](fixed-damage.md), "Third round" | two ways out, "caught" and "nobody caught"; not said if a monster can be caught | **a monster is never caught**: the damage on a caught enemy never counts | the owner, 2026-12-28 |
| Agent Awakening | 9906 Absolute: Last Words | tooltip 7030% x1 and x2, so 3 hits; 4 attacks in the files, each of 7030% | **3 hits on one enemy**, 21090% | the owner, 2026-12-28: 3 hits in Marni's Combat Analyzer on a scarecrow; the class sheet by [Menzies](https://docs.google.com/spreadsheets/d/1ivq1hc1d991tM8UjEHbIcyYisEdKiEDaM1QUcJlj6GY/edit), read 2026-12-28, has 21090% too. Which of the 4 does not land is not known |
| Sorceress Awakening | 1800 Blade of Darkness | tooltip 928% x1, "max 12 hits per Blade of Darkness"; each blade hits every half second for 6 s, and flies on | **4 hits on one enemy**, and none when 1801 Flow: Cry of Darkness comes straight after | the owner, 2026-12-28 |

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

## Hits on one enemy, measured

The owner, 2026-12-24, Marni's Combat Analyzer on scarecrows. The rule tested is in
[`effects.md`](effects.md), "How many attacks reach one enemy".

| skill | attacks in the files | the rule says | in the game |
|---|---|---|---|
| Witch, 2752 Sage's Thunder | 7 | 2 | 2, close and far, in 3 casts shown; the animation shows 2 as well |
| Witch, 855 Multiple Magic Arrows (the version before the Absolute) | 7 | 2 | 2. The Absolute, 3140, has the same 7 attacks with the same 5 extra; not tested itself |
| Ranger, 4117 Prime: Extreme Charging Wind | 22 arrows and 3 | 11 arrows and 3 at most | 5, 7 and at most 11 in all casts. Hard to land, so 14 is not ruled out |
| Ranger, 2866 Absolute: Descending Current | 2 and 19 | 2 and 2 | always 5: two of the same damage, then three of other damage |

Descending Current does not fit: one more arrow lands than the rule and one more than
the tooltip allows. The three arrows may be the aimed one and both others, of which one
is marked extra but is fired from another place. Not proven.

## Explosive Jolt: the tooltip is wrong

The owner, 2026-12-28, Marni's Combat Analyzer on a scarecrow, from a Quick Slot, off
cooldown. Two uses: 381.5 critical, 381.5 critical, 156.3 normal; then 381.5 three times,
all critical. On the same character a critical hit gave 0.1464 of its percentage and a
normal one 0.0600 (from 6313% and 7577% of Prime: Roaring Tiger), so all the hits are
2606%, as the attacks in the files. The 5241% of the tooltip comes out in no hit. No need
to test it again unless a patch changes the skill.

## Endless Explosion: 4 attacks of 2 hits

The owner, 2026-12-28, Marni's Combat Analyzer on a scarecrow: 4 attacks of 2 hits, each
with its own animation, and the damage drops after the 4th, when the skill starts again on
cooldown. That was client 3561, with 3199%; client 3569 has 3349% and the same attacks. A picture shows 6 of the hits off cooldown: 468.3 four times, critical, and
191.9 twice, normal, which is 3199% for each. On cooldown: 280.9, critical, 60% of it.
Shift + RMB once does only the first attack; holding goes on.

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
