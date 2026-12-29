# Plan 31: gear and reforge stones as ticks

Written: 2026-12-28; made ready to build the same day, after pull request 157. This plan is disposable.
Durable results go to `specs/`.
Status: the goal, [decision 0084](../specs/decisions/0084-gear-as-ticks.md) and screens 183 to 185 are accepted
(owner, 2026-12-28). The steps below are proposed. Nothing is built.

Read `AGENTS.md` first, then decisions 0084, [0058](../specs/decisions/0058-parameters-typed-before-consumables.md)
and [0060](../specs/decisions/0060-class-passives-in-a-combo.md), and
[parameters.md](../docs/research/damage/parameters.md), "A character explained".

## Goal

Every value of Parameters has a source the user can see, the defaults are what most players have, and the
Parameters tab looks like screens 183 (nothing typed), 184 (stats typed) and 185 (phone).

## The two pull requests

| | Title | Figures |
|---|---|---|
| A | `refactor: put the class passives in the player's stats` | none changes: that is its check |
| B | `feat!: count gear and reforge stones as ticks` | all change, once |

B starts when A is merged. In B, passive, ticks, defaults, screen and specs go together: any part alone would give
figures that no spec describes, and each story would be updated twice.

## Choices of this plan

| No. | Choice | Why |
|---|---|---|
| 1 | `statsOf(parameters, folder)` adds the always-on passives. With `stats`, the method adds none | the method then never needs to know which stats are typed |
| 2 | All special attack damage is added to critical, back, down and air in `statsOf`. `Stats.specialDamage` goes | 0084, point 7. A buff's special damage in the method stays as it is |
| 3 | With no `stats` (the constants of `dps-method.md`), `ownPassives` count for nothing | 279.5% and the 10% of back attacks are totals already. Tried: with Unyielding Might in them 31 unit tests fail, without it 10 |
| 4 | Vell's Heart comes on top of a typed stat, unlike crystals and lightstones | the table and the 53% of 0084 count it so, and it is a buff |
| 5 | "Used" of critical hit rate also has Black Spirit's Rage and the class buff in it, as attack speed has | 0084, point 8, names only the add-on; the same reason holds. The figures do not depend on it |
| 6 | A new storage key, `bdo-combo:parameters-2`. The old entry is not read | with a version in the old entry, a tab still open on the old app would write over it, and undoing the release would read the new numbers with the old meaning |
| 7 | Two Decimation crystals stay ticked | 0084 and the screens have two. See "To ask" |

## Pull request A: no figure changes

| Step | What | Where |
|---|---|---|
| A1 | `Stats` has the passives and the special damage in it. `rulesOf`, `special`, `speedOf` and `usedAttackSpeed` stop adding `source.passives`, `critPassives` and `ownPassives` when `stats` is given; `ownPassives` also when it is not (choice 3) | `dpsMethod.ts` |
| A2 | `statsOf(parameters, folder)` adds them, to a typed stat too for now. The folder is that of `methodOptions`. The two `monsterLine` functions need only AP and monster: give them a function without a folder | `parameters.ts`, `comboFigures.ts`, `parametersView.ts` |
| A3 | `gaveApAndMonster` and `checkAp` become functions of their own. Three callers pass an empty folder or a speed of 0 to `statRows` only to get them | `parameters.ts`, `comboFigures.ts`, `generatorView.ts`, `parametersView.ts` |
| A4 | The same in Python: `DEFAULT_STATS` with no `special_damage` and `attack_speed` 0.40; `speed` adds no `CLASS_PASSIVES` when there are stats | `dps_method.py` |
| A5 | A list `gear` in the data, its check and its spec (below). The app does not read it yet | `parameters.json`, `research_data.py`, `research-data-files.md`, `parameters.md` |

`gear`, `gives` and `levels` for one piece, and `count` how many are worn:

