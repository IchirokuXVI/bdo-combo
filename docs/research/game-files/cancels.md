# Game files: which skill can cut which, and when

Checked: 2026-12-23. Client 3554, EU install. Class: Succession Ninja.
`computed` with
[`game_files_cancels.py`](../../../scripts/research/game_files_cancels.py).

## How the files say it

Every piece lists groups of ways out ("functions"), each open from one frame
on. The groups that matter:

| group | opens the way to |
|---|---|
| `BT_CAction_Func` | early cancels: Malice, Evasive Malice, Smokescreen, Moon Dive, Cut Throat, Ghost Step |
| `BT_Action_Func` | every other skill, and quick slot skills |
| `..._C_Func` | the fast cast of one skill: it leads to a first piece without the wind-up |
| `BT_Basic_Func` | movement |

Each way out names its keys, the skill it uses, the passive it needs and the
class. Quick slot skills go through a slot number, not a skill number. Some
pieces also have ways out of their own; "hit connected" is one: the dash of
Fatal Blow (W + LMB + RMB) jumps to its strike as soon as it hits.

**Switched-off groups.** A piece can close part of a group: it lists numbers
next to the group's frame, and every skill with one of those numbers is not
offered there. Malice has number 2, Evasive Malice 3. So Shuriken Flight (list:
2) lets Malice out only at frame 40, with the later group, though Evasive
Malice leaves at 32. Blade Spin (list: 1 and 3) does the reverse. Found through
Frame Atlas, which names these lists; read from our own files since 2026-12-23
(`switched_off` in `game_files_lib.py`).

A piece without a later way out plays to its end, then the waiting pose lets
any skill start.

## Checks

| check | result | script |
|---|---|---|
| frame windows against S28 | 4,898 of 4,908 | `game_files_check.py` |
| switched-off groups against S28 | the lists of 4,358 of 4,358 ways out are the same, 200 of them not empty; of 1,401 skill targets they close, S28 lists none | one-off, not kept |
| fast casts against the lists of guide S17 | 22 of 22 statements agree, for Shadow Stomp, Black Moonlight, Beheading and Fox Claw | `game_files_fast_casts.py` |
| Heart Aiming | no way in from 15 of the 17 other skills; only Shadow Slash and Cut Throat | the same |
| Ninja's combat ways out with every condition named | 8,907 of 11,348 (78%). The most common unnamed one is on jumps and dashes | one-off, not kept |

Cut Throat into Heart Aiming is in the files, but no source or footage of
ours shows it: `unverified` in game.

## Table

Frames at 60 per second from the start of the first skill, at +47% attack
speed. `a/b`: `a` is the earliest cut, `b` the earliest after all its attacks
have landed. One number: both are the same. `*`: the next skill is a fast
cast. `-`: no way in before the skill has ended. Codes are those of
[`../ninja-succession/skills.json`](../ninja-succession/skills.json); BH, FB
and FC are the slow casts, FB is the standing one.

These are the files' times as they are. Footage at the same stated attack
speed is a few frames shorter ([`check-ninja.md`](check-ninja.md)), and
Blade Spin's row is about 8 frames too long when it hits (5 into Malice and the
other early cancels): see the pause rule in the same file.

