# Passives that change a skill's percent

Checked: 2026-12-29. Region: NA/EU. Patch: client 3561.

Which passives of each class and spec change what a skill does in percent:
critical hit rate and damage, back, down, air and all special attack damage,
attack speed and casting speed. AP and the monster's DP are here for a passive that
works for a time only (owner, 2026-12-29); always on, they are in the AP a player types. Findings, not decisions: how they
count is in
[decision 0060](../../../specs/decisions/0060-class-passives-in-a-combo.md)
(`accepted`).

Data for all 58 specs: [`class-passives.json`](class-passives.json), `computed` by
[`game_files_passives.py`](../../../scripts/research/game_files_passives.py)
from the game's tables ([`access.md`](../game-files/access.md)) and the lists of
passives in the `skill-tooltips.json` files (S04, [`sources.md`](../sources.md)).
No value here was measured in the game.

## Always on

**Every class and spec:** all special attack damage +1%, from Unyielding Might (4856).
The list of a spec has it last, and the tables below leave it out.

| Class | Awakening | Succession | From |
|---|---|---|---|
| Agent | Critical rate +10% | the same | Rules of Engagement (9962) |
| Berserker | none | Critical rate +3% | Prime: Seizing Fear (5417) |
| Hashashin | Attack speed +7% | the same | Pilgrim of the Sands (5558) |
| Kunoichi | Attack speed +10% | the same, and critical rate +5% | Shining Blade (1649); Prime: Shadow Embrace (4637) |
| Lahn | Attack speed +10% | the same | Zephyr (3253) |
| Maehwa | Critical rate +5% | the same | Force of the Sword (1617) |
| Musa | Critical rate +5% | Critical rate +15% | Force of the Sword (407); Prime: Wanderer's Blade (4739), +10% |
| Mystic | Critical rate +20% | the same, and attack speed +2% | Mountain Aura (4850); Prime: Mountain Flow (5376) |
| Ninja | Attack speed +10% | Attack speed +13% | Shining Blade (1649); Succession: Shadow of Darkness (4690), +3% |
| Nova | none | Casting speed +5% | Prime: Black Morning Star (5946) |
| Sage | Casting speed +10% | the same | Ancients' Wisdom (6250) |
| Striker | Critical rate +20% | Critical rate +25% | Mountain Aura (4849); Prime: Hidden Predator (5335), +5% |
| Valkyrie | Casting speed +10% | the same | Noble Vow (717) |
| Warrior | Attack speed +10% | the same | Soul of Warrior (716) |
| Witch, Wizard | Casting speed +10% | the same | Mind Training (4847) |

| Class with one spec (Ascension) | Always on | From |
|---|---|---|
| Seraph | Attack speed +10% | Fervor Sanctus (9768) |
| Wukong | Attack speed +10% | Peaches of Immortality (9599) |

## Set off by certain skills

The skills are in the data, `by`.

| Class and spec | Gives | From | When |
|---|---|---|---|
| Succession Agent | Down Attack +70%, 1 s | Prime: Hexround Reaper (9985) | using Prime: Reaper's Mercy or Flow: Bullet of Truth |
| Succession Dosa | Critical rate +7%, 12%, 28%, 42%, and All AP +20 at each level, for 3, 6, 10, 20 s | Prime: Unsa's Heir (8745) | the last attack of 12 skills, each weave of fog one level higher |
| Guardian, both specs | Critical rate +5% a stack, up to +50%, 20 s | Dragon's Calling (5053, 5227) | on hits: 1 stack from one-handed skills, 2 from two-handed ones |
| Hashashin, both specs | Air Attack +2.5%, 5 s | Paradise Beckons (5486) | on hits of certain skills |
| Mystic, both specs | Critical rate +10%, 5 s | Martial Spirit (2622, 5457) | using certain skills |
| Succession Sage | Casting speed +1% a stack, up to +10%, 10 s | Prime: Overdrive (6274) | Succession skills, 1 or 2 stacks |
| Seraph | Attack speed +10%, then +15%, 10 s | Unshakable Will (9849) | using certain skills, stacking |
| Awakening Striker | Critical rate +30%, 10 s | Bloody Fang (2546) | using a skill while it uses up a Martial Spirit: 2573, 2582 and 2643 with 2, 2490, 3045, 3047 and 3048 with 3 ([`class-mechanics.md`](../../../specs/class-mechanics.md)). Not in `by`: 3037, whose charged kick we cannot tell apart |
| Succession Striker | the same | the same | using Flow: Prey Hunt (2482), or 5357, 2490, 3045 or 3047 while it uses up a Martial Spirit |
| Berserker, both specs | Monster DP -20, 10 s | Claw Scar (329) | on hits of Fierce Strike, 2895 (Awakening), 5425 (Succession) |
| Musa, both specs | All AP +20, 10 s | Ultimate: Gale (423) | using 3172 (Awakening), 4755 (Succession) |
| Awakening Dosa | All AP +22, 5 s | Elements: Generate (8769) | using one of 10 elemental skills |
| Succession Maehwa | All AP +24, 30 s | Succession: Maehwa's Conviction (4170); the text is that of Prime: Blooming Stride (4176), "All AP +24 during Red Blade" | up when a fight starts, as Red Blade is; the hits of Prime: Decapitation (4687) and Prime: Dragon Bite (4177) give it again, on cooldown too |
| Tamer, both specs | Magic AP +22, 10 s | Sharpening Claws (361) | on hits of Flash Stance Shift, 2923 |
| Awakening Warrior | Attack speed +15%, 10 s | Burning Moxie (1763) | awakening skill attacks with 5 or more enemies near; +10% with fewer |