| `name` | `group` | `count` | `gives` | `levels` | `source` |
|---|---|---|---|---|---|
| Sovereign main weapon | weapon | 1 | `crit_damage` 0.02 | `attack_speed` 3 | S273 |
| Sovereign sub-weapon | weapon | 1 | `special_damage` 0.10 | | S273 |
| Fiery awakening weapon | weapon | 1 | `crit_damage` 0.03 | | S273 |
| Sunstarved Ekleta Ring | ring | 2 | `crit_damage` 0.03 | | S273 |
| Reforge stone, critical hit damage | reforge stone | 3 | `crit_damage` 0.01 | | S274 |
| Reforge stone, back attack damage | reforge stone | 3 | `back_damage` 0.02 | | S274 |
| Reforge stone, critical hit rate | reforge stone | 3 | `crit_rate` 0.05 | | S274 |

Look up the weapons of two or three other classes, and one lower enhancement level, on Garmoth or BDO Codex. If
nothing is found, it stays an open point of 0084 and does not hold the work up.

**Tests.** Tried with a prototype, not kept: 993 of 995 pass with no edit, all 738 stories among them. The two others
hold the old split of the same totals: critical damage 2.795, back 0.27, down and air 0.19, no `specialDamage`.

| Test | Edit |
|---|---|
| `dpsMethod.test.ts`, the `stats` object | those numbers, and attack speed 0.40. Its expected values stay |
| `parameters.test.ts`, first visit | those numbers |

**A is done when** every other test and story passes with no edit, and `dps_method.py C1 --parameters --json` prints
the same before and after.

## Pull request B: the new behaviour

### B1. Unyielding Might

- `game_files_passives.py` starts from `skill-tooltips.json`, and none of the 58 has skill 4856. Add a short list of
  the passives every class has (number and name), put after the others of each spec, as on screen 183.
- Its value is in the game's tables (client 3561, checked 2026-12-28): buff 367, type 93, all special attack damage
  +1%, no length and no condition. Update `HEAD`.
- **`--write` changes two other rows**, because the file is older than the `game-skills.json` it reads. Look at each
  skill first, and name them in the pull request:

  | Passive | Skills that would now set it off |
  |---|---|
  | Burning Moxie (1763), Awakening Warrior | 1738, 1754 |
  | Prime: Overdrive (6274), Succession Sage | 6192, 6229 |

- Every class now has a passive: "This class has none." and the story `NoPassives` go.

### B2. Ticks

In `parameterTicks.ts`:

- A tick says whether the game's window has it: `inWindow` for gear, stones, crystals and lightstones; not for
  consumables, Vell's Heart, Black Spirit's Rage or the class buff.
- New ids, never renamed once released: `sovereign-main-weapon`, `sovereign-sub-weapon`, `fiery-awakening-weapon`,
  `ekleta-rings`, `stones-crit-damage`, `stones-back-damage`, `stones-crit-rate`. Names as on screen 183.
- Two groups between "Alchemy stone" and "Damage crystals": "Weapons and rings", and "Reforge stones" with the text
  "Three of a kind, one in each weapon". Both have the rule `any`.
- A gear tick shows its levels: "Attack speed level +3".
- `ticksGive` gives two sums: what is in the window, and what comes on top.
- `DEFAULT_TICKS`: the ten of today, the seven new ones but `stones-crit-rate`, and `vicious-shadows`: 17.
  `DEFAULT_ALWAYS_ON`: attack speed and critical hit rate.

### B3. What a stat is made of

In `parameters.ts`, for critical hit rate, critical, back, down and air damage, and attack speed:

    empty = class passives + ticks in the window
    yours = typed, or empty
    used  = yours + ticks on top + level + what is always on (attack speed and critical hit rate only)

- All special attack damage goes into `empty`, or on top, of the four damage stats.
- What is always on (choice 5) is in "Added" and "Used" of the page, never in `Stats`: the method counts it.
- `TypedStats` loses `specialDamage`. `critDamage` is the extra damage; `statsOf` adds the game's 200%.
- `TYPICAL` keeps AP 2117 and the shares 75, 0 and 0. A typed `0` is typed.
- `statRows` also gives `empty` while a stat is typed: the field's grey text needs it.
- Storage: choice 6, in `parametersKept.ts`.

