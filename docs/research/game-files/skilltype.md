# Game files: which weapon a skill needs, and which one it leaves

Checked: 2026-12-30. Client 3561, EU install. The 26 Awakening specs, Archer,
Scholar and Shai: the specs with skills of two weapons.
`computed` with [`game_files_tables.py`](../../../scripts/research/game_files_tables.py)
(the list of stances) and
[`game_files_class.py`](../../../scripts/research/game_files_class.py), which
prints the counts below for each spec. The rules are in
[`game_files_weapon.py`](../../../scripts/research/game_files_weapon.py), the
fields in [`research-data-files.md`](../../../specs/research-data-files.md),
"The weapon in hand".

## The stances a skill is allowed in

Each record of `skilltype.dbss` has a list of numbers, 5 bytes after the
description and right before the awakening type: a u64 count, then that many
u32.

| Number | Stance |
|---|---|
| 0 | no weapon out |
| 1 | main weapon |
| 2 | awakening weapon |
| an empty list | any |

| Skill | List | Tooltip or test |
|---|---|---|
| 4054 Dusk Slash (Warrior) | empty | comes out of a Quick Slot with the greatsword out (the owner, 2026-12-29) |
| 2833 Absolute: Heavy Strike (Warrior) | 0, 1 | does not come out with the greatsword out (the owner, 2026-12-29) |
| 2848 Scars of Dusk (Warrior) | empty | "Can be used with your greatsword" |
| 1736 Solar Flare | 2 | an awakening skill |
| 1860 Wailing Wind (Ranger) | empty | "via a Quick Slot with your longbow" |
| 3559 Godslayer: Force Palm | 1, 2 | "used in combat stance", in every class |

How it was checked: no skill of these specs has keys that work with a weapon
its list forbids. The list was read without looking at the keys, so the two
agree by themselves. The tooltip alone would not do: many skills are allowed
with both weapons and do not say so.

The keys have no need of this list: a pose only has the ways into the skills of
its own weapon. A Quick Slot does, as both poses take every slot and ask for no
weapon.

## The weapon in hand

| Fact | Where |
|---|---|
| The standing poses are apart: `BT_WAIT...` for the main weapon, `BT_ARO_WAIT...` for the awakening one. All poses of one weapon lead to the same skills | action files |
| The swap between the two weapons is a skill of its own, on the key C in every class | the owner, 2026-12-30 |
| The variable `IsArousalCheck` holds the weapon: 1 is awakening. The awakening poses set it to 1. Event 0x1C sets it, and many skills do | action files |
| A main weapon pose goes on to the awakening pose while the variable is 1, unless it sets it to 0 on an earlier frame than that way opens. On the same frame the way comes first | action files |
| Event 0x73 sets the weapon that is shown: 0, 1 or 2 | action files |
| Pieces made for the awakening weapon have `ARO` in their name | action files |

The weapon a skill leaves: follow the variable over the pieces, from the weapon
it began with, then look at the pose it comes to. A charge that repeats takes
the way for its key let go. An animation that comes to no pose (Moving Shot of
Ranger, the cannon of Berserker, Lava Field of Wizard) leaves what the variable
says.

| Case | Leaves |
|---|---|
| Dusk Slash | the main weapon: it sets the variable to 0 on its first frame |
| Godslayer: Force Palm | the weapon it was used with |

## Counts

Skills with a start that the spec plays, without those another one replaces:

| Spec | Main only | Awakening only | Both | of these, by a Quick Slot only for one of them | Only after another skill |
|---|---|---|---|---|---|
| the 26 Awakening specs | 389 | 310 | 429 | 205 | 174 |
| Archer | 5 | 8 | 30 | 9 | 7 |
| Shai | 7 | 1 | 13 | 6 | 1 |
| Scholar | 0 | 0 | 32 | 6 | 8 |

Pairs of skills with a wait between them, where the second one cannot begin
with the weapon the first one leaves:

| Spec | Pairs | Wrong | of these, the second fits a Quick Slot |
|---|---|---|---|
| the 26 Awakening specs | 52,699 | 15,957 | 8,718 |
| Archer | 1,978 | 305 | 163 |
| Shai | 504 | 66 | 45 |
| Scholar | 1,088 | 0 | 0 |

## What does not agree

| Skill | What | Taken |
|---|---|---|
| 8214 Flow: Gold Continuum (Scholar), 3858 Sprinkle-Sparkle IV (Shai), 2915 Absolute: Bolt Wave (Tamer) | in one start, the weapon shown last is the main one and the pose is the awakening one | the pose, which shows its own weapon again |
| Tamer: the starts of Heuklang's skills that end in `WAIT` | a pose from which no skill begins | the weapon they were used with, `unverified` |
| 2685 Flow: Recoil Slam, 3063 Absolute: Death Clout (Mystic) | with no skill before, they come out only of the swap (C) from the awakening weapon to their own | they begin with the awakening weapon, out of a move |

The game can begin these with a piece that is in no start of our data, so the
data names start `a`: 7017 (Drakania), 5617 (Hashashin), 945 and 3114
(Kunoichi), 3114 (Ninja), 3004, 3312 and 3322 (Lahn), 7166 and 7170 (Maegu),
2853 (Ranger), 6338 (Sage), 3031 (Striker). Heart Aiming (3114) is corrected
by hand in `steps.json`.
