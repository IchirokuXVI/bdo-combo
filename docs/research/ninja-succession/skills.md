# Succession Ninja: skill data

Checked: 2026-12-14; Table 3 added 2026-12-15; 18 rows of Table 1 checked
again 2026-12-18. Region: NA/EU. Mode: PvE.
Patch: live as of 2026-12-18 (Table 1, those 18 rows), 2026-12-14 (the rest). Newest Ninja entry in the Class Hub change log
is 2026-11-12 (source S02).

Two tables. Table 1 is what the game tooltip says about each skill (source
S04, BDO Codex, `us` locale). Table 2 is how long each skill takes and how
much it deals under the community sheet's assumptions (source S01, Quiw's
sheet). Source ids are in [`../sources.md`](../sources.md). Terms are in
[`../../../specs/glossary.md`](../../../specs/glossary.md).

## Table 1: tooltip data

- `input`: guide notation (W/A/S/D). The tooltip prints arrows; ↑ ← ↓ → are
  W A S D. `quick slot` means the tooltip lists no key.
- `base_pct_total`: sum of `percent × hits` from the tooltip, PvE.
- `crit_bonus_pct`: the skill's own Critical Hit Rate bonus.
- `cooldown_s`: tooltip cooldown at the listed rank, seconds.
- Protection: SA super armor, FG forward guard, INV invincible.
- Every row: source S04, checked 2026-12-14, page
  `https://bdocodex.com/us/skill/<codex_id>/`.
- Read again on 2026-12-18, after the 2026-12-17 patch: hits, crit bonus,
  cooldown and timed effects of the 18 skills the combos use (ids 4711, 4723,
  6796, 4704, 4707, 2078, 4721, 4715, 2756, 2811, 4720, 4038, 4719, 4724,
  4722, 3111, 4725, 4701). All as below; nothing changed.

