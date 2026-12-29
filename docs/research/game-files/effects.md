# Game files: damage, effects, costs, cooldowns and keys

Checked: 2026-12-23. Client 3554, EU install. How the files are opened:
[`access.md`](access.md). The counts are for Ninja, all 98 skills of
[`../ninja-succession/skill-tooltips.json`](../ninja-succession/skill-tooltips.json)
(S04, live on 2026-12-21), unless said otherwise.

## Where each value is

| value | place |
|---|---|
| cooldown, mana, stamina, points, level needed, preceding skills | `skill.dbss`, one record for each skill and rank |
| damage percent and hits, crit bonus, targets, protections, PvP damage, use in cooldown | the `script` text of the same record, such as `DAM_ATT_2(6804,2);` |
| the tooltip line of each script function | `languagedata_en.loc`, text type 46, by the hash of the function's name: all 2,132 functions used by any skill have one |
| buffs of a skill | up to 10 buff ids in `skill.dbss`; value, length and stacking in `buff.dbss` |
| which hit gives which buff | the attack event in the action file: the number of the damage line, and the numbers of the buffs it applies, one list for monsters and one for players |
| damage kept as a buff | buff type 45: `param_4` / 10,000 is the percentage. Used by attacks without a damage line (below) |
| what a skill summons | buff type 18: `param_1` is a character number (below) |
| crowd control | buff type 14: kind and length. Knockback 1, stun 4, stiffness 6, bound 7, floating 12, air smash 13, down smash 14. The kinds with no name yet, 2 and 22 among them, are under "Crowd control kinds" |
| keys | `languagedata_en.loc`, text type 55, by the name in `skilltype.dbss`; the exact key conditions are in the action file ([`cancels.md`](cancels.md)) |
| add-ons | `skillawakeningability.dbss`: 96, each a buff |

Reading a script line: functions on one line belong together.
`SUPER_ARMOR();COOLTIME();` reads "Super Armor (Nullified during cooldown)".
A skill can be used during its cooldown when its record says so; then
`COOLTIME_DAM()` reads "Damage reduced during cooldown". The size of that
reduction is not in the text.

Nor is it in the other files we extracted (looked for on 2026-12-26, client
3561). An attack on cooldown differs from the normal one by the number of its
damage line: for 4752 Prime: Rising Storm that is the only difference that
matters (line 2 for line 1). No table with the damage of each line was found:
the normal percentages are only in the tooltip's text (`DAM_ATT_2(5570,3);`),
and the lines for cooldown have no text. The fields of the records of 4752 and
4758 that we do not name hold no such ratio either. The ratio differs by skill
(34%, 42% and 60% were measured, see
[Musa Succession](../musa-succession/mechanics.md)), so it has to be measured
in the game or taken from a player's sheet.

Frame Atlas (S28, build of 2026-09-13, read 2026-12-26) does not have it either. Its builder marks a use inside the cooldown as a problem and still counts the full tooltip damage: Prime: Blooming, Dragon Bite, Prime: Blooming gives 24 466% both times, where the owner measured 42% for the second. The same for Prime: Gale, Prime: Rising Storm and Rising Storm: Blaze.

Stacking: buffs with the same `group` share one place and the higher `level`
stays. This is the program's reading of the fields; it was not tested in game.

## Crowd control kinds not named yet

Checked: 2026-12-24, client 3554. One-off count over the 58 `game-skills.json`
files: the kinds of the buffs of type 14 of a skill against the words in the
lines of its own tooltip. A skill of two specs counts twice.

**Candidates**, `unverified`: most of the tooltips have the word, not all. The
app shows both kinds as not known until a test in the game settles them.

| kind | candidate | buffs | skills | skills with the word | skills with no other kind | those with the word |
|---|---|---|---|---|---|---|
| 2 | Knockdown | 476 | 472 | 409 | 257 | 248 |
| 22 | Freezing | 17 | 17 | 16 | 13 | 12 |

For comparison, kind 4 has "Stun" in 221 of 322 skills and kind 7 "Bound" in
334 of 375. No kind but 22 has "Freezing" in more than 2 skills.

