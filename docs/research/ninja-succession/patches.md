# Succession Ninja: patches that affect our data

Checked: 2026-12-18 (the 2026-12-17 post; everything older on 2026-12-15).
Region: NA/EU. Source: the official Updates board,
every "Patch Notes" post from 2025-06-05 to 2026-12-17 (about 76 posts),
read for the Ninja section and any all-class combat or stat section.
Board: https://www.naeu.playblackdesert.com/en-US/News/Notice?boardType=2.
Post link pattern:
`https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=<no>&countryType=en-US`.
Pages were read through a summarising fetch, so wording is paraphrased.

## Patches that touch Ninja or every class

`frames` = could change animation length or attack speed (older footage
timings stale). `tooltip` = changes damage % or cooldowns (older numbers
stale).

| date | post no | change | frames | tooltip |
|---|---|---|---|---|
| 2025-07-24 | 8883 | Combat overhaul (resistances, accuracy, special attacks, fixed monster damage). Malicious Cut add-on changed. Grapple startup set | grapples only | damage model; skill % unchanged |
| 2025-08-07 | 8950 | Smokescreen stun PvE only; Shadow Stomp gets Super Armor; new Succession: Ninjutsu: Concealment; Awakening Shadow Slash effect changed | not stated | no |
| 2025-08-14 | 8970 | Fixes to Shadow Stomp Super Armor and Concealment | no | no |
| **2025-08-28** | 8996 | Succession PvE damage raised on nearly every skill (Heart Aiming, Fatal Blow, Shadow Slash, Crescent Slash, Ankle Cutter, Fox Claw, Black Moonlight, Beheading, Blade Spin, Red Rain, Dark Frenzy, Shuriken Flight, Malice, Evasive Malice, Smokescreen, Moon Dive, Decapitation, Ghost Slash, Ghost Claw); PvP kept equal | not stated | **yes** |
| 2025-09-04 | 9036 | Evasive Malice description hit count corrected | no | text only |
| 2025-10-16 | 9194 | Oni Shadow: Concealment moves forward (fix) | movement | no |
| 2025-11-13 | 9299 | Ghost Slash after Smokescreen or Shadow Stomp only on LMB alone, so Shadow Slash now works after them | **flows** | no |
| 2026-02-12 | 9706 | Extra Damage to Guard Gauge removed (all classes) | no | guard gauge only |
| 2026-02-26 | 9763 | Shadow Blade and Malicious Cut poison halved; Fatal Blow, Heart Aiming PvP only | no | poison only |
| 2026-03-26 | 9887 | Shadow Slash knockdown fix; Attack/Casting Speed Decrease add-on corrected (a debuff on targets) | no | no |
| 2026-04-30 | 10022 | Awakening only | no | no |
| 2026-05-14 | 10064 | Grapple range and wind-up fixes | grapples only | no |
| 2026-07-09 | 10284 | Awakening damage; Block Jump fix | no | Awakening only |
| **2026-08-06** | 10422 | Succession's attack speed increase moved from Prime: Shadow Blade to Succession: Shadow of Darkness, so it is always on in Succession (no % given). All classes: periodic effects ticking 1 to 2 times too few fixed | **yes** | DoT totals |
| 2026-08-27 | 10514 | Awakening grapple animation | Awakening only | no |
| **2026-10-08** | 10678 | Base stats unified for all classes; class differences moved into a level passive; level cap 75; Ninja HP and WP raised; new common skill Godslayer: Force Palm | **unknown**: the notes never mention attack or casting speed | base stats only |
| 2026-10-22 | 10726 | PvP minimum AP | no | no |
| 2026-11-12 | 10812 | Block Jump landing fix; Force Palm Boss Suppress gauge | no | no |
| 2026-12-17 | 10989 | No Ninja skill change and no all-class combat change (Ninja is named only in quest lists). AP +2 and DP +2 from main quests now come from Olvia Academy quests; Agent only: weapon AP ratios and protections | no | no |

Posts read with no Ninja or all-class combat change are listed in the
research session's agent report; none after 2026-11-12 touches Ninja
(2026-12-10, post 10931, was read on 2026-12-15; 2026-12-17 on 2026-12-18).

The fan change log (S02) misses 2025-08-28, 2025-08-07, 2025-09-04,
2026-03-26, 2026-04-30 and 2026-07-09. This settles the "Patch baseline"
disagreement in `../sources.md`: Succession damage did change on 2025-08-28.

## What this means for our data

| data | safe from | our data | status |
|---|---|---|---|
| Damage % and cooldowns of Succession skills | 2025-08-28 | S01 tab `28/8/25`, S04 read 2026-12-14 | current |
| Poison | 2026-02-26 | not modelled | n/a |
| Frame counts | 2026-08-06 (attack speed always on); fully only from 2026-10-08 | S13 2025-12-28, S06 2026-01-22, S16 2026-03-26, S14 2026-05-29 before; S15 2026-08-29 and S12 2026-10-06 between the two | **stale risk**: most timings predate 2026-08-06. Mid-fight footage would usually have had the Shadow Blade buff already, so the effect is probably small, but unmeasured |
| Smokescreen or Shadow Stomp into Ghost Slash or Shadow Slash | 2025-11-13 | not used | n/a |

## Open questions

- Whether the 2026-10-08 class passive for Ninja includes attack or
  casting speed (shown only as an image, for Warrior).
- The size of the Succession attack speed bonus; the 2026-08-06 notes give
  no %. The +15% from Shadow Slash (S07) is `unverified` against patch notes.
- No PvE combo footage with a skill tracker or key overlay has been found
  from after 2026-10-08 (see `footage-candidates.md`), so no timing can yet
  be re-measured on the current patch.