| codex_id | skill | input | hits | base_pct_total | crit_bonus_pct | cooldown_s | protection | effects | cost |
|---|---|---|---|---|---|---|---|---|---|
| 4711 | Prime: Shuriken Malice IV | Q | 4590% x2 | 9180 | 100 | 4 | none listed | Recover 50 WP per hit; Stiffness | MP 15 |
| 4723 | Prime: Evasive Shuriken Malice | A + Q or D + Q (lateral); W + Q (forward) | 4590% x2 | 9180 | 100 | 7 | none listed | Recover 50 WP per hit; Stiffness | Stamina 100, MP 20 |
| 6796 | Prime: Heart Aiming | LMB + RMB after Shadow Slash; Space while concealed | 7836% x2 | 15672 | 100 | 10 | none listed | All Evasion -24 for 10 s on hits; Stun | none listed |
| 4704 | Prime: Black Moonlight III | Shift + C | 2535% x1 + 8449% x3 | 27882 | 50 | 10 | none listed | Floating; Stiffness; Down Attack | MP 50 |
| 4707 | Prime: Blade Spin III | quick slot | 9614% x2 + 3606% x2 | 26440 | 100 (PvE only) | 10 | SA during the skill | Down Attack Extra Damage +10% for 10 s; Floating; Air Attack; Down Attack; Down Smash | MP 60 |
| 2078 | Covert: Cut Throat | F | 6330% x2 | 12660 | 100 | 7 | SA during the skill | Down Attack | Stamina 150 |
| 4721 | Prime: Fatal Blow | LMB + RMB (in place); W + LMB + RMB (dash) | 3664% x2 | 7328 | 100 | 6 | INV while concealed | Melee AP +20 for 10 s (not on cooldown); Stiffness; Air Attack; damage reduced during cooldown | MP 30 |
| 952 | Flow: Fatal Blow Combo | hold LMB or RMB after Fatal Blow | applies Fatal Blow's damage | 7328 | 100 | 6 | none listed | applies Fatal Blow's effects | none listed |
| 4715 | Prime: Shuriken Flight IV | S + Q, then LMB (forward) or RMB (backward) for extra attacks | 7930% x2 + 5664% x2 | 27188 | 50 (PvE only) | 7 | SA during extra attacks | Recover 255 HP per hit; Floating; Air Attack; Down Attack | MP 15 |
| 2756 | Shuriken: Moon Dive | Shift + X | 9333% x2 | 18666 | 50 | 12 | INV while concealed | Melee AP +20 for 10 s; Pull; Spin; Floating; Air Attack | Stamina 200 |
| 2811 | Ninjutsu: Decapitation | Shift + Z | 5380% x2 + 5380% x3 | 26900 | 100 | 12 | INV while concealed; SA during extra attacks | All Damage Reduction -20 for 10 s on hits; Stiffness | MP 50 |
| 4720 | Prime: Fox Claw | Shift + RMB; then LMB or Shift + C for Black Moonlight; RMB or Shift + E for Beheading the Dead | attack 1: 1957% x2; attack 2: 3915% x4 | 19574 (attack 2 only: 15660) | 50 (PvE only, not on cooldown) | 6 | none listed | Recover 133 HP per hit; Floating; Stiffness; Air Attack; Down Attack; damage reduced during cooldown | MP 35 |
| 4038 | Ghost Claw | quick slot | attack 1: 3140% x2; attacks 2 and 3: 4711% x2 each | 25124 | 75 | 12 | none listed | Attack Speed +15% for 10 s; Down Attack | MP 50 |
| 4719 | Prime: Beheading the Dead IV | Shift + E | 6804% x2 + 6804% x2 | 27216 | 100 | 10 | INV while concealed | Recover 75 WP per hit; All Damage Reduction -20 for 10 s on hits; Stun; Down Attack | MP 45 |
| 4724 | Prime: Red Rain | S + RMB | 2275% x1 + 5689% x4 + 4801% x1 | 29832 | 100 (PvE only) | 8 | SA during the skill | Recover 152 HP per hit; All Damage Reduction -20 for 10 s on hits; Floating; Down Attack; Air Attack | MP 40 |
| 4722 | Prime: Smokescreen | Space during certain skills; quick slot | 5580% x1 | 5580 | 0 | 10 | SA when using the skill; FG in Alert Stance | Stun | MP 30 |
| 3111 | Absolute: Shadow Stomp | S + E | 4628% x2 | 9256 | 0 | 6 | FG then SA | Floating; Air Attack | MP 40 |
| 4039 | Ghost Slash | LMB during Shadow Stomp or Smokescreen; quick slot | 4158% x2 | 8316 | 0 | 9 | INV at the start | Recover 100 HP per hit; Floating; Air Attack | Stamina 150 |
| 4725 | Prime: Dark Frenzy | S + C; hold S + RMB after Red Rain | 4174% x3 + 3653% x4 + 4174% x1 | 31308 | 50 | 7 | FG | Recover 150 HP per hit; Pull; Stun; Down Attack | MP 45 |
| 4701 | Prime: Shadow Slash III | A + LMB or D + LMB | 3508% x1, max 2 hits | 3508 (1 hit), 7016 (2 hits) | 0 | 3 | SA (not on cooldown) | Recover 60 WP per hit; Attack Speed +15% for 10 s | Stamina 150 |
| 5322 | Succession: Ankle Cutter | Shift + LMB (S02), RMB for extra attacks | 864% x2 + 8732% x2 | 19192 | 100 | unverified | FG (not on cooldown); SA during extra attacks | All Damage Reduction -20 for 5 s on hits; Bound; Down Attack | unverified |
| 5321 | Succession: Crescent Slash | S + LMB (S02), RMB for extra attacks | 825% x2 + 8808% x2 | 19266 | 50 on extra attacks (PvE only) | unverified | SA during extra attacks | Floating; Air Attack; Down Attack; damage reduced during cooldown | unverified |
| 3116 | Absolute: Shadow Clone | quick slot | 3170% x2 | 6340 | 100 | 10 | none listed | Recover 100 HP per hit; Down Smash; Air Smash | MP 25 |
| 3117 | Absolute: Ghost Greeting | Shift + W + LMB | 1635% x2 | 3270 | 0 | 9 | INV while concealed (not on cooldown) | Attack Speed +5% for 10 s on hits; Floating; damage reduced during cooldown | MP 20 |
| 2812 | Illusion of Restraint | Shift + Z | 2981% x4 | 11924 | 100 | 24 | FG during the skill; INV while moving | Movement Speed -15% for 5 s; Stiffness | MP 38 |
| 704 | Ninjutsu: Shackles IV | quick slot | 1600% x3 | 4800 | 100 | 24 | none listed | Movement Speed -20% for 5 s; Stun | MP 35 |
| 4729 | Black Spirit: Prime: Blade Spin IV | automatic with Blade Spin at 100% Black Spirit's Rage | unverified (page shows no damage lines) | unverified | unverified | unverified | unverified | unverified | Rage 100% |
| 4733 | Black Spirit: Prime: Beheading the Dead IV | automatic with Beheading the Dead at 200% Black Spirit's Rage | 12261% x3 + 12261% x3 + 12261% x5 | 134871 | 100 | 1200 | INV while concealed; SA on attacks | All AP +55, Attack Speed +25%, Critical Hit Rate +50% for 60 s | Rage 200% |

