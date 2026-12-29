# Kunoichi Succession: mechanics and combos

Checked: 2026-12-27, Assassin's Mark 2026-12-29. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Ninjutsu: Ghost, Soul and Spirit

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Ghost: 4650, 4660, 4661. Soul: 4640, 4654, 4659. Spirit: 4643, 4646, 4662. One use off cooldown gives its jutsu; a use on cooldown gives none (the owner, 2026-12-26). No hit is needed: 4662 Prime: Shadow Explosion gives Spirit even when Ghost Step cancels it at frame 1 (the owner, 2026-12-26). The files agree: buff 692 of 4662 is not among those its attacks give, and its first way out has 0 hits |
| most, and how long | one of each; 30 s each, started again by using a skill that gives it (the owner, 2026-12-26) |
| what it changes | 4663 Prime: Danse Macabre: 7484% x2 in place of 5152% x2, and a longer reach. 4664 Prime: Wheel of Wrath: 4032% x2 and 10478% x2 in place of 3368% x2 and 3368% x2 |
| used up or runs out | 4663 and 4664 end all three at once; 4664 also when it is used on cooldown, and the added damage is then the same (the owner, 2026-12-26). 4663 cannot be used on cooldown (the owner, 2026-12-27; the files below). Or they run out after 30 s. So the combo of the class is: fill the three, then Wheel of Wrath at once |
| when it does not work | both ask for all three at once, else the plain attack comes and nothing is used up (4663 by the files, 4664 by the owner, 2026-12-26). The tooltip of 4629 says a jutsu and its release are lost while the skill that gives it is on cooldown |
| what the app does | the release with all three up, also of 4664 on cooldown, since 2026-12-28. Before: the plain attacks only |
| source of each value | tooltips of 4629, 4663, 4664; buffs 18679, 18680, 18681 in groups 690, 691, 692; the way into 4663 asks for all three buffs; the owner: both skills use them up |

The release takes the place of the normal attack, it is not added to it: 2 hits of 4032% and 2 of 10478%, 29 020% in all. Measured by the owner on a scarecrow (2026-12-26): 579.3 x2 and 1505.6 x2 off cooldown, and the same four figures 6 s later, on cooldown. So with the three jutsu Prime: Wheel of Wrath loses no damage on cooldown (about 204 000 %/s, `computed` with the time and criticals of our best combo).

The release takes exactly the same time as the plain attack, for both skills (the owner, 2026-12-27: known from play; only the damage was measured).

What the client says (3561, read 2026-12-27 with a one-off script on [`game_files_lib.py`](../../../scripts/research/game_files_lib.py)). It agrees with all of the above:

| what | in the action file |
|---|---|
| the release has pieces of its own | 4664: `BT_UP_Skill_UpperCombo_A_BomB` with 2 attacks of line 2 (4032%), then `..._B_BomB` with 2 of line 4 (10478%). 4663: `BT_UP_Skill_RamThrow_Start_C_BomB`, `..._Ing_BomB`, `..._End_BomB` with 2 attacks of line 2 (7484%) |
| what they ask for | buffs 18679, 18680 and 18681 together. 4664 looks at them when its first piece ends, 4663 when it is used |
| on cooldown | 4664 has other pieces, `..._Cool`: the plain attack with line 3, the release with the same lines 2 and 4, so the same damage |
| time at +47% | 4664: 0.7 of a 60th of a second shorter than the plain attack. 4663: 0.3 longer |
| ways out | the same as those of the plain attack, piece by piece |
| when the three end | 4664: with the first hit of the release. 4663: at frame 7 of its first piece, before it hits |
| when each is given | in the first piece of the skill, with no condition: at most 4 of a 60th of a second after it starts, at +47%. The pieces of a use on cooldown give none |
| 4663 on cooldown | not possible (the owner agrees, 2026-12-27): `usable_in_cooldown` of the skill table is 0, and the tooltip says nothing of a cooldown. For 4664 it is 1 |