To check in the game: the skills whose only crowd control is one of these kinds
and whose tooltip does not have the word. Each has one such buff, of 2 s. Down
Attack and Air Attack are kinds of damage, not crowd control.

| kind | skill | name | class and spec | tooltip lines that could be about it |
|---|---|---|---|---|
| 2 | 9879 | Absolute: Concealed Weapon | Agent Awakening | Down Attack |
| 2 | 7986 | Prime: Concealed Weapon | Agent Succession | Down Attack |
| 2 | 8937 | Absolute: Ol' Switcheroo | Deadeye Ascension | none |
| 2 | 7002 | Storm Piercer | Drakania Awakening | Air Attack; Down Attack |
| 2 | 5604 | Arid Assault | Hashashin Awakening | Floating on hits; Air Attack |
| 2 | 5604 | Arid Assault | Hashashin Succession | Floating on hits; Air Attack |
| 2 | 1801 | Flow: Cry of Darkness | Sorceress Awakening | Knockback on hits |
| 2 | 2877 | Absolute: Dark Flame | Sorceress Awakening | Air Attack |
| 2 | 4594 | Prime: Dark Flame | Sorceress Succession | Air Attack on attack 1 hits; Down Attack |
| 22 | 5974 | Prime: Star's Call | Nova Succession | none |

No candidate, since no word fits one of them alone:

| kind | buffs | skills | words in their tooltips |
|---|---|---|---|
| 0 | 8 | 8 | Grapple 2, Bound 2, Floating 2; every skill has another kind too |
| 5 | 58 | 58 | none: it is one skill, Emergency Escape (92), in every file, beside kind 4 |
| 15 | 26 | 26 | Bound 25, Grapple 24 |
| 17 | 14 | 14 | Knockdown 14, Grapple 14 |
| 23 | 11 | 11 | Grapple 9, Floating 8, Freezing 2; every skill has another kind too |

## Which damage an attack does

An attack event holds a skill number and a line number.

| line | meaning |
|---|---|
| n | the n-th **different** percentage of the tooltip of that skill: "3368% x2, 3368% x2, 4032% x2" has two lines |
| more than there are percentages | the same percentages again: with `COOLTIME_DAM` in the script, the weaker version during cooldown; else another version of the skill |
| 255 | no line. It does damage only if one of its buffs is of type 45; else it only gives a buff |

Wukong is the exception to the second row. 25 of his skills have a stronger version
in the second skill window (Stretch III, 9521, has Stretch!, 9619) that starts no
piece of its own. Those attacks have the number of the first skill, a line above its
percentages, and ask for the version to be usable; the version's tooltip has another
damage. So their damage is read from the version's tooltip. No other class has this. The app counts the
version always (decision 0085), so the first skill's own damage is in no file it reads.

A "Succession: ..." skill that nothing starts works much the same way: 11 skills hit with
the Succession skill's damage, under its number or with a line above their own
percentages, such as Ninja's Absolute: Crescent Slash and Drakania's Absolute: Azure
Onslaught ([`classes.md`](classes.md), "Passives of Succession that do damage").

Counted over every skill any attack of the 33 class files uses (client 3554,
one-off): the highest line equals the number of different percentages for
1,722 of 2,289 skills, is higher for 511 and lower for 56. Of the 268 higher
ones with `COOLTIME_DAM`, 267 stay within twice the number.

Line 255 with damage is how helper numbers work: numbers in no skill window,
used for a skill's extra attacks. Godslayer: Force Palm (3559) hits as 3560,
3561 or 3562, by class and spec, each with a buff of 16,889%, its tooltip's
percentage. Agent's Wraith Round (9144) hits by its summon as 10240, "Wraith
Round Effect", with 3,821%.

## Summons

A buff of type 18 calls a character. `characterstatic.dbss` gives that
character's action file (in `pc_summon/`) and its AI script, which says in
which order it acts. The attacks are in that action file. 228 characters have an
action file in that folder; the scripts of 121 were read.

Another skill can call it: Agent's passive Prime: Hexround Reaper gives such a
buff during Mozambique Drill, and its summon does the "Split attack" and "Focused
attack" of that skill's tooltip. Those percentages have no line number.