### Buff skills and passives

| codex_id | skill | input | cooldown_s | effect |
|---|---|---|---|---|
| 4691 | Prime: Malicious Cut | W + C | 180 | All AP +20, All Accuracy +80, Critical Hit Rate +30%, Back / Air / Down Attack Extra Damage +10%, all for 30 s; SA during the skill |
| 4693 | Prime: Shadow Blade | passive | none | Poison 140 damage 3 times over 6 s on listed melee skill hits; 420 while Malicious Cut is active |
| 4690 | Succession: Shadow of Darkness | passive | none | Attack Speed +3% (tooltip) |

### Where the tooltip and the sheet disagree

| skill | tooltip base (S04) | sheet base (S01) | chosen | reason |
|---|---|---|---|---|
| Prime: Shuriken Malice, not cancelled (T18) | 9180 | 8346 | 9180 | The sheet's own cancelled-Malice and Evasive rows use 9180. Row T18 kept the value from the older `pre-28/8/25` tab. |
| Prime: Beheading the Dead, no flow (T26) | 27216 | 25920 | 27216 | Same pattern: the flow row T16 uses 27216, T26 kept the older value. |
| Illusion of Restraint (T40) | 11924 | 5962 | unverified | Sheet counts 2 of the 4 hits. No reason stated. Not used in any combo. |
| Ninjutsu: Shackles (T41) | 4800 | 6672 | unverified | No explanation found. Not used in any combo. |
| Class attack speed passive | +3% (Shadow of Darkness tooltip) | 13% | unverified | The sheet may sum several passives. The 2026-08-06 patch moved an Attack Speed bonus onto this passive (S02). |

The other 22 damaging rows match exactly.

## Table 2: timing and damage per use

Source S01, tab `28/8/25`, read 2026-12-14. One row per way of using a skill,
because the time a skill takes depends on what comes before or after it.

- `variant`: the sheet's label, unchanged. `X - Cancel` means the skill is
  cut short by X used next. `X -> Flow` means the skill was entered from X.
  `Flow -> X` means the skill is followed by a flow into X.
- `crit_rate_used_pct`: chance to crit the sheet applies (see
  `specs/dps-method.md`).
- `total_damage`: `base × (1 + 1.795 × crit_rate_used)`, unit `%`.
- `frames`: animation length at 60 frames per second, outside Black Spirit's
  Rage. How obtained: `published` by the sheet; the sheet says its timings
  were copied from another sheet by the same author, which could not be
  opened (S05).
- `dps_pct_s`: `total_damage / (frames / 60)`.
- `bsr_*`: the same under the sheet's Black Spirit's Rage assumptions.

