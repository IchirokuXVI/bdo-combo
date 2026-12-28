# Plan 31: gear and reforge stones as ticks

Written: 2026-12-28. This plan is disposable. Durable results go to `specs/`.
Status: accepted by the owner on 2026-12-28 with
[decision 0084](../specs/decisions/0084-gear-as-ticks.md) and screens 183 to 185. Nothing built.

Read `AGENTS.md` first, then decisions 0084, [0058](../specs/decisions/0058-parameters-typed-before-consumables.md)
and [0060](../specs/decisions/0060-class-passives-in-a-combo.md), and
[parameters.md](../docs/research/damage/parameters.md), "A character explained".

## Goal

Every value of Parameters has a source the user can see, and the defaults are what most players have.

## What was found in the code

| Topic | Finding | So |
|---|---|---|
| Formula | needs no change: all special attack damage already goes into critical, back, down and air | only data, defaults and the view |
| Ticks | `counted()` of `parameterTicks.ts` already keeps `crit_damage` and drops AP for gear. `gear()` needs an item number, and the weapons differ by class | an entry without a number, as lightstone sets have |
| Levels of gear | `gear()` does not pass `levels` on, `consumable()` does | pass them, or "Attack speed level +3" is not shown |
| Reforge stones | three effects that can be on together | a group with the rule "any", one tick for three stones |
| Unyielding Might | the files of all 58 class and spec folders have skill 4856, but no `skill-tooltips.json` does, and `game_files_passives.py` starts from those | the script adds the passives every class shares from a short list of its own; its value is then read from the game's tables |
| Counting it | `rulesOf` takes `special_damage` of a passive into critical damage (`ownPassives`), a path no data has used so far | check back, down and air too, with one hand-worked example |
| Showing it | `statGroups` adds only the class's attack speed and critical rate to "Added" and "Used" | add special attack damage |
| Critical add-on | "Used" counts an always-on add-on for attack speed only | the same for critical hit rate |
| Critical damage field | empty gives 233.5, with the 200% in it | the extra damage only; the 200% is added in `statsOf`; new label |
| Typed stats | the class's attack speed and critical rate passives are added to a typed number too (`statsOf` + `source.passives`, `ownPassives` in `dpsMethod.ts`), and so is ticked gear | a typed stat leaves out both, for that stat alone. The method must be told which stats are typed. An empty one gets them |
| All special attack damage | a field and one number, added to critical, back, down and air in the method | no field. It must be left out for each of the four that is typed, so it is added to them before the method, and the method gets 0 |
| Rows of gear | show what they add | "In yours" when every stat they give is typed |
| Skill rows | an add-on that is always on counts once, so the critical add-on on a skill now adds nothing | correct, but the row shows +0.0%: check that the text explains it |
| Generator | searches with the same parameters | other combos may win: run its tests, look at the results |
| "Other sources" | says that the typical critical values come from two sheets (`otherSources.ts`) | that line goes; gear, stones and AP get theirs |
| Saved parameters | a stored set keeps its old ticks and gets no gear, and its typed numbers had another meaning | throw it away once: a new key or a version in `parametersKept.ts` |
| Python | `DEFAULT_STATS` of `dps_method.py`, and `--parameters` with one add-on | same defaults and both add-ons, or the comparison with the app fails |

## What changes in the figures

`computed` with the formula of 0053, 2220 AP on Hermesia Castle, 75% of hits from behind, old defaults to new:

| Skill's own critical bonus | Damage |
|---|---|
| none | -4.1% |
| +10% (or a class passive of +10%, as Agent) | -3.2% |
| +30% | -1.7% |
| +100%, always critical | +9.2% |

`%/s` moves differently, because it leaves out the player's own special attack part
([dps-method.md](../specs/dps-method.md), "Parameters"). `SS FB RR SF FC BH BM GC SS M`, by `dps_method.py`:

| | Now | New |
|---|---|---|
| `%/s` | 106,487 | 103,663 (-2.7%) |
| Damage a second | 411,561 | 445,408 (+8.2%) |

New: `--stats '{"crit_rate":0.18,"crit_damage":2.445,"special_damage":0.30,"back_damage":0.205}' --alwayson attack_speed,crit_rate`.
Attack speed stays 37% before passives, so no duration and no "too fast" changes.
The order of combos can change: skills with a high critical bonus gain.

## Steps

| No. | Step | Where |
|---|---|---|
| 1 | Done 2026-12-28: 0084 accepted. Still to ask: one or two Decimation crystals at the start | chat |
| 2 | Look up the gear for other classes and lower enhancement levels. Add the gear and stones, with sources | `parameters.json`, `parameters.md`, `research-data-files.md`, `research_data.py` |
| 3 | Unyielding Might in every class and spec | `game_files_passives.py`, `class-passives.json`, `class-passives.md` |
| 4 | Done 2026-12-28: screens 183 to 185 approved and saved | `docs/design/screens` |
| 5 | Defaults, ticks, what an empty field gives, "Used", stored parameters | `parameterTicks.ts`, `parameters.ts`, `parametersView.ts`, `parametersKept.ts` |
| 6 | The same defaults in Python; compare the two again | `dps_method.py` |
| 7 | "Other sources" and the help texts | `otherSources.ts`, `ParametersTab.tsx` |
| 8 | Tests and stories that hold default figures, such as C1's 95,917: new values from the spec's worked examples | `parameters.test.ts`, `savedItems.test.ts`, the stories of Card, ComboFigures, StatRows, Browse, Builder, Combo |
| 9 | Specs | `dps-method.md` ("Parameters" and its examples), `app-screens.md`, 0058 marked as changed by 0084 |

Steps 2 and 3 can run at the same time. 5 needs 2 and 3.
Two pull requests: data and passive (2, 3), then the rest, because figures and defaults must change together.
Step 3 alone already changes figures a little (+1% special attack damage), so it needs its own update of the examples.

## Done when

| Check | Pass |
|---|---|
| A first visit | the "Used" column of the table in 0084 |
| Everything unticked, both levels 0, no add-on, nothing typed | 0% critical hit rate, 200% critical damage, and only the class's passives |
| The owner's gear, meal, Vicious Shadows, level 2, no add-on, on Agent | the first window of "A character explained": 19%, 30.5%, 22.5%, 11% |
| The same with the draught, crystals (one Decimation) and level 5 | the second window: 28%, 71.5%, 43%, 30% |
| A stat typed | no passive and no ticked gear in it: on Ninja, attack speed typed 18 gives 18 + 20 + 5 + 10 = 53% |
| The other stats, left empty | do not change when one is typed |
| App and `dps_method.py` | the same figures |

## Not in this plan

- HAN reforge stones, and gear below Sovereign.
- Total AP worked out from gear.
- Attack speed of the owner's Agent recordings, which look closer to 20% than to the 27% the gear gives.