A skill can also give an order to what is out: an event of type 0x14 with the name `HandleTakeTarget`. Only Flow: Cry of Darkness
(1801) has one. Each of the 3 blades of Blade of Darkness (3 buffs of type 18 for one character) then plays its piece `ATTACK_BOMB`, 2
hits. The attacks count at the frame of the order, so a use left before it does nothing. Fits the game (the owner, 2026-12-28).

## Attacks for one kind of target

An attack event's flags say whom it is for: 512 for enemies around, 16 and
0x80300080 for others, whose difference is not known. Over the files of all 32
classes, 939 lines of a piece have as many attacks with 16 as with 0x80300080,
every rank counted; 97 have more with 16, nearly all with none of the other. A
pair is the same hit for two kinds of target, so it counts once.

Eight skills have a third set, with 512, on the same line. The pair then holds
the hits of the tooltip and the third set often does not: Petal Play has 2 pairs
and 4 more attacks for "x2", Fire: Blaze 2 and 4 or 5. So the third set is left
out. Archer's Piercing Light has pieces with 1 pair and 1 more for "x2" and may
be an exception.

A flag with 2 is read as an attack on the enemy held in a grab. 50 attack events of
all 32 classes have it, and all but one are of grab skills: Seize (Sage),
Chokeslam (Guardian), Undertaker, Rock Smash, Smack Down and Corpse Storm
(Berserker), Massive Suppression (Striker) and Binding Knee Strike (Mystic); the
other is a normal attack of Striker. 0x90, on 24 events of Maehwa's Blooming
skills, is counted as 16.

## Attacks that ask for a variable

The game keeps named variables. An event sets one, adds to it or takes from it
(event `0x1C`: name, number, and 0, 1 or 2 for which), and an attack may ask for
a value. Guardian's Avalanche Strike has one attack with `IsChargingCheck` 0 and
another with 1: the plain and the charged damage line. The script follows the
variables from piece to piece, starting at 0.

## Skills that no key starts

Another skill's piece can give a skill to the player (an event with flag 1), and
that skill's summon does the damage. Witch's Fissure Wave starts Earth's Calling
so. The data keeps them under `called`, with the skills that start them.

## Skill cores

The awakening window holds a class's cores ("Core: Wraith Round"): four to
six for most classes, none for Seraph, Shai, Wukong and Deadeye. Conditions ask
"learned" or "not learned" for them. A player uses one, so the data takes none
as learned and marks a way that needs one.

## Checks

| check | result | script |
|---|---|---|
| names against S04 | 98 of 98 | `game_files_tooltips.py` |
| cooldowns against S04 | 98 of 98 | `game_files_tooltips.py` |
| tooltip lines against S04 | 677 the same; 3 only in the game, 5 only in ours | `game_files_tooltips.py` |
| key lines against S04 | 220 of 222 | `game_files_tooltips.py` |
| hits in the tooltip against attack events in the action file, the 18 Succession combo skills | 17 of 18; Shuriken Flight's 2 extra hits are in its follow-up pieces, so all 18 are explained | `game_files_hits.py` |
| "+x for n sec" of the tooltip against the value and length of the skill's buffs | 32 of 35; the other 3 belong to a passive that adds to another skill, and to a mark that holds a state | one-off, not kept |

The differences are ours, not the game's: two Shadow Slash lines are missing
an "x" in S04's copy, one skill's text is a function without a tooltip line,
and Alert Stance's two key lines were cut when saved.

## Passive attack speed

Succession: Shadow of Darkness gives +3% attack speed (tooltip and buff), and
Shining Blade +10%. Our notes count only the second. Every class:
[`class-passives.md`](../damage/class-passives.md).

## Not found or not checked

- The share of damage left when a skill is used during its cooldown.
- How damage is computed from AP, DP and the percentages: that is done by the
  server. The files give the inputs only.
- Which add-on fits which skill: the 96 effects are read, the link is not.
- S04 takes its data from the same files, so agreeing with it proves that we
  read them correctly.

## Which skills a class has