## In the data, but not counted

| Class and spec | Gives | From | Why |
|---|---|---|---|
| Awakening Dosa | All Special Attack +2%, 10 s | Elements: Generate (8769) | a Fire skill near an Elemental Circle; "on nearby allies", so whether Dosa gets it is not known |
| Succession Valkyrie | Melee AP +36, 10 s | Succession: Valkyrie's Vow (4135) | Shield Chase (1483) has it as a buff of its own |
| Succession Nova | All Special Attack +2%, 10 s | Succession: Ancient Echo (5989) | only the files have it; nothing says when it works |
| Witch, Wizard | Critical rate +2% | Burning Pulse (4936), Luminous Touch (4938) | two of four such passives, one for each element: which one a player has is not known |

## Only Unyielding Might

Archer, Corsair, Dark Knight, Deadeye, Drakania, Maegu, Ranger, Scholar, Shai,
Sorceress, Tamer, Woosa, Awakening Berserker and Awakening Nova.

## How it was read

- A passive is a skill whose tooltip has the key line "Passive". The buffs of
  every rank were read: type 10 is attack speed, 11 casting speed, 30 critical
  rate, 93 special attack damage
  ([`effects.md`](../game-files/effects.md), "What a buff type gives"). No passive
  gives critical hit damage.
- **The ranks of a passive add up** (owner, 2026-12-24). The tooltip of rank XX
  says only what that rank adds: Zephyr XX says +0.5%, and 20 ranks have it.
- Four Prime passives have their ranks in one stacking group, where the files
  would let one replace another: Black Morning Star, Hidden Predator, Seizing Fear
  and Shadow Embrace. Added up all the same, by the owner's rule: with
  replacement each would give +1%.
- The last rank can hide it: Mind Training XXI and Mountain Aura XXI have neither
  speed nor critical rate, their first 20 ranks do.
- Unyielding Might is not found that way: the script names it (`EVERY_CLASS`) and
  adds it to each spec.
- Pilgrim of the Sands gives speed on 14 of its 20 ranks: +7%, not +10%.
- The skills that set off a passive are those its tooltip names, found by name
  without rank, Prime or Absolute; for Overdrive and Unsa's Heir also those that
  call it in `game-skills.json`. Names with no skill in the spec are left out.
- Stacking, one level a use: for Overdrive and Unsa's Heir the attacks ask for the
  buff of the level below. For Dragon's Calling the tooltip says so. For Unshakable
  Will the three buffs (+10% for 5 s, +10% for 10 s, +15% for 10 s) are read as
  three levels: `unverified`.

## Left out

- AP and monster DP (above).
- Buffs of skills the player uses, such as Crouching Wolf of Striker and Mystic:
  [`class-buffs.md`](class-buffs.md) and the `game-skills.json` files.
- Passives that change one skill or their own attack only: Maehwa: Ascension to
  Heaven (1576), Ultimate: Sword of Judgment (770), Flowing Water II (228), Flow:
  Grand Bloom (6763), the extra Spirit Arrows of Succession: Feathers of Lemoria
  (4107), whose +10% is taken as theirs: `unverified`.
- Core: Ultimate Crush (6025) and Core: Spiral Torpedo (6036) hold Black Spirit's
  Rage buffs in the files that their tooltips do not have.

## To settle

- Whether the critical rate +10% of Feathers of Lemoria is for all of Ranger's
  skills or for the extra arrows only.
- The points under "not counted".
