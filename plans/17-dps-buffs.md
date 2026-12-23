# Plan 17: real buffs in the DPS method

Written: 2026-12-23. This plan is disposable. Durable results go to `specs/`.
Read `AGENTS.md` first, then
[dps-method.md](../specs/dps-method.md),
[research-data-files.md](../specs/research-data-files.md),
[ninja-succession-timings.md](../specs/ninja-succession-timings.md),
[saved-data.md](../specs/saved-data.md),
[app-screens.md](../specs/app-screens.md),
[ui-workflow.md](../specs/ui-workflow.md), decisions
[0003](../specs/decisions/0003-combo-build-rules.md),
[0039](../specs/decisions/0039-how-the-combo-builder-checks-a-combo.md),
[0049](../specs/decisions/0049-times-and-links-from-the-game-files.md) and
[0053](../specs/decisions/0053-turning-buffs-into-damage.md), and
[damage-formula.md](../docs/research/damage/damage-formula.md).

**Needs pull request 79 merged first.** It brings decision 0053 and
`damage-formula.md`; until then the last two links do not open.

## Goal

A combo's damage and time follow what its buffs really do. The three
placeholder bonuses (+7%, +5%, +4%, added together) go. Attack speed makes
skills shorter instead of adding damage. The user can turn on Black Spirit's
Rage and the class buff for the whole combo. All of it ready before the game's
update of **2026-12-31**, when users need new combos.

## Decided by the owner

2026-12-23. Step A1 writes all but the first into a decision record.