### Assassin's Mark

| field | value |
|---|---|
| kind | a debuff of the target |
| given by | a hit of 4650 Prime: Shadow Stomp, 4654 Prime: Shadow Clone, 4662 Prime: Shadow Explosion, 4640 Prime: Fox Claw or 4659 Prime: Shackles, off cooldown. The passive 4632 Prime: Shadow Brand says so; the tooltips of the five do not |
| what it gives | All Damage Reduction -20 for 5 s |
| with other debuffs | group 2069, level 134. 4031 Ninjutsu: Ankle Splitter has -15 for 10 s in the same group, level 100: only the higher counts |
| in the files | all five have the buff (type 43, params 3 and -20), and every one of their attacks gives it |
| what the app does | counts it since 2026-12-29. Before: nothing |
| source of each value | tooltip of 4632; client 3561 |

What it adds (`computed`, 47% attack speed). "First visit" is by `combo_compare.mjs`, with the Parameters the app
starts with; "example player" by `mechanics_kunoichi_succession.mjs`:

| combo | length | first visit: before | after | example player: before | after |
|---|---|---|---|---|---|
| A | 8.12 s | 77 756 | 83 087 (+6.9%) | 80 011 | 85 486 (+6.8%) |
| B | 8.94 s | 74 480 | 79 163 (+6.3%) | 76 695 | 81 504 (+6.3%) |
| the generator's best at 10 s, made again | 9.83 s, then 9.75 s | 102 608 | 107 184 (+4.5%) | | |

The generator now leaves 4031 out of its best combo of 10 s, as the mark is stronger:
3117 4650 4654 4976 4643 952 4664 4976 4660 4640 4646 4664 2079 4663 4661 4976 4662 4659 4664 4976 4643 952 4650 3101 2810 4654 2754 4664 4976.

**Every other figure in %/s on this page is from before the mark counted.**

## Skills that share LMB + RMB

Read from the client (3561, 2026-12-27) after the owner met it in play. A piece lists its ways out in an
order, and the first one whose keys and conditions are met is used.

| after | looked at first | then | so |
|---|---|---|---|
| 3123 Absolute: Shadow Slash | 3114 Absolute: Heart Aiming, LMB + RMB | 4643 Prime: Fatal Blow III, LMB + RMB | Fatal Blow only while Heart Aiming is locked. On cooldown Heart Aiming still comes out, with its weaker attack (`usable_in_cooldown` is 1, piece `BT_Skill_HeartLunge4_Cool`). The owner confirms both in play |
| 2754 Ninjutsu: Sinew Cut, concealed | the same | the same | the same. The owner confirms it for any concealment |
| 2810 Ninjutsu: Heart Snatch | 4030 Shackle Target, LMB | 4643, LMB + RMB | Fatal Blow only while Shackle Target is on cooldown (it cannot be used then) or not learned. The owner confirms that it comes out after Heart Snatch, Sinew Cut and Assassin's Trail, and elsewhere only from a quick slot |

After Shadow Slash has ended she is no longer concealed: from the waiting pose LMB + RMB is Fatal Blow. The
quick slots have ways out of their own, open from frame 25 of Shadow Slash, so a Fatal Blow on a quick slot
avoids the clash. The owner confirms it, and leaves it out: nobody keeps Fatal Blow on a quick slot.

### Shadow Slash, tapped or held

3123 does 1 hit when tapped. While its direction and LMB stay down, a second swing starts at frame 15 to 20 of the
first one (client; the owner, 2026-12-27). After 1 hit every skill with a way out of it can follow: 3114 and 4643 from
frame 15, 4654 from 23, the others from 25, or sooner for 2079, 2754, 4646 and 920. `game-skills.json` keeps only the
held way, so it has most of them only after the second hit. It is the only Kunoichi Succession skill with this gap.
Player B's combo starts with it: 76 695 %/s with 2 hits, 78 585 with 1 (`computed`).