| from \ into | BH | M | EM | HA | BM | BS | CT | FB | SF | MD | DC | FC | GC | RR | SM | ST | SS | DF |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BH |  | 19/74 | 19/74 | - | 82* | 82 | 19/74 | 82 | 82 | 19/74 | 82 | 82* | 82 | 82 | 19/74* | 82 | 82 | 82 |
| M | 20 |  | 3 | - | 20 | 20 | 0/2 | 20 | 20 | 0/2 | 20 | 20 | 20 | 20 | 0/2* | 15* | 20 | 20 |
| EM | 31 | 26 |  | - | 31 | 31 | 26 | 31 | 31 | 26 | 31 | 26 | 31 | 31 | 26* | 22* | 31 | 31 |
| HA | 27 | 0/8 | 0/8 |  | 27 | 27 | 0/8 | 14 | 27 | 0/8 | 27 | 27 | 27 | 27 | - | 14* | 27 | 27 |
| BM | 58 | 33 | 33 | - |  | 58 | 33 | 58 | 58 | 33 | 58 | 56* | 58 | 58 | 33* | 58 | 58 | 58 |
| BS | 46 | 38 | 46 | - | 46 |  | 38 | 46 | 46 | 38 | 46 | 46* | 46 | 46 | 38* | 46 | 46 | 46 |
| CT | 22 | 20 | 20 | 20 | 22 | 22 |  | 22 | 22 | 20 | 22 | 22 | 22 | 22 | 20* | 20* | 22 | 22 |
| FB | 27 | 27 | 27 | - | 27 | 27 | 27 |  | 27 | 27 | 27 | 27 | 27 | 27 | 27* | 27* | 27 | 27 |
| SF | 42 | 42 | 32 | - | 42 | 42 | 32 | 42 |  | 32 | 42 | 30 | 42 | 42 | 32* | 32* | 42 | 42 |
| MD | 50* | 59 | 12/37 | - | 50* | 59 | 12/37 | 59 | 59 |  | 59 | 59 | 59 | 59 | 12/37* | 59 | 59 | 59 |
| DC | 72* | 0/52 | 0/52 | - | 72* | 72 | 0/52 | 72 | 72 | 0/52 |  | 72 | 72 | 72 | 0/52* | 72 | 72 | 72 |
| FC | 55* | 52 | 52 | - | 55* | 55 | 52 | 55 | 55 | 52 | 55 |  | 55 | 55 | 52* | 55 | 55 | 55 |
| GC | 38/55 | 38/55 | 38/55 | - | 38/55 | 38/55 | 38/55 | 38/55 | 38/55 | 38/55 | 38/55 | 38/55 |  | 38/55 | - | 38/55 | 38/55 | 38/55 |
| RR | 86 | 86 | 86 | - | 86 | 86 | 86 | 86 | 86 | 86 | 86 | 86* | 86 |  | 86* | 86 | 86 | 79/82 |
| SM | 32* | 0/27 | 0/27 | - | 32* | 35 | 0/27 | 32 | 35 | 0/27 | 35 | 28* | 35 | 35 |  | 32* | 35 | 35 |
| ST | 72 | 72 | 72 | - | 72 | 72 | 72 | 62 | 72 | 72 | 72 | 62* | 72 | 72 | 67* |  | 72 | 72 |
| SS | 9* | 5/7 | 5/7 | 9 | 9* | 18 | 5/7 | 9 | 18 | 5/7 | 18 | 9* | 18 | 18 | 5/7* | 18 |  | 18 |
| DF | 142 | 45/133 | 45/133 | - | 142 | 142 | 45/133 | 142 | 142 | 45/133 | 142 | 137* | 142 | 142 | 45/133* | 142 | 142 |  |

## Buffs the player gives himself

A way can ask for a buff to be on (kind 30) or off (kind 31). An attack event
with flag 1 gives the player a buff of a skill; one of type 16 takes a group of
buffs away, and a new buff takes the place of another of its group. The data
follows them along the pieces of the first skill, from what every way into it asks
for. Seraph's two forms work so: buffs 4568 (Sacramentum) and 4558 (Purgatum),
60 seconds each. A way that needs a buff not known to be on, or one known to be
on to be off, is marked. Whether a buff of a few seconds ran out before the
second skill starts is not looked at: `unverified`.

## Ways to a skill instead of a piece

Some ways out name `SKILL_n` where others name a piece. No piece has such a
name. In all 32 classes n is the number of the skill the way uses, or 89 (Rage
Absorption) for the class's own version of it, so the target is read as the
piece that skill's record starts with. With that, every such way of a skill with
damage leads to a piece of the class's file, Force Palm's aside: its 89 has no
piece in 4 classes. There the start of Force Palm itself is taken: in all 707 ways of
9 classes that do resolve, n's piece is also the start of the skill the way uses. Without it, Pendulum Kick (Lahn), Rising Storm and Dragon Bite
(Musa), Ground Smash (Warrior), Glaring Slash (Valkyrie) and several Sorceress
skills would lose ways in, most of them all.

## A condition without a name

Condition kind 21, always with the values 1, 0, 0, has no name in the files. In
the classes looked at (Agent, Drakania, Guardian, Kunoichi, Witch: 435 to 581
condition sets each) nearly all of its sets lead to a roll, an evade, a step, a
dash or a jump over a wall. Frame Atlas names it `weight_level`, 1 on each of
the 22 skills of our data that ask for it (read 2026-12-27): the character does
not carry too much. The owner could use those skills after others with nothing
special done (2026-12-27). It counts as always met, so a cut that hangs on it
has no mark since 2026-12-28.

## Until when a way out is open

Between 83 and 99% of the ways into a skill have no last frame, so they stay
open until their piece ends; most of the others close earlier (six specs looked at:
Kunoichi, Dosa and Musa Succession, Valkyrie and Agent Awakening, Shai; `computed` with
`ways_out` of `game_files_lib.py`, one-off, 2026-12-28).

## Open questions

- Cooldown versions of a skill (pieces ending in `_Cool`) and the ways out
  that need "usable" are read but not in the table: it assumes every skill is
  ready.
- When the game reads the key: the table gives the first frame it can act.
