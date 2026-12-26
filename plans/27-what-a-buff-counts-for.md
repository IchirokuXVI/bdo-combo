# Plan 27: what a buff counts for

Written: 2026-12-26. This plan is disposable. Durable results go to `specs/`.
Status: accepted by the owner on 2026-12-26, with
[decision 0070](../specs/decisions/0070-what-a-buff-counts-for.md). Every step built on 2026-12-26;
step 5 from screens 160 to 162.

Read `AGENTS.md` first, then decision 0070 and
[dps-method.md](../specs/dps-method.md) ("Parameters", "Buffs").

## Steps

| No. | Step | Where |
|---|---|---|
| 1 | A use says when its first hit lands, or that none does. Add-ons start there, or not at all. The generator's own way of adding a skill uses the same rule | `gameMethod.ts`, `dpsMethod.ts` (`apply`), `growingCombo.ts` |
| 2 | The Timeline draws an add-on from that hit, not from the start of the skill | `comboTimeline.ts` |
| 3 | Down, air and special attack buffs of skills count; special ones in the critical part too, from any source. Those with a share of 0% are left out of every list and of "too slow" | `gameMethod.ts` (`COUNTED`), `dpsMethod.ts`, the lists of the builder |
| 4 | What one use adds with its buff: score the combo without the buff of that use alone, not of every use of the skill | `dpsMethod.ts` |
| 5 | Show it: drawn and approved first. The Timeline's box for a skill is the nearest place, beside "Gain from buffs" | Claude Design, then the code |
| 6 | Specs: take out "not built yet", and add the line to decision 0059 | `specs/` |

## Done when

| Check | Pass |
|---|---|
| An add-on on a skill left with 0 hits | the next skill gains nothing |
| An add-on on a skill that hits | it ends its seconds after the first hit |
| Special attack damage +2% of Winged Kick (Dosa Awakening) | the next skill gains 1.6% to 1.7% with the typical stats |
| A buff renewed early | the figures of the table in decision 0070 |
| Builder and generator | the same figures for the same combo |

Tests: one for each of the first four rows.
