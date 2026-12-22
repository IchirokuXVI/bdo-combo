# Sources

Checked: 2026-12-14, extended 2026-12-15; S04 and S19 checked again 2026-12-18; S27 added 2026-12-20; S04 extended to the other classes 2026-12-22. Region: NA/EU. Patch: live as of 2026-12-18.

Tiers: A official, B skill database, C community sheet with a stated method,
D written guide, E video, F forum post.

## Used

| id | source | author | date or patch | tier | link | what it gave us |
|---|---|---|---|---|---|---|
| S01 | Succ Ninja DPS (Google Sheet), tab `28/8/25` | Quiw | Tab named 28 Aug 2025; still the sheet linked from the January 2026 video guide and the cross-class summary | C | https://docs.google.com/spreadsheets/d/16gRpqVjWOtEVIynHLjGMCjB12iYGMuafR6AXXXThS7c/edit?usp=sharing | Per-skill base damage, crit rate, frames, `%/s`, with and without BSR; totals of two combos; the crit constants |
| S02 | BDO Class Hub, Ninja Succession PvE guide | Expert shown: Elmermol | Undated page; change log runs to 2026-11-12 | D | https://bdoclasshub.com/classes/ninja/succession/index.html | The 21-step DPS combo with inputs, the DPS priority list, add-ons, combo notes, change log of Ninja patches |
| S03 | DPS Summary (Google Sheet), tab `Latest` | Netherax | Comparing against 8 Oct 2026 | C | https://docs.google.com/spreadsheets/d/1oP9pcp2EbS0ot48fhWJMbCI7S6pzBwl5v1j_UfnOT_I/edit?usp=sharing | Confirms the Succession Ninja figure it publishes is S01 "Generic combo", 799,294.05 over 521 frames, 92,049.22 `%/s`; crit damage 279.50% |
| S04 | BDO Codex, `us` locale, skill pages | BDO Codex | Read 2026-12-14; the 18 skills the combos use read again 2026-12-18, unchanged; the highest rank of every skill of the classes that have a `skill-tooltips.json` read 2026-12-21 and 2026-12-22 by `scripts/research/codex_skill_lists.py`, each file's `checked` giving its date | B | https://bdocodex.com/us/skill/4704/ (pattern; ids in the skill table) | Tooltip text per skill: input, hits, percent, crit bonus, cooldown, protection, effects, cost |
| S06 | "BDO / Succession Ninja PvE Guide - Combo Update/Movement/Addons/Reforge Stones" | ElmermolBDO | Published 2026-01-22 | E | https://www.youtube.com/watch?v=kvdDqevN6NA | The same 21-step combo, written in the description; link to S01; locked-skill list. Only the description was read: the video has no caption track, so no transcript exists, and the footage was not watched |
| S12 | "BDO / Succession Ninja / Beginner in-depth PVE Guide" | Leistar | Published 2026-10-06 | E | https://www.youtube.com/watch?v=Zk7tt5dijyo | A 22-step adaptation of the S06 combo (description, two lists that disagree on two steps); openers; named strings and how the author builds freestyle; cancel rules; how to read S01. Description and auto-generated English transcript read; footage not watched. Credits S06 for the combo and S01 for the DPS sheet |
| S07 | Class Stats/Buffs (Google Sheet), tab `Live` | linked from S01 | Undated | C | https://docs.google.com/spreadsheets/d/1G0M_wdsuBTxgmJ4wmtopuW0np7LyBzwcsma6tAE5Lb4/edit?usp=sharing | Succession Ninja row: attack speed passive 13%, self-buff 15% |
| S08 | "Awakening Witch PvE Optimized Infinite Combo V3 Benchmark" (HackMD) | louisasa-lab, with Resto | Updated 2026-12-05 | D | https://hackmd.io/@louisasa-lab/ByUQF0rjWx | Format model only: per-skill `damage / time = %/s`, cycle totals, "Non BSR" as the baseline. No Ninja data |
| S13 | "Black Desert / Succession Ninja / Golden Pig King C10" | Noc | Published 2025-12-28; Korean client | E | https://www.youtube.com/watch?v=siGuyihufI0 | A 127 s boss fight read from the on-screen skill tracker: order of skills, pairs, cancels, and frame timings for the first 26 s. No description, captions or key overlay. Region differs from the NA/EU baseline; only order and timing were used |
| S14 | "GUÍA SUCESION NINJA 2026" | AdoSGames | Published 2026-05-29; Spanish | E | https://www.youtube.com/watch?v=ZI8o623Dobc | A written loop combo with inputs, shown slowly, fast and looped; the author's rules for linking skills; frame timings from a tracker that labels each icon with its key. Description, auto-generated Spanish transcript and footage read. The linked cheat-sheet image was not opened |
| S15 | "The last succession ninja pve guide you'll ever need." | iHayabuzah | Published 2026-08-29 | E | https://www.youtube.com/watch?v=ZXOY4_Hwl9Q | A 37.5 s freestyle sequence read from the on-screen tracker; the author's rule of thumb (buffs and add-on skills first, then big damage). Auto-generated transcript and footage read; the description has no content |
| S16 | "Succession Ninja PvE Made EASY - Smooth Combo + Skill Addons + Unlimited Combo" | Recknin Gaming | Published 2026-03-26 | E | https://www.youtube.com/watch?v=-CDUdeAxF1k | A written low-APM loop with the buff each step is for; tracker footage that confirms the Dark Frenzy, Ankle Cutter and Crescent Slash icons. The quick slot bar shows Moon Dive (Z), Decapitation (X) and Ghost Claw (R) with their cooldowns. The author states a +25% attack speed pre-buff, so timings are outside the baseline |
| S17 | "BDO / Succession Ninja Beginner Guide / Animation Cancels" | Leistar | Published 2026-09-18 | E | https://www.youtube.com/watch?v=w_BZRbiJ7_Q | Which skills fast cast Shadow Stomp, Crescent Slash, Black Moonlight, Beheading and Fox Claw; alert stance; input buffering; slow against fast Beheading. Auto-generated transcript read; the on-screen lists and the footage were not |
| S18 | Awk Ninja DPS (Google Sheet), tab `9/7/26` | McPero | Tab 9 Jul 2026; before the 2026-08-06 and 2026-10-08 patches | C | https://docs.google.com/spreadsheets/d/12wAPppsVLlaJ3AieOcJnHIBeMgfgfs6BD0jTxEYTIWU/edit | Awakening Ninja sheet in S01's template; a second, newer reading of the shared pre-awakening skills (`ninja-succession/skills.md` Table 3). States 37% recording attack speed and a 10% class passive (S01: 13%). Its own timing source sheet is deleted (HTTP 410) |
| S19 | Official NA/EU patch notes, 2025-06-05 to 2026-12-17 | Pearl Abyss | Read 2026-12-15; the 2026-12-17 post on 2026-12-18 | A | https://www.naeu.playblackdesert.com/en-US/News/Notice?boardType=2 | Every Ninja and all-class combat change in the window; see `ninja-succession/patches.md` |
| S20 | Practice recording of combo C1 at four Scarecrows, with key overlay, skill tracker and the in-game combat analyzer | The project owner | Recorded 2026-12-15, EU, live patch | E | Not published (owner's local file, 2026-12-15 19-33-39.mp4) | Decapitation and Moon Dive times when followed by Ghost Greeting; hits landed when they are cancelled early; how the combat analyzer computes DPS and per-hit damage; see `ninja-succession/practice-c1-2026-12-15.md` |
| S21 | Practice recording of Beheading the Dead followed by Ghost Greeting or Shuriken Malice, at four Scarecrows, with key overlay, skill tracker and the combat analyzer hit list | The project owner | Recorded 2026-12-15, EU, live patch | E | Not published (owner's local file, 2026-12-15 22-42-44.mp4) | When Ghost Greeting and Shuriken Malice can follow Beheading the Dead at attack speed 4, and how many hits it keeps; see `ninja-succession/practice-beheading-2026-12-15.md` |
| S22 | Practice recording of single skills followed by held Ghost Greeting, at attack speed 4 without buffs, with key overlay, skill tracker, combat analyzer and a millisecond input log | The project owner | Recorded 2026-12-16, EU, live patch | E | Not published (owner's local files, 2026-12-16 13-18-55.mp4 and inputs-1.csv) | Whole-skill times of Decapitation, Moon Dive, Beheading the Dead, Red Rain and Fox Claw; see `ninja-succession/practice-ghost-greeting-2026-12-16.md` |
| S23 | Practice recording of Decapitation and Moon Dive followed by held Ghost Greeting at attack speed 5, without buff, with Shadow Slash, and with Shadow Slash plus the Ninja Step attack speed add-on; with key overlay, skill tracker and a millisecond input log | The project owner | Recorded 2026-12-16, EU, live patch | E | Not published (owner's local files, 2026-12-16 13-38-41.mp4 and inputs-2.csv) | How attack speed changes whole-skill times; see `ninja-succession/practice-attack-speed-2026-12-16.md` |
| S24 | Practice recording of single skills followed by held Ninja Step, at attack speed 5 without buffs, with Shadow Slash, with the Z buff and with Shadow Slash plus the Fatal Blow add-on; with key overlay, skill tracker and a millisecond input log | The project owner | Recorded 2026-12-16, EU, live patch | E | Not published (owner's local files, 2026-12-16 13-56-54.mp4 and inputs-3.csv) | Skill times before Ninja Step for Red Rain, Fox Claw, Beheading the Dead and other skills, and how each buff shortens them; see `ninja-succession/practice-ninja-step-2026-12-16.md` |
| S25 | "BDO / Succession Ninja / Magaia Temple / EDANIA 2 PVE combo guide" | Leistar | Published 2026-08-28 | E | https://www.youtube.com/watch?v=LjldTAspD4I | Combo order (description and a captioned breakdown), start frames of 19 skills from the cooldown slots and quick slots, the cooldown slot grid and the quick slot bar; see `ninja-succession/footage-leistar-magaia-2026-08-28.md` |
| S26 | Practice recording of Dark Frenzy and the skills that cancel it, with and without the Shadow Slash buff, at Scarecrows, with key overlay and cooldown slots; tries marked with Throwing Kick | The project owner | Recorded 2026-12-18, EU, live patch | E | Not published (owner's local file, 2026-12-18 20-14-14.mp4); its input log was lost | When each skill cancels Dark Frenzy; see `ninja-succession/practice-dark-frenzy-2026-12-18.md` |
| S27 | BDO Codex, `us` locale, skill list per class | BDO Codex | Read 2026-12-20, once, by `scripts/research/codex_skill_lists.py` | B | https://bdocodex.com/query.php?a=skills&type=ninja&l=us (pattern) | Every skill number of all 32 classes with its name, level and class; see `skill-classes.md` |

## Could not be opened or read

| id | source | link | problem | effect |
|---|---|---|---|---|
| S05 | "Timings, cancels and flows", the sheet S01 says its frame counts were copied from | https://docs.google.com/spreadsheets/d/1J4kXDt0lYu2c-oZy0k9shXWajUT7Z7CT2QV8rln4OUA/edit | "Page not found" without sign-in (2026-12-14); HTTP 410 Gone on every URL form (2026-12-15): deleted | How the frames were measured is unknown. The skill order of S01's two combos is not published anywhere we could read |
| S09 | Cell notes in S03 ("General assumptions - how to pick a reasonably fair combo") | S03 | Notes are not included in the export | The summary sheet's stated assumptions were not read |
| S10 | Exact start of Decapitation in the footage of S06 and S12; Shadow Slash and Heart Aiming in S12 | S06, S12 | No tracker icon and no visible key press; only the animation could be read | Decapitation's time is a range of about 9 frames; S12's Shadow Slash and Heart Aiming are a reading of the effects, `unverified`. See `ninja-succession/frame-measurements.md` |
| S11 | Ninja class Discord pins; Korean Inven Ninja board | none | Not attempted: Discord needs an account; Inven was not searched | Possible further combos are missing |

## Opened and not used

| source | link | reason |
|---|---|---|
| "BDO - Succession ninja Rework PVE DPS rotation", J C | https://www.youtube.com/watch?v=Oqk2I_aEXeo | Publish date not retrieved; a search result put a video from this channel at about 2,094 days old. Treated as `outdated` |
| "BDO Ninja - PVE DPS Rotation (UPDATED)", J C | https://www.youtube.com/watch?v=GoAYny4jbQU | Same |
| Black Desert Foundry Ninja class guide | https://www.blackdesertfoundry.com/ninja-class-guide/ | Not opened; general guide, no DPS data expected |
| Succession Wizard benchmark notes on HackMD | https://hackmd.io/@louisasa-lab/rJgerDxqZg | Other class; S08 already gives the format |
| Ninja Discord guide (Google Doc) | https://docs.google.com/document/d/1U3IoifRGUj88R58Vg3cDQl1ks7lj5ElPquBPUYrzRrA/edit | Not public (2026-12-15) |
| "Calculation Classes" sheet | https://docs.google.com/spreadsheets/d/1FV0Jkz3VFeDRJepZmzvySqsi0gb5lqm8V0tbqKHasrk | Old, Awakening only, no frames |
| Korean Inven Ninja board, searched for 프레임 (frame) | https://www.inven.co.kr/board/black/4527 | No frame data posts; the combo summary post is a 2020 video |
| Web searches for frame data on Ankle Cutter, Crescent Slash, Ghost Slash, Shadow Clone, Dark Frenzy (2026-12-15) | none | Only tooltip pages, old Awakening guides and other classes. BDO Codex lists Succession Crescent Slash at a 7 s cooldown, matching S16's tracker |
| Videos found for timing the fillers | see `ninja-succession/footage-candidates.md` | Listed, not yet timed |

## Patch baseline

Settled on 2026-12-15 from the official patch notes (S19); details in
`ninja-succession/patches.md`.

| Question | Finding |
|---|---|
| Newest patch touching Ninja | 2026-11-12 (Block Jump landing fix; common skill Force Palm). The 2026-12-17 patch has no Ninja or all-class combat change |
| Newest patch changing Succession Ninja PvE skill damage | 2025-08-28: nearly every Succession skill raised. S01 tab `28/8/25` is that patch, so its damage values are current; S04 (read 2026-12-14) agrees on 22 of 26 skills |
| Later changes | 2026-02-26 poison halved; 2026-08-06 Succession attack speed bonus always on; 2026-10-08 base stat rework (effect on attack speed not stated) |
| Effect on our timings | Most footage predates 2026-08-06; none postdates 2026-10-08. Frame counts carry a `stale risk` until re-measured |