### B4. The screen

Look up the components first (`component-docs`), then write the stories (`write-stories`), as `AGENTS.md` says.

| Part | Change | Where |
|---|---|---|
| Labels | "Critical hit extra damage", "Back attack extra damage", and so for down and air. No row for all special attack damage. In a tick's own line it stays "Critical hit damage +2%" | `STAT_LABELS`, `STAT_GROUPS` |
| Note of critical hit rate and attack speed | "Without the level above", with no sentence on the class | `statGroups` |
| Grey text | `empty` of the stat, for this class | `statGroups` |
| Help under "Your stats" | "Leave a stat empty and it comes from your class passives and the gear you tick, shown in grey. A number you type replaces both: copy it from the game's stats window while no buffs are on." | `ParametersTab.tsx` |
| Under "Class passives" | "They cannot be turned off. A stat you type already has them." | `ParametersTab.tsx` |
| "When" of an always-on passive | "In the number you typed" once every stat it gives is typed. Casting speed counts as attack speed | `passiveRows` |
| End of a row in the window | "In yours", ticked or not, once every stat it gives is typed. All special attack damage is all four. Such a row needs no score | `buffGroups`, `comboAdds` |
| "In yours" is quiet text, like "+0.0%" | today only a figure of 0 is quiet | `BuffTickRow` |
| Help under "Equipment and buffs" | add: "In yours" means a stat you typed already has it. | `ParametersTab.tsx` |

- A tick whose stats are only partly typed shows a figure: what it adds to the stats that are empty.
- "In yours" comes from the parameters as they are, not from the figures that follow a moment later.
- A skill row whose add-on is always on shows "+0.0%", as on screen 183. No text is added.
- The Timeline says "Buffs that are always on" at every step, because the critical add-on now is. That text exists.

### B5. Python, sources, specs

| File | Change |
|---|---|
| `dps_method.py` | `DEFAULT_STATS`: `crit_rate` 0.18, `crit_damage` 2.745, `back_damage` 0.505, `down_damage` and `air_damage` 0.30, `attack_speed` 0.40. `--parameters` turns both add-ons on |
| `otherSources.ts` | the line on the typical critical values goes. New lines: gear (tooltips read by the owner), reforge stones (S274). AP: 2,220 of S51 less 103. The monster and 75% stay our choice |
| `dps-method.md` | "Parameters", its examples, and "Succession Ninja" |
| `app-screens.md` | the table of Parameters; "accepted and not built" goes |
| `saved-data.md` | the key, and that the old entry is not read |
| `class-passives.md`, `research-data-files.md` | the shared passive |
| `class-mechanics.md`, "Kunoichi Succession" | its check is no longer "a first visit": name its stats |
| Decision 0060 | a line under its status, as 0058 has: point 6 changed by 0084 for a typed stat. Pull request 157 left it out |
| `docs/design/README.md` | screens 183 to 185 are built |

### B6. Tests and stories

Found by running all 995 with the new totals put in by hand: 975 passed, these 20 did not.

| Where | Failed | What to do |
|---|---|---|
| `classStates.test.ts` | 6 | they are about class mechanics, not the defaults: give them the old player (below). Their expected values stay |
| `gameMethod.test.ts`, "all special attack damage of a skill" | 1 | the same |
| `parameters.test.ts`, first visit | 1 | the "Used" column of 0084 |
| `savedItems.test.ts`, C1 | 1 | the new C1 of `dps-method.md`; the trial gave 93,287 (was 95,917) |
| `BuilderPage` | 8 | new figures, from the same table of the spec |
| `ComboTimeline`: Combo, Phone | 2 | "Buffs that are always on" at step 1 |
| `DamageChart`: Focus a bar | 1 | 95,258% (was 96,994%) |