| # | Rule |
|---|---|
| 1 | AP, monster DP, critical and back attack buffs become damage through decision 0053 |
| 2 | An attack speed buff makes the skills of the combo faster. It gives no damage bonus |
| 3 | The user can turn on the Black Spirit's Rage (BSR) buff |
| 4 | The user can turn on the class buff. It differs by class **and** spec |
| 5 | Those two are plain toggles for the whole combo: no length, no start, no cooldown. The buffs that skills of the combo apply keep their 10 s |
| 6 | The user can still say that a buff is always on, even when the combo never applies it |
| 7 | The BSR toggle is always the 100% buff |
| 8 | The same buff from two normal skills does not add up: the higher counts. BSR and the class buff add to everything, also to each other (the owner's experience, not tested) |
| 9 | Both toggles start off and are not saved with the combo. "For now": may change |
| 10 | Shai gets no BSR toggle |
| 11 | A combo may break or wait longer with BSR on, and C1's figures may change. Both are fine |

## What we know

| Fact | Source |
|---|---|
| BSR 100%: All AP +30, attack and casting speed +25%, critical rate +30%. BSR 200%: All AP +55, attack and casting speed +25%, critical rate +50%, max HP +2000 | Official, [patch notes 2024-06-05](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=7083&countryType=en-US). No later change found; check once more in A2 |
| BSR is the same for every class, **except Shai**: only critical rate +50% for 1 minute | The same notes; the owner for Shai's values |
| +30% critical rate agrees with the spec's `crit_rate` of 0.63, and 0.93 in BSR | S01 |
| Class buff of Succession Ninja, Prime: Malicious Cut: All AP +20, critical rate +30%, back, down and air damage +10%, accuracy +80; 30 s, every 180 s | `ninja-succession/skill-tooltips.json`, 4691 |
| 53 of the 58 class and spec files have at least one skill of this kind (150 to 190 s cooldown, a damage or speed buff of about 30 s). Several have two or three, such as Asura beside Malicious Cut | `skill-tooltips.json` files, counted 2026-12-23 |
| Not found that way: Awakening Kunoichi (Crimson Eclipse, 120 s), both Tamers (Absorb Heuklang, 330 s), Awakening Nova, Wukong | The same |
| Attack speed bonuses add up. Level 5 is +20% and Shadow Slash +15%: the +35% that `dps-method.md` lists. Always on besides: Shining Blade 10, Shadow of Darkness 3, Vell's Heart 5, crystals 2. So our times belong to **+55%** in all | `game-files/timing.md`, `check-ninja.md` |
| A time can be worked out for another attack speed: 29 of 35 recorded times within 2 frames or 5%, 2% off on average; without Blade Spin 21 of 22 | [Section 4 of the attack speed recordings](../docs/research/ninja-succession/practice-attack-speed-2026-12-16.md), `attack_speed_scaling.py` |
| Of the skills recorded, only Beheading the Dead has a part that attack speed does not change: 29.2 frames | The same |
| Attack speed has a limit of +150% in all | S31, `unverified` today. With BSR our Ninja is at +80% |
| "Already up when the combo starts" exists today: a tick box for each buff and the seconds it has left. Not available while Loop is on | `app-screens.md`, decision 0039 |

## Rules this plan proposes

**Damage of one use.** With no buff, a skill's damage stays what it is today, so
it can still be compared with the community sheets. Buffs only add their gain:

```
p            = min(1, skill crit bonus + crit_rate + critical rate buffs)
skill_damage = base × (1 + (crit_damage + critical damage buffs − 1) × p)
ap_gain      = net AP with the buffs / net AP without them       (0053)
back_gain    = (1 + 0.75 × (0.6 + back buffs)) / (1 + 0.75 × 0.6)
damage       = skill_damage × ap_gain × back_gain
```

`net AP` uses the player's total AP and zone; by default 2220 and Hermesia. AP
and monster DP go into the same `net AP`, so their gains are never multiplied
or added one by one. Melee AP counts only for melee skills.

**Time of one use.**

```
attack speed = 20% (level 5) + 20% (passives, Vell's Heart, crystals)
               + the highest attack speed buff of a normal skill that is up
               + 25% with BSR + the class buff's
frames       = fixed + (best_frames − fixed) × 1.55 / (1 + attack speed)
```

- `fixed` is 29.2 for the whole Beheading the Dead, and 0 for the other skills
  and for Beheading's first hit alone.
- The speed when a use starts holds for all of it. As now, a skill does not
  gain from the buff it applies itself.
- Shadow Slash's buff counts only while it is up: +40% before the first Shadow
  Slash, +55% after it. The user can set it as always on.
- Many of our times come from videos whose attack speed is not known (S06, S12);
  the spec already treats them as our baseline. If they ran at +70%, a time
  without Shadow Slash would be 1% shorter than this rule gives.

**Always on.** Each buff in the builder keeps its tick box. Ticked with no
seconds, it is up for the whole combo, in a loop too, even if no skill applies
it. The seconds stay as an extra, for a combo that starts with a buff about to
end; they are still not available in a loop.

**Cooldowns** do not get shorter. So a faster combo can reach a skill that is not
ready: its waits grow, or it breaks at a step where it did not before.

**Worked example** (`computed`), Smokescreen, base 5580, no crit bonus, 15
frames; melee AP +20 and monster DP −20 up:

| | No toggle | BSR on |
|---|---|---|
| critical | p = 0.63, × 2.13085 | p = 0.93, × 2.66935 |
| ap_gain | (2240 − 1955) / 245 = 1.1633 | AP 2270, over the cap: (2251 − 1955) / 245 = 1.2082 |
| damage | 11890.14 × 1.1633 = 13831.39 | 5580 × 2.66935 × 1.2082 = 17995.56 |
| attack speed, Shadow Slash's buff up | +55% | +80% |
| frames | 15 | 15 × 1.55 / 1.80 = 12.92 |

BSR's 30 AP and the 20 of Fatal Blow do not all count: only 30 AP fit under the
cap. That is what the old bonuses could not show.

## Part A: specs and data

One branch, `spec/dps-buffs`, one pull request: `docs(specs)!: count buffs by what they do`.

| Step | Work | Output |
|---|---|---|
| A1 | Decision record for rules 2 to 11. Rule 8 changes point 2 of 0053 for BSR and the class buff, and rule 6 changes point 8 of 0039: say so. The next free number: 0054 is taken on another branch, so 0055 | `specs/decisions/` and its index |
| A2 | One class buff for each class and spec: skill number, what it gives, source. List the candidates where there are several, and mark the choice `unverified` until the owner agrees. Check that no patch after 2024-06-05 changed BSR | `docs/research/damage/class-buffs.md`, sources |
| A3 | `fixed` and the full +55% into the timings spec. Blade Spin comes out 2 to 4 frames too short at less attack speed: mark its scaled times `estimated`, do not correct it by hand. Same mark for every time above +65%, which nobody recorded | `ninja-succession-timings.md` |
| A4 | Rewrite `dps-method.md`: formulas, constants, the attack speed row (the full total, +55%), "Back, down, air attack", "AP, monster DP, accuracy", "Self-buffs and debuffs", the worked examples (C1 and the loop) and the open questions that are answered | the spec; no old text kept |
| A5 | Data shapes, below | `research-data-files.md`, the files, `research_data.py` |

Data shapes:

| File | Change |
|---|---|
| `skills.json`, `effects` | `bonus` and `bonus_source` go. In their place `gives`: `{ "attack_speed": 0.15 }`, `{ "melee_ap": 20 }`, `{ "monster_dp": -20 }`. The codes `AS`, `AP` and `DP` stay: saved builders use them |
| `skills.json`, times | optional `fixed`, in frames: the part attack speed does not change |
| `skills.json`, skills | `type`: melee, ranged or magic |
| `docs/research/damage/buffs.json`, new | BSR, and the class buff of each class and spec, as `{ skill, name, gives, source }` |
| `docs/research/damage/zones.json`, new | name, monster reduction, cap, share over the cap, recommended total AP, source and date. Start with the 11 Edania zones: caps and reductions from S46, recommended AP from S51 and S52 |

Zones and buffs are data, so the update of 2026-12-31 changes files, not code.

## Part B: the method

One branch, `feat/dps-buffs`, after Part A is merged:
`feat!: work out DPS from what buffs do`.

- `src/data/dpsMethod.ts`: new options for the player (total AP, zone, critical
  rate), `rage` and `classBuff`. Each step also returns its attack speed. The
  step-by-step walk now needs the speed before it can work out a time, and a
  loop needs its steady state: repeat passes until starts and buffs no longer
  change, with a limit on the passes.
- The missing-data rules of 0053, point 4.
- `scripts/research/ninja_combo_search.py`, `ninja_loop_search.py` and
  `ninja_easy_search.py`: the same rules, from the same files. App and scripts
  must agree on C1 and on the loop example.
- `Buff damage bonus` off means: no damage from any buff. Attack speed still
  shortens skills, since it is time and not damage.
- Every default figure in the specs and stories changes. Work out the new ones
  by hand or with the scripts, never by copying what the app prints. Say in the
  pull request how C1's DPS moved and why.
- Tests: change those whose decided behaviour changed. Add one only for a rule
  with a worked example: the cap, one skill at two attack speeds,
  a buff that is always on, and a combo
  that breaks on a cooldown only with BSR on.

Best combos may change with attack speed and BSR. Searching for new ones is a
piece of work of its own, after this plan.

## Part C: the interface

After Part B. First mocks, approved by the owner, as `ui-workflow.md` asks. Then
one branch, `feat/builder-buffs`: `feat: set rage, class buff, AP and zone in the combo builder`.

- In Buffs: a toggle for **Black Spirit's Rage** and one for **the class buff**,
  by its real name (Malicious Cut), each with what it gives. Not shown for a
  class and spec with no known buff.
- Total AP, zone and critical rate, all optional, with what was assumed: "your
  stats", "partly estimated" or "typical player".
- The buff rows say what they give ("AP +20"), not "+4% damage". A ticked buff is
  always on; its seconds are optional and start empty. Loop no longer turns the
  tick boxes off. An entry kept from before with seconds works as it did.
- When a toggle makes a combo break or wait longer, Checks says so, as for any
  break.
- Kept in `bdo-combo:builder`, read with care: an entry saved before this has
  none of the new fields and must still open. Update `saved-data.md`.

## Part D: after the update of 2026-12-31

Follow "After the update" in `damage-formula.md`: zones, AP tables, BSR, class
buffs, skill values. Only data files should change. A new class or a changed
rule is new work.

## Not in this plan

- Classes with no `skills.json`: they have no figures today, and get none here.
- Add-ons, accuracy, down and air hits, damage over time.
- New combos, and picking the best class.
- The automatic combo builder, which will make a combo for BSR or for any other
  settings. It gets a plan of its own.

## Still to confirm

| Question | Until then |
|---|---|
| Which skill is the class buff of each class and spec, where there are several (A2) | `unverified`; the owner checks the list |
| Do BSR and class buffs really add to everything? The owner thinks so | Rule 8. A2 looks for their groups in the sheet S42 |
| The class buff lasts 30 s of every 180 s | The toggle shows it as always on, and its text gives the 30 s |

## Done when

- [ ] No placeholder bonus is left in the specs, the data or the code.
- [ ] A skill's damage with no buff is the same as before.
- [ ] An attack speed buff changes times and never damage directly.
- [ ] Any buff can be set as always on, in a loop too.
- [ ] BSR and the class buff can be turned on, and apply to every step.
- [ ] The app and the scripts give the same figures for C1 and the loop example.
- [ ] Zone and buff values live in data files only.
- [ ] A builder saved before this still opens.
