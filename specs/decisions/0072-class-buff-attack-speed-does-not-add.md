# 0072: The class buff's attack speed does not add to a skill's

Status: accepted
Date: 2026-12-26
Decided by: project owner (chat, 2026-12-26), who gave points 1 to 3 and accepted the
record with the points marked "agent" on 2026-12-27

## Context

[Decision 0055](0055-what-each-buff-does-to-a-combo.md), point 6, says that Black
Spirit's Rage and the class buff add to everything. For attack speed that was not
tested. In the game's files Black Spirit's Rage, the class buff and the skills' buffs
share one stacking group, which we read as "only the highest stays"
([class-buffs.md](../../docs/research/damage/class-buffs.md), "Do they add up?"). On
2026-12-26 the owner answered from the game: "The bsr does stack with class skills. The
class buff doesn't", and of the class buff: "only the biggest buff is kept. Addons do
stack though".

## Decision

1. **The class buff's attack speed and that of a skill's buff do not add up.** The
   biggest of those that are up counts.
2. **Black Spirit's Rage adds** to it, as today.
3. **An attack speed add-on adds** to it, as today.
4. Black Spirit's Rage and the class buff add to each other, as 0055 says (agent: the
   owner spoke of Black Spirit's Rage and skills).
5. Casting speed follows the same rules, since it counts as attack speed
   ([0060](0060-class-passives-in-a-combo.md), point 3) (agent).
6. A passive that the class's skills set off for a time counts as a skill's buff here,
   as it does today beside one (0060, point 7) (agent).
7. AP and critical rate do not change: the class buff still adds to them (agent: they
   are in other groups in the files).

This changes point 6 of 0055 for the attack speed of the class buff only.

## Worked example

What the buffs give together, beside the level, passives and ticks:

| spec | class buff | skill's buff | today | with this record | and with Black Spirit's Rage, +25% |
|---|---|---|---|---|---|
| Kunoichi Succession | Prime: Ninjutsu Commence, +20% | Absolute: Shadow Slash, +5% | +25% | +20% | +45% |
| Witch Awakening | Psyche of Aad Sphera, +20% | Voltaic Pulse, +20% | +40% | +20% | +45% |
| Maehwa Awakening | General's Might, +20% | Tiger Blade, +23% | +43% | +23% | +48% |
| Succession Ninja | Prime: Malicious Cut, none | Shadow Slash, +15% | +15% | +15% | +40% |

## Alternatives considered

- Only the highest of all three, as we read the files. Not chosen: the owner knows from
  the game that Black Spirit's Rage adds.
- Leave 0055 as it is. Not chosen: it makes combos with the class buff too fast.

## Consequences

- **Not built yet.** `given` and `usedAttackSpeed` in `src/data/dpsMethod.ts` add the
  class buff today. With this record a skill's buff adds only what it has over the class
  buff's. `dps_method.py` needs the same; its `--replace` is another rule (Black
  Spirit's Rage replaces too), which the owner's answer rules out, so it goes.
- Only combos with the class buff toggle on change. 32 of the 57 class buffs give attack
  or casting speed, and at least 21 of those specs also have a skill that does
  (`computed` with a one-off script over `buffs.json` and `game-skills.json`).
- With the class buff on, a skill used only for a smaller attack speed is worth less.
  The generator sees that by itself.
- When it is built, "Buffs", "Parameters" and "A class from the game's files" in
  [`dps-method.md`](../dps-method.md) change. Decision 0055 has a line that points here.