### Skills used on cooldown

Measured by the owner on a scarecrow (2026-12-26), damage of one hit in the combat analyzer, critical unless said. "Needs" is the share from which the use is worth its time against the best combo of the generator at 16 s on `main` with #118 (75 237 %/s), `computed`:

| skill | hits | off cooldown | on cooldown | ratio | needs | worth it |
|---|---|---|---|---|---|---|
| 4640 Prime: Fox Claw III, 2460% | 2 | 346.1 | 138.4 | 0.40 | 0.51 | no |
| 4640 the same, extra attack, 4920% (normal hits) | 2 | 295.2 | 118.0 | 0.40 | | |
| 4664 Prime: Wheel of Wrath without jutsu, 3368% | 4 | 483.9 | 222.5 | 0.46 | 0.75 | no |
| 4643 Prime: Fatal Blow III, 4565% | 2 | 642.2 | 192.7 | 0.30 | 0.65 | no |
| 3114 Absolute: Heart Aiming, 2648% | 2 | 372.5 | 186.2 | 0.50 | 0.66 | no |
| 4660 Prime: Crescent Slash, 3611% (normal hits) | 2 | 216.6 | 108.3 | 0.50 | above 1 | no |
| 4661 Prime: Ankle Cutter, 2781% | 2 | 391.2 | 195.7 | 0.50 | above 1 | no |
| 4662 Prime: Shadow Explosion, 7030% | 3 | 989.1 | 271.9 | 0.275 | above 1 | no |

"Needs" was worked out against 75 237 %/s. Our best is higher now, so every need is higher too, and still none is worth it.

Without the three jutsu, Prime: Wheel of Wrath does 6 194% on cooldown for 13 472% (`computed`). Its very first hit was 473.8, 2% below the others: the critical damage of the owner's character is a little higher after the first hits (cause not known), so the later hits are compared.

Heart Aiming was tested as 3123 Absolute: Shadow Slash, Heart Aiming, Fatal Blow, twice: it needs Concealment, so it cannot follow Fatal Blow (the owner, 2026-12-26). Shadow Slash did 1 hit (98.8, 1648%) before Heart Aiming both times: it was tapped. The app refuses Fatal Blow straight into Heart Aiming, but lets it come after a wait, with no Concealment. By the client no waiting pose leads into it: of the skills with a time only 3123 Absolute: Shadow Slash and 2754 Ninjutsu: Sinew Cut do.

**After Sinew Cut** it does not come at once. LMB starts 4030 Shackle Target from 0.22 s on, and LMB + RMB starts Heart Aiming only from 0.45 s on, when she stands concealed (client; both times are fixed, attack speed does not change them). So LMB + RMB pressed early gives Shackle Target. Five recordings of the owner (2026-12-27, read frame by frame from the keys and the cooldowns on the screen):

| first skill | Shackle Target | LMB + RMB pressed | what came |
|---|---|---|---|
| 2810 Ninjutsu: Heart Snatch, twice | learned | at once | Shackle Target. No way from Heart Snatch into Heart Aiming in the client either |
| 2754 Sinew Cut | learned | at once | Shackle Target |
| 2754 Sinew Cut | learned | about 0.6 s after it | Heart Aiming |
| 2754 Sinew Cut | not learned | at once, and held | Heart Aiming, 28 frames of 1/60 s after Sinew Cut (0.47 s; the client says 27.2) |

The owner unlearned Shackle Target to do it consistently. The client also lists Space for Heart Aiming, from the same moment; not tried.

Ghost Step (920) into the next skill takes 8 to 12.2 frames of 1/60 s at +47% (`computed` from the client, forward, sideways and back). It is a movement skill with no damage, a cooldown of 1 s and a cost of 200 stamina, and is a step of the app since 2026-12-28, as 4976 Ghost Step ([`steps.json`](../game-files/steps.json)). It can cut most skills short right after their last hit, sooner than the next skill could, and several before their first hit. Leaving Shadow Explosion by it before it hits, only for the Spirit, takes 0.22 to 0.29 s; the owner does this when a little damage is missing (2026-12-27).