| id | variant | sheet_input | base_pct_total | crit_bonus_pct | crit_rate_used_pct | total_damage | frames | dps_pct_s | bsr_total_damage | bsr_frames | bsr_dps_pct_s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| T01 | P: Shuriken Malice (Evasive Malice Cancel) | Q | 9180 | 100 | 100 | 25658.1 | 3 | 513162.00 | 25658.1 | 2 | 769743.00 |
| T02 | P: Heart Aiming (Malice / Fatal Blow - Cancel) | LMB+RMB | 15672 | 100 | 100 | 43803.24 | 11 | 238926.76 | 43803.24 | 10 | 262819.44 |
| T03 | P: Black Moonlight (Fox-Claw -> Flow) | shift+C | 27882 | 50 | 100 | 77930.19 | 29 | 161234.88 | 77930.19 | 27 | 173178.20 |
| T04 | P: Black Moonlight (Malice - Cancel) | shift+C | 27882 | 50 | 100 | 77930.19 | 29 | 161234.88 | 77930.19 | 27 | 173178.20 |
| T05 | P: Black Moonlight (Decap / Moon Dive -> Flow) | shift+C | 27882 | 50 | 100 | 77930.19 | 34 | 137523.86 | 77930.19 | 32 | 146119.11 |
| T06 | P: Blade Spin | hotbar | 26440 | 100 | 100 | 73899.8 | 33 | 134363.27 | 73899.8 | 38 | 116683.89 |
| T07 | Covert: Cut Throat (70% hit ratio?) | F | 12660 | 100 | 100 | 35384.7 | 17 | 124887.18 | 35384.7 | 16 | 132692.63 |
| T08 | P: Heart Aiming | LMB+RMB | 15672 | 100 | 100 | 43803.24 | 24 | 109508.10 | 43803.24 | 22 | 119463.38 |
| T09 | Fatal Blow (Flows -> Most skills) | (w) RMB + LMB | 7328 | 100 | 100 | 20481.76 | 12 | 102408.80 | 20481.76 | 11 | 111718.69 |
| T10 | P: Shuriken Flight | S+Q | 27188 | 50 | 100 | 75990.46 | 47 | 97009.10 | 75990.46 | 44 | 103623.35 |
| T11 | Shuriken: Moon Dive (Smoke / Cut Throat Cancel) | shift+X | 18666 | 50 | 100 | 52171.47 | 34 | 92067.30 | 52171.47 | 32 | 97821.51 |
| T12 | Ninjutsu: Decapitation (Moon Dive / Malice / Cut Throat / Smoke Cancel) | shift+Z | 26900 | 100 | 100 | 75185.5 | 50 | 90222.60 | 75185.5 | 47 | 95981.49 |
| T13 | P: Black Moonlight | shift+C | 27882 | 50 | 100 | 77930.19 | 53 | 88222.86 | 77930.19 | 49 | 95424.72 |
| T14 | P. Fox Claw (attack 2) (Has On-Cooldown Option) | shift+RMB | 15660 | 50 | 100 | 43769.7 | 30 | 87539.40 | 43769.7 | 28 | 93792.21 |
| T15 | Ghost Claw (Entire Animation) | hotbar | 25124 | 75 | 100 | 70221.58 | 50 | 84265.90 | 70221.58 | 47 | 89644.57 |
| T16 | P: Beheading the Dead (Fox Claw / Moon Dive / Decap -> Flow) | shift+E | 27216 | 100 | 100 | 76068.72 | 59 | 77358.02 | 76068.72 | 55 | 82984.06 |
| T17 | P: Evasive Shuriken Malice | A/D+Q | 9180 | 100 | 100 | 25658.1 | 20 | 76974.30 | 25658.1 | 18 | 85527.00 |
| T18 | P: Shuriken Malice | Q | 8346 | 100 | 100 | 23327.07 | 19 | 73664.43 | 23327.07 | 17 | 82330.84 |
| T19 | Fatal Blow Combo (Fatal Blow -> Flow) | LMB / RMB | 7328 | 100 | 100 | 20481.76 | 17 | 72288.56 | 20481.76 | 16 | 76806.60 |
| T20 | Ninjutsu: Decapitation (Flow -> Beheading / Moonlight) | shift+Z | 26900 | 100 | 100 | 75185.5 | 63 | 71605.24 | 75185.5 | 59 | 76459.83 |
| T21 | Shuriken: Moon Dive (Flow -> Beheading / Moonlight) | shift+X | 18666 | 50 | 100 | 52171.47 | 44 | 71142.91 | 52171.47 | 41 | 76348.49 |
| T22 | P: Red Rain | S+RMB | 29832 | 100 | 100 | 83380.44 | 75 | 66704.35 | 83380.44 | 70 | 71468.95 |
| T23 | P: Smokescreen | space | 5580 | 0 | 63 | 11890.143 | 11 | 64855.33 | 14894.973 | 10 | 89369.84 |
| T24 | Shuriken: Moon Dive | shift+X | 18666 | 50 | 100 | 52171.47 | 51 | 61378.20 | 52171.47 | 48 | 65214.34 |
| T25 | P: Ankle Cutter | shift+LMB | 19192 | 100 | 100 | 53641.64 | 54 | 59601.82 | 53641.64 | 50 | 64369.97 |
| T26 | P: Beheading the Dead (No Flow) | shift+E | 25920 | 100 | 100 | 72446.4 | 75 | 57957.12 | 72446.4 | 70 | 62096.91 |
| T27 | A: Shadow Stomp | S+E | 9256 | 0 | 63 | 19723.1476 | 21 | 56351.85 | 24707.5036 | 19 | 78023.70 |
| T28 | Ghost Slash | hotbar | 8316 | 0 | 63 | 17720.1486 | 20 | 53160.45 | 22198.3146 | 18 | 73994.38 |
| T29 | P. Dark Frenzy (no explosion) | S+C | 31308 | 50 | 100 | 87505.86 | 110 | 47730.47 | 87505.86 | 103 | 50974.29 |
| T30 | Ninjutsu: Decapitation (No Cancel) | shift+Z | 26900 | 100 | 100 | 75185.5 | 95 | 47485.58 | 75185.5 | 89 | 50686.85 |
| T31 | P: Shadow Slash (1 Hit, most of time) | A/D+LMB | 3508 | 0 | 63 | 7475.0218 | 10 | 44850.13 | 9364.0798 | 9 | 62427.20 |
| T32 | P. Dark Frenzy | S+C | 31308 | 50 | 100 | 87505.86 | 126 | 41669.46 | 87505.86 | 118 | 44494.51 |
| T33 | P: Crescent Slash | s+LMB | 19266 | 50 | 100 | 53848.47 | 78 | 41421.90 | 53848.47 | 73 | 44259.02 |
| T34 | BSR: Blade Spin | hotbar | 69998 | 100 | 100 | 195644.41 | 291 | 40339.05 | 195644.41 | 291 | 40339.05 |
| T35 | P. Fox Claw (attack 2) (cooldown) | shift+RMB | 9396 | 0 | 63 | 20021.4666 | 30 | 40042.93 | 25081.2126 | 28 | 53745.46 |
| T36 | A: Shadow Clone | hotbar | 6340 | 100 | 100 | 17720.3 | 29 | 36662.69 | 17720.3 | 27 | 39378.44 |
| T37 | A: Ghost Greeting | shift + lmb | 3270 | 0 | 63 | 6967.8795 | 12 | 34839.40 | 8728.7745 | 11 | 47611.50 |
| T38 | Ghost Claw (Early - Cancel) | hotbar | 6280 | 75 | 100 | 17552.6 | 33 | 31913.82 | 17552.6 | 31 | 33972.77 |
| T39 | P: Shadow Slash (2 Hits, if you let animation finish and stay on target) | A/D+LMB | 7016 | 0 | 63 | 14950.0436 | 37 | 24243.31 | 18728.1596 | 34 | 33049.69 |
| T40 | Illusion of Restraint | shift+Z | 5962 | 100 | 100 | 16663.79 | 51 | 19604.46 | 16663.79 | 48 | 20829.74 |
| T41 | A: Shackles | hotbar | 6672 | 100 | 100 | 18648.24 | 83 | 13480.66 | 18648.24 | 78 | 14344.80 |