| file | holds |
|---|---|
| `ui_skillgroup_combat.bss`, `ui_skillgroup_awakening.bss` | the skill window of each of the 32 classes: a grid of skill groups, sorted into tabs |
| `skillgroup.bss` | the skill numbers of each group, one per rank, in order |
| `skillfusionslotlist.bss` | the enhanced skills of each class, two for each of three slots |
| `skillclasstypelist.bss` | useless for this: every row allows every class |

Checked for all classes with
[`game_files_skill_lists.py`](../../../scripts/research/game_files_skill_lists.py):
6,964 pairs of skill and class agree with
[`skill-classes.json`](../skill-classes.json), none disagrees. 1,440 more are
the 45 or so skills every class has, which our file leaves out.

A piece name such as `BT_WAIT` can be in several packages of one class file
(on foot, on a horse, with a rifle). The one on foot is in the largest
package of the file.

## How many attacks reach one enemy

Many skills launch more attacks than their tooltip has hits. Two marks in the files say
which of them count for one enemy (client 3554):

- **`extra`**: bit 16 at the end of the block with an attack's size and place. Over the 32
  class files 32 skills have such attacks. The tooltip's number is met only without them
  for 16, with or without for 7, only with them for none, and neither way for 9
  (one-off count, per piece). Lightning Arrows launches 7, 5 of them extra, for 2 hits.
  In Charging Wind each of 10 arrows has an extra twin at the same frame and place.
- **`aimed`**: attacks that each seek an enemy. Five skills have them. Descending Current
  has 17, and its tooltip says it "prioritizes and targets max 17 targets". One is taken to
  reach one enemy. This is the weaker rule: Absolute: Atomagia and Thundercall allow
  several hits on one enemy.

Since 2026-12-26 every skill with `extra` attacks in a start counts them as nothing for one enemy, also
where each line of the tooltip is met: Prime: Multiple Magic Arrows (Witch, 4978) fires 9 arrows, 7 of them extra, and does
10410% x2, 20820%, as the community sheet has it.

What an extra attack is for is not in the files. The rule was made from the tooltips and
then predicted Sage's Thunder, 2 of 7, before it was tested in the game: 2. Multiple Magic Arrows, also 2 of 7, was tested too: 2. One skill does
not fit it: [`corrections.md`](corrections.md), "Hits on one enemy, measured".

The script uses the rule only where nothing else explains the hits, and says so in
`hits_check`: "on one enemy". Every hit in the data keeps its mark, so all attacks can
still be counted.

## What a buff type gives

Checked: 2026-12-29. Client 3561. `computed` by
[`game_skills_build.py`](../../../scripts/research/game_skills_build.py) `--buffs`, over the 2,174
skill numbers of the 58 specs, each number once. Nothing here was tested in the game.

**Method.** The files give a buff a type and four numbers, and no name. A type is read as
below because the tooltip of the skill that holds the buff has a line
"<words> +<number> for <n> sec" with the buff's number and its length. "Attack/Casting Speed"
and the like count as a line for each value they name. A line "(PvP only)" is left out.

| type | numbers | tooltip words | `gives` | value |
|---|---|---|---|---|
| 39 | kind, points | Melee AP (kind 0), Ranged AP (1), Magic AP (2), All AP (3) | `melee_ap`, `ranged_ap`, `magic_ap`, `all_ap` | the points, above 0 |
| 43 | kind, points | Magic Damage Reduction (kind 2), All Damage Reduction (3) | `monster_magic_dp`, `monster_dp` | the points, below 0 |
| 40 | kind, points | All Accuracy (kind 3) | `accuracy` | the points, above 0 |
| 30 | share x 1,000,000 | Critical Hit Rate | `crit_rate` | the share, above 0 |
| 10 | share x 1,000,000 | Attack Speed | `attack_speed` | the share, above 0 |
| 11 | share x 1,000,000 | Casting Speed | `casting_speed` | the share, above 0 |
| 93 | kind, share x 1,000,000 | All Special Attack (kind 0), Back Attack (1), Down Attack (2), Air Attack (3), Critical Hit (4) Extra Damage | `special_damage`, `back_damage`, `down_damage`, `air_damage`, `crit_damage` | the share, above 0 |

