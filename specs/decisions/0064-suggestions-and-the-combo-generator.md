# 0064: Suggestions and the combo generator

Status: accepted
Date: 2026-12-26
Decided by: project owner (answers of 2026-12-25 and 2026-12-26, in chat, and
the approved mocks); the agent proposed the points marked "agent", and the
owner accepted the whole record on 2026-12-26

## Context

The combo builder checks and scores a combo, but the user has to find the
skills. The owner asked for suggestions of what to add next, and for a third
tab that makes a whole combo from a few settings, and approved screens 144 to
153 of [docs/design](../../docs/design/README.md). Combos made by the app raise
questions the earlier records do not answer: which links they may use, what
"best" means for each style, and where a combo ends.

## Decision

1. **Suggestions.** The Combo tab shows up to 5 skills or strings to add next,
   for a combo with no grey skill and Loop off. One is the best over the next 4
   s, one the most damage right now with no look ahead, and one renews the buff
   that ends first, when a buff ends within those 4 s. What is left of a
   sequence the user began stays first. A sequence is at most 4 skills, or
   those of the string.
2. **Generator.** A tab after Combo and Parameters makes up to 3 combos of 30 s
   at most, from nothing or from the combo in the builder, whose steps never
   change. Each has at least a third of its added skills in other places than
   the others. Not for loops.
3. **Settings.** Style, excluded skills, where the combo starts and where it
   ends. Everything else comes from Parameters and from the builder, "Allow
   waits" too. DPS is a result, never a setting. They are kept in the browser,
   not with a combo.

   | The combo ends | Meaning |
   |---|---|
   | After a time | it lasts at most that, and at least 95% of it (agent) |
   | At a total damage, or when a monster dies | at the first skill that brings the damage to it, in hit points; the soonest is the best |

   Both count the whole combo, with the steps it starts from. When none ends
   the way asked, the nearest one is shown.
4. **Styles.** One search for the three. A style adds to the damage of a combo,
   in seconds of the damage a second of the best Most damage combo for the same
   settings (agent: the values):

   | Style | For each skill | For each flow | For a whole animation saved by a cancel | Waits |
   |---|---|---|---|---|
   | Most damage | 0 | 0 | 0 | as "Allow waits" |
   | Flow sequences | 0 | +0.15 s | +0.1 s | never |
   | Low APM | −0.15 s | 0 | 0 | as "Allow waits" |

   - A flow: in the game's files, the next skill begins from another start than
     the one from standing, or its name has "Flow:"; for Succession Ninja, the
     next skill has an `after` that names the skill before it.
   - A cancel counts by the share of the animation it saves, and 0 when a hit
     is lost; for Succession Ninja, by its shorter time in `times`.
   - Neither counts into a skill that does no damage, nor when the same link
     was among the last 8 (agent): else two quick skills follow each other
     to the end of the combo.
   - A style shows no combo under 85% of the DPS of the best Most damage combo
     found, unless there is no other (agent).
5. **Excluded skills.** One list for each class and spec, worked out from what
   is kept: the option "Add skills with a cooldown of 60 s or more" (on at
   first), its seconds, what the user added and what the user took out. A skill
   the user took out stays out. An excluded skill is in no suggestion, sequence,
   string or generated combo; those that would be among the 5 are listed apart.
6. **Links.** Suggestions and generated combos may use every link the builder
   allows ([decision 0039](0039-how-the-combo-builder-checks-a-combo.md), point
   1), and Checks counts those not seen in footage. Point 5 of
   [decision 0003](0003-combo-build-rules.md) still holds for the combos the
   agent ships.
7. **Truth.** Every figure is that of the method of
   [dps-method.md](../dps-method.md): a result has the figures the builder shows
   once it is used.
8. **Same settings, same result.** The search does a fixed amount of work and
   never stops after a time. The app never says a combo is the best there is.

## Alternatives considered

- A DPS to meet as a setting: the user cannot know a good number beforehand.
- Sliders for the weights of the search: nobody can tell what they do.
- Looking at the next skill only: in a prototype it gave 54% to 87% of the
  damage of a searched combo.
- A cost for each press in `%`: it would need another number for each class.

## Consequences

- `src/data/comboSearch.ts` is the search, and `src/data/growingCombo.ts` works
  a combo out one skill at a time with the rules of `dpsMethod.ts`.
- The search takes seconds for a long combo, so the page must run it in a
  worker.
- A margin between attacks is not part of this: it needs its own record, as
  [decision 0062](0062-no-time-margin.md) says.
- `app-screens.md`, `saved-data.md`, `product.md` and `glossary.md` are updated
  when the screens are built.
