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

2026-12-23. Step A1 writes the last four into a decision record.

| # | Rule |
|---|---|
| 1 | AP, monster DP, critical and back attack buffs become damage through decision 0053 |
| 2 | An attack speed buff makes the skills of the combo faster. It gives no damage bonus |
| 3 | The user can turn on the Black Spirit's Rage (BSR) buff |
| 4 | The user can turn on the class buff. It differs by class **and** spec |
| 5 | Those two are plain toggles for the whole combo: no length, no start, no cooldown. The buffs that skills of the combo apply keep their 10 s |

## What we know

| Fact | Source |
|---|---|
| BSR 100%: All AP +30, attack and casting speed +25%, critical rate +30%. BSR 200%: All AP +55, attack and casting speed +25%, critical rate +50%, max HP +2000 | Official, [patch notes 2024-06-05](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=7083&countryType=en-US). No later change found; check once more in A2 |
| BSR is the same for every class, **except Shai**, whose 100% version is for other players | The same notes |
| +30% critical rate agrees with the spec's `crit_rate` of 0.63, and 0.93 in BSR | S01 |
| Class buff of Succession Ninja, Prime: Malicious Cut: All AP +20, critical rate +30%, back, down and air damage +10%, accuracy +80; 30 s, every 180 s | `ninja-succession/skill-tooltips.json`, 4691 |
| 53 of the 58 class and spec files have at least one skill of this kind (150 to 190 s cooldown, a damage or speed buff of about 30 s). Several have two or three, such as Asura beside Malicious Cut | `skill-tooltips.json` files, counted 2026-12-23 |
| Not found that way: Awakening Kunoichi (Crimson Eclipse, 120 s), both Tamers (Absorb Heuklang, 330 s), Awakening Nova, Wukong | The same |
| Attack speed bonuses add up: level 5 is +20%, Shadow Slash +15%. Together they are the +35% our times were measured at | `game-files/timing.md`; `dps-method.md` |
| Time = file frames / 30 / (speed × (1 + attack speed)). Some pieces ignore attack speed, so dividing a whole skill is wrong for some | `game-files/timing.md` |
| Times from the game's files are allowed for Ninja (48 of 53 recordings within the limit) | Decision 0049 |
| Recordings at other speeds to check against: +15% to +45% | S22, S23, S24 |

## Rules this plan proposes

The defaults below hold unless the owner says otherwise. Questions for the
owner are at the end.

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
attack speed = 20% (level 5) + 15% while Shadow Slash's or Ghost Claw's buff
               is up + 25% with BSR + the class buff's
```

- The speed when a use starts holds for all of it. As now, a skill does not
  gain from the buff it applies itself.
- Shadow Slash's buff is **no longer always up**. Before the first Shadow Slash
  a combo runs at +20%, unless attack speed is set as already up.
- Each time in `skills.json` gets the part that attack speed does not change:
  `frames at s = fixed + (best_frames − fixed) × 1.35 / (1 + s)`. `fixed` is
  worked out from the game's files at two speeds. A time the files do not
  explain gets `fixed` 0 and is labelled `estimated`.
- Cooldowns do not get shorter. So a faster combo can reach a skill that is not
  ready: its waits grow, or it breaks at a step where it did not before.

**Worked example** (`computed`), Smokescreen, base 5580, no crit bonus, 15
frames; melee AP +20 and monster DP −20 up:

| | No toggle | BSR on |
|---|---|---|
| critical | p = 0.63, × 2.13085 | p = 0.93, × 2.66935 |
| ap_gain | (2240 − 1955) / 245 = 1.1633 | AP 2270, over the cap: (2251 − 1955) / 245 = 1.2082 |
| damage | 11890.14 × 1.1633 = 13831.39 | 5580 × 2.66935 × 1.2082 = 17995.56 |
| attack speed, Shadow Slash's buff up | +35% | +60% |
| frames, if nothing is fixed | 15 | 12.66 |

BSR's 30 AP and the 20 of Fatal Blow do not all count: only 30 AP fit under the
cap. That is what the old bonuses could not show.

## Part A: specs and data

One branch, `spec/dps-buffs`, one pull request: `docs(specs)!: count buffs by what they do`.

| Step | Work | Output |
|---|---|---|
| A1 | Decision record for rules 2 to 5, with the owner's answers to the questions below. The next free number: 0054 is taken on another branch, so 0055 | `specs/decisions/` and its index |
| A2 | One class buff for each class and spec: skill number, what it gives, source. List the candidates where there are several, and mark the choice `unverified` until the owner agrees. Check that no patch after 2024-06-05 changed BSR | `docs/research/damage/class-buffs.md`, sources |
| A3 | The part of each Ninja time that attack speed does not change, from the game-file data already in the repository. Check the result against S22, S23 and S24 with the limit of decision 0049: 2 frames or 5%, for 90% of the times. Report every miss | a script in `scripts/research/`, a table in `docs/research/ninja-succession/` |
| A4 | Rewrite `dps-method.md`: formulas, constants, the attack speed row, "Back, down, air attack", "AP, monster DP, accuracy", "Self-buffs and debuffs", the worked examples (C1 and the loop) and the open questions that are answered | the spec; no old text kept |
| A5 | Data shapes, below | `research-data-files.md`, the files, `research_data.py` |

If A3 fails its limit, stop and show the owner the misses before Part B.

Data shapes:

| File | Change |
|---|---|
| `skills.json`, `effects` | `bonus` and `bonus_source` go. In their place `gives`: `{ "attack_speed": 0.15 }`, `{ "melee_ap": 20 }`, `{ "monster_dp": -20 }`. The codes `AS`, `AP` and `DP` stay: saved builders use them |
| `skills.json`, times | optional `fixed`, in frames |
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
  with a worked example: the cap, one skill at two attack speeds, and a combo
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
- The buff rows say what they give ("AP +20"), not "+4% damage".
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

## Questions for the owner

| # | Question | Default |
|---|---|---|
| 1 | Is the BSR toggle the 100% or the 200% buff? | 100% |
| 2 | Does a class buff stack with the same kind of buff from a normal skill: Kunoichi's attack speed +20% with a skill's +15%? | By 0053, two skills do not stack, the higher counts. "Melee AP" and "All AP" are different kinds and add up. BSR always adds. A2 looks for each buff's group in the sheet S42 |
| 3 | Do both toggles start off, and stay with the builder instead of the saved combo? | Yes to both: ready-made combos keep one common baseline |
| 4 | Shai's BSR | No toggle for Shai |

## Done when

- [ ] No placeholder bonus is left in the specs, the data or the code.
- [ ] A skill's damage with no buff is the same as before.
- [ ] An attack speed buff changes times and never damage directly.
- [ ] BSR and the class buff can be turned on, and apply to every step.
- [ ] The app and the scripts give the same figures for C1 and the loop example.
- [ ] Zone and buff values live in data files only.
- [ ] A builder saved before this still opens.