**Counts.** Buffs of that reading with a length, and what their own skill's tooltip says;
then the tooltip lines with those words, and how many have their buff.

| `gives` | buffs | line says the same | line with other numbers | no such line | lines | lines with their buff |
|---|---|---|---|---|---|---|
| `all_ap` | 146 | 105 | 2 | 39 | 111 | 105 |
| `melee_ap` | 19 | 19 | 0 | 0 | 19 | 19 |
| `ranged_ap` | 2 | 2 | 0 | 0 | 2 | 2 |
| `magic_ap` | 12 | 5 | 0 | 7 | 5 | 5 |
| `monster_dp` | 221 | 182 | 1 | 38 | 194 | 182 |
| `monster_magic_dp` | 14 | 13 | 0 | 1 | 15 | 13 |
| `accuracy` | 35 | 33 | 1 | 1 | 33 | 32 |
| `crit_rate` | 102 | 72 | 1 | 29 | 78 | 72 |
| `attack_speed` | 79 | 63 | 0 | 16 | 66 | 63 |
| `casting_speed` | 24 | 23 | 0 | 1 | 24 | 23 |
| `special_damage` | 4 | 4 | 0 | 0 | 4 | 4 |
| `back_damage` | 4 | 4 | 0 | 0 | 4 | 4 |
| `down_damage` | 18 | 17 | 0 | 1 | 17 | 17 |
| `air_damage` | 8 | 8 | 0 | 0 | 8 | 8 |
| `crit_damage` | 8 | 7 | 0 | 1 | 7 | 7 |

- No buff contradicts a reading: where the words are in the tooltip with other numbers
  (5 buffs), the length or the amount differs, not the kind of value. Prime: Berserk Form
  (5411): Critical Hit Rate +30% for 30 sec in the tooltip, 10 s in the buff. Gunslinger's
  Standoff (9043): All AP +10 for 30 sec, buffs of +26 and +40 for 10 s; its text says the
  amount grows. Absolute: Heaven's Echo (3215): All Accuracy +20, a buff of +40. Come Out,
  Come Out (3886): the line is for PvP only.
- Kinds 1 to 3 of type 93 are told apart by the skills that have one of them alone: Down
  Attack 13 skills, Air Attack 3. Back Attack is never alone; it is kind 1 in the 4 skills
  that have all three (one-off count).
- "No such line" is why the type alone is not enough. A skill's list also holds buffs its
  tooltip does not name: Evasion (371) holds Attack Speed +25% for 60 s, group 2027, level
  53, which is Black Spirit's Rage's ([`class-buffs.md`](../damage/class-buffs.md)).
- Skill 3459, Rage Absorption, has both sets of Black Spirit's Rage: All AP +30 and +55,
  Critical Hit Rate +30% and +50%.

**What `game-skills.json` gets.** A buff gets `gives` only when its type is in the first
table, it has a length, and a line of its own skill's tooltip says the same: 557 buffs of
the 2,174 skill numbers, and those that another text says, below. Every other buff is kept without `gives`.

**A mark that a passive names** (2026-12-29, client 3561). The tooltip of 4632 Prime: Shadow Brand
says that the hits of five other skills apply "Assassin's Mark effect", and that it is "All Damage
Reduction -20 for 5 sec". Those skills (4640, 4650, 4654, 4659, 4662) hold the buff, and their own
tooltips do not name it: they are 5 of the "no such line" of `monster_dp`. They get `gives` from the
passive's line. One more passive names a mark, for a kind of skill and not a list: Deadeye's 8989 The Good,
the Bad, the Ugly, "Shotgun skill hits apply All Damage Reduction -5/-15/-25 (per skill level) for 5 sec".
Seven skills hold that buff, and a hit gives it: 8922, 8941, 8949, 8961, 8964, 9052 and 9053. They get the
value of its last level.

**A buff on the list of another skill** (2026-12-29, client 3561). An attack or an event has the number of a skill
and names places of that skill's list, which need not be the skill used. A flow such as Tamer's 1937 attacks with the
number of its base skill, 1916, and so gives that one's debuff. For 11 such skills the script copies the
buff. Where an event on the player or a summon gives it, it is written by hand in
[`overrides.json`](overrides.json). Every case, and every buff that still has no value, with the reason:
[`uncounted-buffs.md`](uncounted-buffs.md).

