# 0084: Gear and reforge stones are ticks, and no stat has a hidden default

Status: accepted
Date: 2026-12-28
Decided by: project owner (chat, 2026-12-28, with screens 183 to 185). Points
marked "agent" were proposed by the agent and accepted with the rest

## Context

An empty field in Parameters uses a typical value
([0058](0058-parameters-typed-before-consumables.md), point 7). Critical hit rate
45% and critical hit damage 233.5% were chosen to reach the totals of a class
sheet, and nothing says what they are made of. The 45% is three reforge stones
(15%) and the critical hit rate add-on (30%), so a user who also ticks that
add-on counts it twice. Back attack damage is 0%, which leaves out gear that
most players wear. The owner's stats window could be explained to the last
percent ([parameters.md](../../docs/research/damage/parameters.md), "A character
explained").

## Decision

1. **Every value has a source the user can see.** What most players have is
   ticked at the start; the rest can be ticked.
2. **New ticks**, on at the start unless the table says otherwise:

   | Tick | Gives | At the start |
   |---|---|---|
   | Sovereign main weapon | critical hit damage +2%, attack speed level +3 | on |
   | Sovereign sub-weapon | all special attack damage +10% | on |
   | Fiery awakening weapon (Garmoth's Heart) | critical hit damage +3% | on |
   | 2 Sunstarved Ekleta Rings | critical hit damage +6% | on |
   | 3 reforge stones, critical hit damage | +3% | on |
   | 3 reforge stones, back attack damage | +6% | on |
   | 3 reforge stones, critical hit rate | +15% | off: half of the players or fewer |

   Reforge stones are the base version; the HAN version is not offered yet.
3. **Other defaults that change:** the lightstone set Vicious Shadows,
   amplified, is ticked. The critical hit rate add-on (+30%) is always on, beside
   the attack speed one.
4. **Unyielding Might** (all special attack damage +1%) is a class passive of
   every class: listed under "Class passives", always counted, cannot be turned off.
5. **The two levels stay a choice of 0 to 5, 5 at the start.** Levels of a tick
   are shown and change no figure, as in 0058, point 4.
6. **A typed stat replaces the class passives** (owner, 2026-12-28): the number
   comes from the game's own stats window, which already has them. It also replaces
   the gear, stones, crystals and lightstones that are ticked (agent), which are in
   that window too. Consumables, the level and always-on add-ons come on top, so the
   number is read while no buffs are on. Passives that last for a time still count.
   **An empty stat** is worked out from the passives and the gear ticked, and
   shown in grey. Only these have a value that no passive or gear gives:

   | Value | Source |
   |---|---|
   | Total AP 2117 | the official recommended total for 405 AP (2220, S51), less the 103 AP of the default consumables. That 2220 has consumables in it is an assumption |
   | Hits from behind 75% | owner's choice, an assumption |
   | Down and air hits 0% | owner, from playing |

7. **The fields are those of the game's window** (agent). Critical hit damage is the
   extra damage: 30.5%, not 230.5%; the 200% of every critical hit is the game's own
   rule (S48). All special attack damage has no field: as in the window, it
   is already in critical, back, down and air damage, and typing both would count it twice.
8. **"Used" of critical hit rate has the always-on add-on in it** (agent), as
   that of attack speed does. Otherwise the page says 18% while 48% counts.
9. **Gear ticks show no AP**, as in 0058, point 5: the typed AP has it.

The defaults then give, for a class with no passive but Unyielding Might:

| Stat | Empty field shows | On top | Used | Before |
|---|---|---|---|---|
| Critical hit rate | 0 | level 5 18% + add-on 30% | 48% | 63% |
| Critical hit extra damage | 51.5%: sub-weapon 10 + Unyielding Might 1 + main 2 + awakening 3 + rings 6 + stones 3 + Vicious Shadows 3.5 + crystals 22 + Girin's Tear 1 | meal 5% + draught 18% | 74.5% | 79.5% |
| Back attack extra damage | 27.5%: sub-weapon 10 + Unyielding Might 1 + stones 6 + Vicious Shadows 6.5 + 2 Decimation 3 + Girin's Tear 1 | meal 5% + draught 18% | 50.5% | 27% |
| Down, air attack extra damage | 12%: sub-weapon 10 + Unyielding Might 1 + Girin's Tear 1 | draught 18% | 30% | 19% |
| Attack speed | 2%: 2 Ah'krad | level 5 20% + Vell's Heart 5% + add-on 10% | 37% | 37% |
| Total AP | 2117 | consumables 103 | 2220 | 2220 |

This changes 0058: points 2 (Used), 5 (gear counts only
in an empty stat) and 7 (the defaults). The attack speed, level and AP
rules stay.

## Alternatives considered

- Keep typical values and only correct them (11% special, 211% critical): right
  totals, but the user still cannot see what they are.
- Work out the levels from the ticks: every level would have a source, but the
  owner chose 5 at the start.
- Unyielding Might as a tick, or inside a typical value: the owner wants a passive.

## Consequences

- Every figure in the app changes, `%/s` too. How much, and what must be
  updated, is worked out in the plan of this work.
- The defaults describe a player with Sovereign weapons and Ekleta Rings. One with less must
  untick them.
- Stats typed before this were typed without what was ticked and without passives, so
  they now read too low, and critical hit damage 200% too high. No
  converter is due yet ([0036](0036-converters-start-when-the-owner-says.md)): a
  stored set is thrown away once, and starts again from the new defaults (agent).

## Open points

- Whether the gear gives the same at a lower enhancement level, and on the weapons
  of other classes: read on the owner's Agent only.
- Whether 2 Fused Crystals of Decimation stay the default: the owner wears one.
