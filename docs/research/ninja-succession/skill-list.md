# Succession Ninja: complete skill list against the combos

Checked: 2026-12-15. Region: NA/EU (BDO Codex `us` locale, S04). Patch:
live as of 2026-12-15.

Source: the Codex Ninja skill list
(`https://bdocodex.com/query.php?a=skills&type=ninja&l=us`, 339 rows, 177
names with ranks merged) and each skill's page
`https://bdocodex.com/us/skill/<codex_id>/`, read 2026-12-15. The list does
not mark which skills Succession can use; Awakening skills (sura katana
skills, Flow: Execution, Seamless and so on), Black Spirit's Rage versions,
passives, buffs from items and lower ranks are left out below. Values are
tooltip PvE values at the listed rank.

## Damaging skills not in any combo

`in_tool` = pickable in the combo builder. The combos and loops use the 18
damaging skills of Table 1 in `skills.md` that have a measured time.

| codex_id | skill | input | base_pct_total | cooldown_s | why it is not in the combos |
|---|---|---|---|---|---|
| 5322 | Succession: Ankle Cutter (through Absolute: Ankle Cutter 3112) | Shift + LMB, RMB for extra attacks | 19192 | 7 (Absolute page) | No measured time; sheet only (54 frames, S01) |
| 5321 | Succession: Crescent Slash (through Absolute: Crescent Slash 3113) | S + LMB, RMB for extra attacks | 19266 | 7 (Absolute page) | No measured time; sheet only (78 frames) |
| 4039 | Ghost Slash | LMB during Shadow Stomp or Smokescreen | 8316 | 9 | No measured time; sheet only (20 frames). Comes out of Shadow Stomp and Smokescreen, so it would be a link in those strings |
| 3116 | Absolute: Shadow Clone | quick slot | 6340 | 10 | No measured time; sheet only (29 frames) |
| 3117 | Absolute: Ghost Greeting | Shift + W + LMB | 3270 | 9 | Treated as a movement skill, damage not counted (user, 2026-12-15). No measured time; sheet only (12 frames). S12 dropped it as an opener: "no real damage". Black Moonlight, Beheading and Shadow Stomp fast cast after it (S17) |
| 3562 | Godslayer: Force Palm (common skill, Lv. 60, quest reward, added 2026-10-08) | quick slot | 50667 (16889 x1 + 16889 x2) | not on the page | No time and no cooldown known. Not affected by attack speed. Largest single damage after Black Spirit's Rage; worth measuring |
| 3129 | Absolute: Boss Slaughter | Shift + F | 3956 | 9 | Treated as a movement skill in the combo builder, damage not counted (it sits in the movement column of the user's layout, 2026-12-15). No time. Low damage; Alert Stance follows it |
| 3107 | Absolute: Death's Descent | E | 3724 | 15 | Grapple; no time; not affected by attack speed |
| 3118 | Absolute: Ground Thrust | S + F after a double jump | 4500 | 9 | Needs a double jump; no time |
| 3105 | Absolute: Throwing Kick | F (quick slot only once Cut Throat is learned) | 3240 | 5 | No time; low damage |
| 3106 | Absolute: Floor Sweeping | S + F | 1120 | 5 | No time; low damage; S17 calls it useless before Shadow Stomp |
| 945 | Flow: Kick Down | F during Sky Stepping | 953 plus Throwing Kick x2 | 10 | Needs a jump; no time |
| 2812 | Illusion of Restraint | Shift + Z | 11924 | 24 | Sheet only (51 frames); tooltip and sheet disagree on damage (`skills.md`) |
| 704 | Ninjutsu: Shackles IV | quick slot | 4800 | 24 | Sheet only (83 frames); damage disagrees |
| 3102 | Absolute: Wind Slash | LMB | 1582 per hit | none | Basic attack; no time |
| 3103, 3104 | Absolute: Kunai Throw, Absolute: Shuriken Throw | RMB with the throwing weapon equipped | 662, 822 | none | Need the kunai or shuriken equipped |
| 4729, 4733 | Black Spirit: Prime: Blade Spin IV, Black Spirit: Prime: Beheading the Dead IV | automatic at 100% / 200% rage | unverified, 134871 | rage | Rage skills; S12 says to absorb rage and not use the 100% skill |

Not damaging, for completeness: Prime: Malicious Cut (W + C, 180 s; All AP
+20, Critical Hit Rate +30%, Back/Air/Down Attack +10% for 30 s; a buff
before a combo), Absolute: Brace (WP), Target Chase (S + Q, 20 s, sprint),
Kunai: Paralysis, Emergency Escape.

## Movement skills

| codex_id | skill | input | cooldown_s | protection | other effects | sources on cancels |
|---|---|---|---|---|---|---|
| 920 | Ghost Step III | Shift + A, D or S; W W or W + F | 1 | invincible | collision only moving forward; Stamina 200 | Cancels slow cast Beheading (S17) and Dark Frenzy before the explosion (S17); Shadow Stomp and Crescent Slash fast cast after it (S17); cancels Fox Claw and Shadow Stomp (user, 2026-12-15). S17: what Ghost Step cancels, Smokescreen, Malice and Evasive Malice almost always cancel too |
| 6797 | Alert Stance | LMB or RMB after Smokescreen or Evasive Malice (forward), after Boss Slaughter, Cut Throat, Black Moonlight or Beheading (backward); needs one of these before it (user, 2026-12-15). The tooltip also lists W + RMB | none | SA then FG | Stamina 120; no collision (S17) | The only cancel of a fast cast Beheading (S17); Black Moonlight, Beheading and Shadow Stomp fast cast after it (S17) |
| 1684 | Ninja Step III | W + RMB | 6 | invincible while moving | no collision; Stamina 200 | None found. W + RMB gives Ninja Step in Succession (user, 2026-12-15), although Alert Stance's tooltip also lists W + RMB |
| 700 | Ninjutsu: Block Jump | Shift + Q | 18 | invincible while concealed | Melee AP +6 for 10 s; stiffness after moving behind or backward; Succession: Block Jump (5323) is a passive upgrade with no listed numbers | None found. Flow: Block Jump (2108, Melee AP +20) is Awakening only |
| 1701 / 2080 | Ninjutsu: Concealment / Succession: Ninjutsu: Concealment | Space after Smokescreen; W + Shift to sprint while concealed | 20 | invincible while concealed | 5 s in Succession, not broken by hits; Heart Aiming can start from it (Space) | Fox Claw cannot follow it (S17) |
| 921 | Flow: Sky Stepping | A/D/S + Space, W + Space while jumping | none | none | Movement Speed +10% for 10 s; Ghost Step usable during it | Needed for Ground Thrust and Kick Down |

No source gives frames for any movement skill: not S01, not S18, and our
footage only timed skills on the tracker. S12 lists Ghost Step, Ninja
Step, Block Jump and Concealment as skills to avoid in a pull because they
deal no damage; S15 avoids Ghost Step; S06 and S15 reposition with damaging
skills instead (Cut Throat, Moon Dive, Decapitation, sideways Evasive
Malice, backward Shadow Stomp, Shuriken Flight's RMB flow).

S13's unidentified 6 s and 20 s tracker icons (`freestyle.md`) match the
cooldowns of Ninja Step (6 s) and Concealment or Target Chase (20 s); not
confirmed.