**On a hit or on use.** Of those 557 buffs, a hit of the skill lists 175 and no hit lists
382. Over every line read here and below (one-off count, not kept): 466 of 500 lines that
say "on hits" are of a buff a hit lists, and 435 of 444 lines that say "when using the
skill" of a buff no hit lists. So a buff no hit lists is taken as given when the skill is
used. The frame it is given at is not in the data.

**Read the same way, but no field of `gives`** (one-off count, not kept; buffs whose line
says the same, of those with a length):

| type | numbers | tooltip words | buffs |
|---|---|---|---|
| 9 | share x 1,000,000 | Movement Speed | +: 61 of 82; -: 99 of 147 |
| 41 | kind, points | All Evasion (kind 3), Melee Evasion (0) | +: 60 of 70; -: 51 of 69, 2 of 2 |
| 2 | points | Max HP | +: 14 of 17 |
| 43 | kind, points | All Damage Reduction above 0, on the player | 55 of 76 |
| 39 | kind, points | All AP below 0, on an enemy | 36 of 66 |
| 40 | kind, points | All Accuracy below 0; Melee (kind 0) and Ranged (1) Accuracy | 15 of 17; 1 of 2; 2 of 2 |
| 10, 11 | share x 1,000,000 | Attack Speed and Casting Speed below 0, on an enemy | 44 of 87 each |

**Types not named.** Buffs of the 2,187 skill numbers, by type: 31 (1,447), 1 (159), 16 (150),
34 (143), 4 (110), 13 (63), 85 (15), 52 (10), 168 (8), 49 (7), 146 (7), 84 (5), 3 (5),
106 (4), 151 (3), 6 (2), 5 (2), and one each of 58, 59, 110, 116, 117, 119, 139, 143, 185
and 195. Too few lines to be sure: 3 (HP Recovery, 5 lines), 6 (MP Recovery, 2), 49
(resistances, 2 skills), 106 (Damage Reduction Rate, 4). Named above in this file: 14,
crowd control (2,072), 18, a summon (231), and 45, damage kept as a buff (35).

## Which skills a typed AP buff raises

Tested in the game by the owner on 2026-12-24 (NA/EU, client 3554), with Marni's
Combat Analyzer. A typed AP buff of a class's own skill raised every skill
tried, also those that do not look like its type. So the app counts such a buff
for every skill of the class (`computed` from the figures below).

The character's total AP in the game's own window goes up by the buff's value
while it is up: by 12 on the Ranger, by 20 on the Kunoichi (owner, 2026-12-24).

Ranger Awakening on a scarecrow, without and with the ranged AP +12 of Waltz of
Wind III. Hits that were not critical; a hit varies by about 2.5% either way.

| skill | kind | without: hits, lowest to highest, average | with: hits, lowest to highest, average | change |
|---|---|---|---|---|
| Absolute: Round Kick | kick | 2, 34.2 to 35.9, 35.05 | 2, 38.8 to 39.2, 39.00 | +11.3% |
| Absolute: Razor Wind | bow | 11, 59.9 to 63.2, 61.72 | 11, 64.1 to 67.9, 66.11 | +7.1% |
| Cold Blade IV | sword | 6, 114.6 to 120.5, 117.72 | 6, 124.3 to 130.1, 127.57 | +8.4% |

For each skill the lowest hit with the buff is above the highest without it. Why
the kick gained more is not known; it has two hits each way.

Kunoichi on Rock Elephants, far over the zone's AP cap, without and with the
melee AP +20 of Crescent Slash, Absolute: Kunai Throw:

| | without (Rock Elephant 2) | with (Rock Elephant 3) | change |
|---|---|---|---|
| hits that were not critical | 6,566.1, 6,566.1, 6,566.9, 6,565.9 | 6,569.8, 6,570.4, 6,569.2 | +0.06% |
| critical hit | 15,396.6 | 15,407.7 | +0.07% |

The gain is small because AP over the cap counts for little. It was measured on
two monsters of one kind, not on one.