## Table 3: second sheet, shared pre-awakening skills

Source: S18 (McPero, "Awk Ninja DPS", tab `9/7/26`), read 2026-12-15. An
Awakening Ninja sheet in S01's template; it states 37% recording attack
speed and a 10% class passive (S01 states 13%). Its own timing source is
deleted, so its method is unknown. Frames at 60 fps; both sheets predate
the 2026-08-06 and 2026-10-08 patches (`patches.md`).

| skill | s18_frames | s18_frames_bsr | s18_total_damage | s01_frames | s01_frames_bsr | differs |
|---|---|---|---|---|---|---|
| Ghost Slash | 19 | 17 | 21451.95 | 20 | 18 | yes |
| Shadow Clone | 29 | 27 | 17720.3 | 29 | 27 | no |
| Ghost Claw (no qualifier) | 33 | 31 | 43887.09 | 33 (early cancel) / 50 (full) | 31 / 47 | unclear: frames match S01's early cancel, damage is 2.5× it |
| Cut Throat | 18 | 16 | 35384.7 | 17 | 16 | yes |
| Moon Dive | 53 | 49 | 52171.47 | 51 | 48 | yes |
| Decapitation | 92 | 86 | 75185.5 | 95 | 89 | yes |
| Illusion of Restraint | 49 | 46 | 33327.58 | 51 | 48 | yes; S18 damage is double S01's |
| Shadow Stomp | 21 | 19 | 19723.15 | 21 | 19 | no |
| Heart Aiming (cancelled) | 11 | 10 | 14802.32 | 11 | 10 | no |
| Blade Spin | 32 | 30 | 20336.83 | 33 | 38 | yes |
| Shuriken Malice | 18 | 16 | 11235.9 | 19 | 17 | yes |

S18 has no row for Ankle Cutter, Crescent Slash, Ghost Greeting or Dark
Frenzy. S01's tab `pre-28/8/25` has the same frames as `28/8/25` for every
skill except Smokescreen (14 to 11); only damage changed, matching the
2025-08-28 damage patch.

## Open questions

- Cooldowns of Succession: Ankle Cutter and Succession: Crescent Slash. The
  Succession pages list none; they are triggered through the Absolute skill.
- Damage and timing of Black Spirit: Prime: Blade Spin IV. The sheet gives
  base 69998 and 291 frames; the database page shows no damage lines.
- Time taken by the first hit of Beheading the Dead when cancelled with
  Malice. Used as step 1 of combo B1; no source gives it.
- Which following skills cancel Heart Aiming early. The sheet names Malice
  and Fatal Blow; combo B1 follows it with Evasive Shuriken Malice.
- How much damage each skill loses when used during its cooldown. Only Fox
  Claw has a sheet row (9396 base, 60% of 15660).
