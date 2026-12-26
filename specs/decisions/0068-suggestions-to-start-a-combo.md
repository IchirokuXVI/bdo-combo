# 0068: Suggestions to start a combo

Status: proposed
Date: 2026-12-26
Decided by: project owner asked for points 1 and 3 in chat on 2026-12-26, as a
try; the agent proposed the rest

## Context

[Decision 0064](0064-suggestions-and-the-combo-generator.md), point 1, gives
suggestions of what to add next. With an empty combo the block said only "Add a
first skill", and it is as high as with rows, so it hid the strings and skills
under it and gave nothing in return.

## Decision

1. **An empty combo has suggestions too**: up to 5 skills or strings to start
   with, by the rules of decision 0064. The rows, the settings and the height of
   the block stay the same.
2. The look ahead is 4 s there too (agent). 6 s and 8 s were tried and are not
   better.
3. **No suggestions while the combo has a problem to fix**: a grey skill, as
   before, and now also two skills that cannot be learned together
   ([decision 0066](0066-skills-that-cannot-be-learned-together.md)). The block
   keeps its place and says what to fix.

## Measured

`computed` on 2026-12-26 by a one-off script that was not kept: Magaia Temple,
2,220 AP, "Most damage", skills of 60 s or more excluded, no waits. The first
suggestion is followed each time from an empty combo, with its sequence, taking
the best moment to stop from 8.5 to 11.5 s, against the best generated combo of
10 s.

| Class and spec | First suggestion | Share of the generator |
|---|---|---|
| Ninja Succession | Beheading opener | 99.6% |
| Hashashin Succession | Prime: Sand Slicer | 97.1% |
| Warrior Succession | Prime: Ground Slash | 97.1% |
| Kunoichi Succession | Ninjutsu: Ankle Splitter | 96.8% |
| Wizard Succession | Prime: Fireball | 89.5% |
| Witch Awakening | Voltaic Pulse | 88.6% |

Witch was at 88% too when the first skills were given. The first list takes 0.2 to
0.9 s on one thread.

## Alternatives considered

- A lower block while the combo is empty: the lists under it would jump when the
  first skill is added
  ([decision 0063](0063-builder-side-column-stays.md), point 4).

## Consequences

- `suggesterOf` in `src/data/comboSearch.ts` takes an empty combo.
- `app-screens.md`, "Suggestions", has the texts.