What it is worth (`computed` 2026-12-27, `improve` of the script below, combos of 15.2 to 16 s): the best combo found with it does 90 343 %/s in 15.24 s, the same one without its two Ghost Steps 87 230 in 15.78 s, 3.6% less. They come after hits: leaving a skill before its first hit added nothing at this length. In no combo of these searches did Heart Aiming follow Sinew Cut. Stamina is not looked at.

Fatal Blow did 4 hits off cooldown in both tests, not 2: the 2 more are 952 Flow: Fatal Blow Combo ("Hold LMB or RMB after stabbing", "Applies Fatal Blow's damage"), 2 hits of 4565% with a cooldown of its own of 6 s (`BT_UP_Skill_Lunge_Double`). The owner confirmed it with one more test (2026-12-26): the 2 more hits come from the flow, and a use on cooldown has only 2. So Fatal Blow with its flow is 18 260%. `game-skills.json` has these hits since the second round of [`fixed-damage.md`](../game-files/fixed-damage.md).

## Combos

The class sheet (S71) has no combo, only tested groups of 3 to 5 skills. Both combos are from the web.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Kunoichi Succ PvE COMBO & ADDONS | Borsty | S103, [video](https://www.youtube.com/watch?v=I14UneilKG4), description | 2025-09-16 | not given | not given | sure: written by the player |
| **B** | PVE)전승 쿠노이치 침소 (SUCCESSION KUNOICHI Darkseekers' Retreat) | kof007 | S104, [video](https://www.youtube.com/watch?v=hDzsFIsYlaE), description | 2025-04-18 | not given | not given | sure: written by the player |

**A**: 4660 Prime: Crescent Slash, 4640 Prime: Fox Claw III, 4643 Prime: Fatal Blow III, 4664 Prime: Wheel of Wrath, 4661 Prime: Ankle Cutter, 4659 Prime: Shackles, 4662 Prime: Shadow Explosion, 4664 Prime: Wheel of Wrath, 4646 Prime: Tendon Cutter III, 4654 Prime: Shadow Clone IV, 4650 Prime: Shadow Stomp IV, 4664 Prime: Wheel of Wrath.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Three rounds of three skills, each closed with Prime: Wheel of Wrath. Shift+E (4658) is named as a filler.

**B**: 3123 Absolute: Shadow Slash, 4663 Prime: Danse Macabre, 4660 Prime: Crescent Slash, 4662 Prime: Shadow Explosion, 4659 Prime: Shackles, 4664 Prime: Wheel of Wrath, 4646 Prime: Tendon Cutter III, 4654 Prime: Shadow Clone IV, 4650 Prime: Shadow Stomp IV, 4664 Prime: Wheel of Wrath, 4640 Prime: Fox Claw III, 4643 Prime: Fatal Blow III, 4661 Prime: Ankle Cutter, 4664 Prime: Wheel of Wrath.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. They mark each S+C (4664) as "3 stack".

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters (2026-12-27): 4660 Prime: Crescent Slash, 4640 Prime: Fox Claw III, 4643 Prime: Fatal Blow III, 952 Flow: Fatal Blow Combo, 4650 Prime: Shadow Stomp IV, 4654 Prime: Shadow Clone IV, 2754 Ninjutsu: Sinew Cut, 4664 Prime: Wheel of Wrath, 4646 Prime: Tendon Cutter III, 4662 Prime: Shadow Explosion, 4659 Prime: Shackles, 4031 Ninjutsu: Ankle Splitter, 2079 Hidden Dagger Jutsu, 3101 Absolute: Wind Slash, 3117 Absolute: Ghost Greeting, 4661 Prime: Ankle Cutter, 3106 Absolute: Floor Sweeping, 4643, 952, 4650, 4640, 3101, 4663 Prime: Danse Macabre, 4660, 3101, 4654, 3101, 4664, 3123 Absolute: Shadow Slash (left after 1 hit), 3114 Absolute: Heart Aiming, 4662, 4659, 4643, 952, 4650, 4661, 4646. 15.25 s, 1 214 742% damage, 79 681 %/s.

Before 2026-12-28 the app gave A 30 359 %/s and B 29 185 %/s, with waits before the second and third 4664. With the three jutsu counted, as it does now: 80 011 and 76 695 %/s, and ours 83 741 (`computed` by [`mechanics_kunoichi_succession.mjs`](../../../scripts/research/mechanics_kunoichi_succession.mjs), 2026-12-27). So the players' order comes close to ours once the mechanic counts. The best combo we found by changing combos step by step, with `improve` of that script, does 90 343 %/s in 15.24 s: 4664 920 4660 4640 4643 952 4664 2754 4662 4654 4650 4664 4646 4661 4663 4659 4664 4643 952 4660 4640 4031 4664 2079 4654 920 4650 4662 4664 4646. Without Ghost Step (920) the best is 87 525 in 15.37 s. It is built as the players build theirs: three jutsu, then Wheel of Wrath.

### The players' combos and the generator's, with the jutsu counted

`computed` 2026-12-27 with a trial of the app that has the rules of
[class-mechanics.md](../../../specs/class-mechanics.md#kunoichi-succession), "Most damage", 47% attack speed,
default Parameters. Each row lets the generator use more skills than the row before.

| combo of about 8 s | length | %/s | skills a second |
|---|---|---|---|
| A, as the player wrote it | 8.12 s | 80 011 | 1.5 |
| the generator with only the skills of A | 8.13 s | 85 976 | 1.7 |
| + 3123, 4663, 3114 | 8.25 s | 86 926 | 1.9 |
| + 952 | 8.18 s | 88 214 | 2.1 |
| + 2079 and the rabam skills (2754, 2810) | 8.49 s | 94 578 | 2.1 |
| + 4976 Ghost Step (920), 3 times | 8.09 s | 101 528 | 2.8 |

- The same: three different jutsu, then 4664. All of these have three releases, one every 2.7 to 2.8 s, but the row "+ 952", which has two.
- With the same skills ours starts at 4643 4650 4654 and uses 4643 and 4650, the two with a 6 s cooldown, twice.
- Repeated at once, with a wait where a skill is not ready, A does 71 898 %/s in 18.08 s and B 68 800 in 19.99 s:
  4646 has a cooldown of 9 s and 4663 of 11 s. The generator's best of about 16 s does 97 237, with 9 Ghost Steps.
  It is not made to repeat: 2754 and 2810 have a cooldown of 30 s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 4664 closes every group of three different jutsu in both combos; ours uses it only when its plain damage pays | `mechanic` | the release is 29 020% against 13 472%, and the search does not know it |
| A, 4664 Prime: Wheel of Wrath: on cooldown, ready in 3.97 s; put a wait before it | `mechanic` | both players close every three skills with it, in less than its 7 s by our times. Either they wait, or their skills take longer than ours |
| 3101 Absolute: Wind Slash: we repeat it, no player does | `our search` | cooldown 0 s, 7 122% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4663 Prime: Danse Macabre | 25 272 | 10 304 | `mechanic`: the release with the three jutsu |
| 3107 Absolute: Death's Descent | 3 724 | 3 724 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 3118 Absolute: Ground Thrust | 4 500 | 4 500 | counted in full since 2026-12-28 |
| 4664 Prime: Wheel of Wrath | 42 492 | 13 472 | `mechanic`: the release with the three jutsu |
| 3101 Absolute: Wind Slash | 18 992 | 7 122 | `variant`: attacks in several directions, one a use |

**Buffs, 2026-12-29** (`computed`): 2809 gives its monster DP -10 for 10 s. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- None on the jutsu.