- **The old player**, one shared object: critical hit rate 45, critical 156.5, back 4, down and air 1 typed, only
  attack speed always on. With the default consumables: 63%, 279.5%, 27% and 19%, as today. For a class with a
  passive of critical hit rate, add it to the 45.
- These pass by luck or hold figures as text, so look at them too: `ParametersTab` ("10 on" is 17; `MOCK_98` types the
  old critical damage: use the numbers of screen 184), `StatRows`, `Card`, `ComboFigures`, `BrowsePage`, `ComboPage`.
- `parametersKept.test.ts`: the new key.
- Work new expected values out from the spec, with `dps_method.py` or by hand, never by copying what the app prints.

New tests, each seen failing first:

| Test | The mistake it catches |
|---|---|
| Ninja, attack speed typed 18: used 53, and the other stats do not move | a typed stat still gets passives or gear, or typing one changes another |
| The first window of the owner's Agent, below | a source that counts twice or not at all |
| Only critical damage typed: Corrupted Magic Crystals say "In yours", Vicious Shadows shows a figure | a half-typed tick called "In yours" |

## What changes in the figures

`computed` 2026-12-28 with the formula of 0053, 2220 AP on Hermesia Castle, 75% of hits from behind:

| Skill's own critical bonus | Damage |
|---|---|
| none | -4.1% |
| +10%, or a class passive of +10%, as Agent | -3.2% |
| +30% | -1.7% |
| +100%, always critical | +9.2% |

By `dps_method.py`, the footage data of Ninja. New: `--stats '{"crit_rate":0.18,"crit_damage":2.745,"special_damage":0,
"back_damage":0.505,"down_damage":0.30,"air_damage":0.30}' --alwayson attack_speed,crit_rate`, before A4:

| Combo | `%/s` now | New | Damage a second now | New |
|---|---|---|---|---|
| `SS FB RR SF FC BH BM GC SS M` | 106,487 | 103,663 | 411,561 | 445,408 |
| C1 at 43% | 110,404 | 107,439 | 426,698 | 461,630 |
| the loop of `dps-method.md`, at 43% | 64,941 | 63,179 | | 271,460 |

`%/s` falls while damage rises, because the player's own special attack part is not in `%/s`. Attack speed stays 37%
before passives, so no duration and no "too fast" changes. The order of combos can change, and the generator can find
other ones: run `combo_compare.mjs` before and after, and put what moved in the pull request.

## Done when

| Check | Pass |
|---|---|
| A first visit | the "Used" column of the table in 0084; "(17 on)" |
| Everything unticked, both levels 0, no add-on, nothing typed | critical hit rate 0%, extra damage 1% for critical, back, down and air (Unyielding Might), on a class with no other passive |
| Agent; the four weapon and ring ticks, meal, Vicious Shadows; critical level 2, no add-on | the first window: 19%, 30.5%, 22.5%, 11% |
| The same with draught, Corrupted Magic Crystals, Girin's Tear and level 5 | 28%, 71.5%, 41.5%, 30%. The window has 43% for back: 1.5% is the owner's one Decimation, which no tick can give |
| The numbers of screen 184 typed, on Ninja | its "Used" column and its "In yours" rows |
| App and `dps_method.py`, the same stats | the same figures, with a one-off script, on the footage data |
| A browser with parameters of before | starts from the new defaults, with no error |
| Each screen beside the app | 183 and 184 at 1440 px, 185 at 390 px: words, order and colours. Figures differ |
| `npm run lint`, `npm run build`, `npm test`, `research_data.py`, `game_files_passives.py --check` | pass |

## To ask

One or two Fused Crystals of Decimation at the start (the owner wears one)? One needs a tick of its own, in a group
where one takes the other away, and back attack damage falls from 50.5% to 49%. It does not hold up pull request A.

## Not in this plan

- HAN reforge stones, and gear below Sovereign.
- Total AP worked out from gear.
- "Used" of critical and special attack damage with the always-on add-ons in it.
- Attack speed of the owner's Agent recordings, which look closer to 20% than to the 27% the gear gives.
