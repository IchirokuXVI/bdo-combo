# Community DPS sheets of every class

Checked: 2026-12-25. Region: NA/EU; some tabs are of the Global Lab (`GL`).
Patch: each tab has its own date, in the table below. Sources: S03 (the
summary) and S71 (the class sheets it links to), in [sources.md](sources.md).

What it is for: a reference to look things up in and to compare our figures
with. The owner decided on 2026-12-25 that the combos are **not** imported into
the app. Two exceptions, which the owner asked for on 2026-12-31: Delynth's combo
of Succession Guardian ([combos.json](guardian-succession/combos.json)) and Menzies'
of Succession Drakania ([combos.json](drakania-succession/combos.json)). This page copies none of their combos or times, except the examples
under "Our times against theirs". For each spec, up to four combos, most of them
from these sheets, are written out in `<class-spec>/mechanics.md`, to compare
our figures with; [class-mechanics.md](class-mechanics.md) lists those pages.

The counts and comparisons on this page are `computed` on 2026-12-25 from the
sheets' own Excel export, by one-off scripts that were not kept. "How to read
them" says enough to do it again.

## What the sheets hold

| what | how much | where |
|---|---|---|
| combos | 126 for 37 specs as formulas; 6 more specs as notes or text | the rows at the top of a class tab |
| time of each skill, in 60ths of a second | most sheets, often one row for each skill before or after it | columns `Frames`, `BSR Frames` |
| cancels: what makes a skill faster or slower | uneven; most detailed for Ranger, Scholar, Agent, Wizard Awakening, Maehwa | notes of the skill names and frames; tabs such as `Timings+Cancels` |
| damage, critical rate and summon damage of each skill | nearly all | `Base Damage`, `Crit Rate` |
| area size, weaknesses, how long the damage lasts | nearly every ranked spec | notes of the summary, columns P and R |
| rank of the specs by `%/s`, with older patches | about 40 specs | the summary, one tab for each patch |

## How to read them

- Export with `<sheet>/export?format=xlsx`; it fails where the author turned
  downloads off (Seraph). The CSV export and the web view
  leave out the cell notes and the formulas, and those hold the combos.
- The total of a combo is a formula that adds one `VLOOKUP("<skill row>", ...)`
  for each skill used, with the timing variant in the name. Reading the names
  in turn gives the skills. 121 of the 126 add up to the total shown; the
  other 5 are 2 of Dosa Awakening and 3 of Woosa Awakening.
- One row can be two skills or a whole sequence, so the number of rows is not
  the number of key presses. Some rows counted as a combo are parts of one
  ("Opening", "Burst").
- `Comprehensive`, `Detailed` and `Basic` are the summary's own words: all
  important cancels checked; some cancel information; assumptions about
  cancels, or incomplete.

The summary's rules for a combo (its note U9): about
7 to 10 s; lasting buffs and add-ons are up; the skills that open the fight,
lower DP or give short buffs are included; it ends at a moderate point, not at
the peak; it is one that can really be played.

## Our times against theirs

Ranger Awakening, tab `30/4/26`, whose notes give frames by the next skill.
Ours are the times of [`game-skills.json`](ranger-awakening/game-skills.json)
through `routeTime` of `src/data/gameTimes.ts`, at +47% attack speed: the
sheet's own figure, 37% and the class buff of 10%.

**29 of 38 times are within about one frame (1.0).** Where a skill has several
starts, the closest one was taken, which favours us. Ours come from the game's
files and theirs from recordings, so the two do not share a source.

| skill, then | sheet | ours | |
|---|---|---|---|
| Wind Blade, then Breezy Blade, Waltz of Wind, Elven Rage or Nature's Tremble | 42; 26 after a cancel | 41.5; 26.0 | agree |
| Wind Blade, then Guardian Wind | 44; 28 | 43.8; 28.3 | agree |
| Wind Blade, then Regeneration or Wailing Wind | 51 | 51.9 | agree |
| Vine Knot, then Waltz of Wind | 23; 14 | 22.2; 14.2 | agree |
| Vine Knot, then Nature's Tremble; Wind Blade | 29; 27 | 28.6; 27.3 | agree |
| Nature's Tremble, then Breezy Blade, Elven Rage, Wind Blade or Guardian Wind | 47; 35 | 48.0; 35.5 | agree |
| Guardian Wind, then Vine Knot or Wailing Wind | 33 | 33.1 | agree |
| Wailing Wind, then Guardian Wind | 44; 31 | 43.6; 30.9 | agree |
| Wailing Wind, then Breezy Blade | 42; 29 | 43.6; 29.5 | first one differs |
| Wailing Wind, then Vine Knot | 46; 33 | 49.4; 35.3 | differ |
| Wailing Wind, then Nature's Tremble | 54 | 50.4 | differs |
| Breezy Blade, then Wailing Wind or Wind Blade | 26 | 28.8 | differ |
| Guardian Wind, then Regeneration | 37 | 33.1 | differs |
| Cold Blade, then Wind Blade or Breezy Blade | 40 | 14.7 | not the same thing: the sheet times all its hits, we cut after the first |

This is one spec. It supports the time rule for a class with no footage of
ours; it does not make its times measured, and no status was changed.

## Our damage against theirs

Each row of the class tabs was matched by name with our `game-skills.json`.
790 rows matched, and 461 of them have exactly our base damage for some set of
the skill's damage lines. The rest were not gone through one by one: those
looked at join two skills in one row or count more hits than our line gives.
So 461 is a lower bound, not an error rate.

## Succession Ninja

The formulas give the skills of both combos of S01, which our notes called not
published. The Generic combo is exactly the set we had reconstructed. Both are
in [`ninja-succession/combos.md`](ninja-succession/combos.md), A1 and A2.

## The sheets

"Tab" is the one the summary reads. "Combos" counts the formula rows of that
tab with 5 skills or more; all add up unless it says otherwise.

| spec | author | tab | completeness | combos | link |
|---|---|---|---|---|---|
| Sorceress Succession | Doll | `14/4/26` | Comprehensive | 1, in the note of E4 of the summary | [sheet](https://docs.google.com/spreadsheets/d/1O7LeCvIbPpzyrf8vIlteJwKlz_vtrYqjBHNIDGhVsrU/edit) |
| Shai | Resto | `DPS` | Comprehensive | 1 | [sheet](https://docs.google.com/spreadsheets/d/12-yER4G7AE9dXPWOweShstTw_2RB7AYeqHKxZfCaQmo/edit) |
| Ranger Succession | Netherax | `11/6/26` | Detailed | 3 | [sheet](https://docs.google.com/spreadsheets/d/1MyBXqTFjZbnlP8lNftKal7voThRUJbPRe9ymram9qA0/edit) |
| Striker Succession | Doll | `DPS` | Comprehensive | 3 | [sheet](https://docs.google.com/spreadsheets/d/1ESqTiIHmLivIe_fmHqfrqNPtzmuMe-GdH2_gaddD1w4/edit) |
| Wizard Succession | Tyd | `28/8/25` | Comprehensive | 5 | [sheet](https://docs.google.com/spreadsheets/d/1eBCLYu-hR0bZDCmtyEMx30_5iv-HZFzTL3LSdymWBKY/edit) |
| Ninja Succession | Quiw | `28/8/25` | Comprehensive | 2 | [sheet](https://docs.google.com/spreadsheets/d/16gRpqVjWOtEVIynHLjGMCjB12iYGMuafR6AXXXThS7c/edit) |
| Mystic Succession | Doll / McPero | `DPS` | Comprehensive | 2 | [sheet](https://docs.google.com/spreadsheets/d/1HXOxSNJH93ZSEWtHV6frETGr-v9Ocu9SR3Y6Ey3zAVg/edit) |
| Witch Succession | Resto (timings by Soul0) | `28/8/25` | Comprehensive | 5 | [sheet](https://docs.google.com/spreadsheets/d/17Ulip4j2E1L58VRd7STRLl4UPSHFax52DtIkcSDcQho/edit) |
| Agent Awakening | Menzies | `17/12/26 Release` | Comprehensive | 3 | [sheet](https://docs.google.com/spreadsheets/d/1ivq1hc1d991tM8UjEHbIcyYisEdKiEDaM1QUcJlj6GY/edit) |
| Ranger Awakening | Netherax / Doll | `30/4/26` | Comprehensive | 4 | [sheet](https://docs.google.com/spreadsheets/d/1rJPVBi5ukSGs3ZX4iZo4BwTP-bhYvlglH3xDZTzyxWs/edit) |
| Wukong | Menzies | `PvE Combo 27/08/26` | Detailed | listed skill by skill | [sheet](https://docs.google.com/spreadsheets/d/1v31Ydgz07e0MzI7GyZyQpTRiH9Pv3r4rEaqiEUU_Dtc/edit) |
| Mystic Awakening | Doll / Lolzy | `DPS` | Detailed | 1 | [sheet](https://docs.google.com/spreadsheets/d/1OwxCOUCSuUYejQkiy-GHWYMD5Xtds30gzkjehW4WYm8/edit) |
| Guardian Succession | Doll / Resto | `20/8/26` | Detailed | 2 | [sheet](https://docs.google.com/spreadsheets/d/1dW2kFIVlQnjbhC_eV97kY5UkvL7QvEuhl2onR_aWfhA/edit) |
| Agent Succession | Netherax | `Release` | Detailed | 4 | [sheet](https://docs.google.com/spreadsheets/d/1aXRP-lma2jCV_EC_lciF_V78UG5PZYEfJX1pXUwBxKA/edit) |
| Nova Succession | Vollkornbeet | `15/10/26` | Comprehensive | 1 | [sheet](https://docs.google.com/spreadsheets/d/1szPUxJEWCS9EO1lReNvPuYlb20xTsEL9bp1vEwZ-3hE/edit) |
| Musa Awakening | Wakarad | `2/7/26` | Basic | 7 | [sheet](https://docs.google.com/spreadsheets/d/1m9ioQv85J3tI2HMdV3kktPr3eKJequl2OAyv5gYpc_w/edit) |
| Kunoichi Awakening | Netherax | `28/8/25` | Comprehensive | 2 | [sheet](https://docs.google.com/spreadsheets/d/10CrFri30ct3hW5xl3NIWwlPzn05FmwqgtdJJsGjC66o/edit) |
| Corsair Succession | Tyd / Resto | `29/10/26` | Detailed | 7 | [sheet](https://docs.google.com/spreadsheets/d/1rRm5LJ3HAAXcNsOslLMWbkyz1njnioJDMRBq568lvE8/edit) |
| Hashashin Awakening | Doll / Menzies | `19/6/26 GL` | Detailed | 5 | [sheet](https://docs.google.com/spreadsheets/d/1Ebaob8X7htLqGEHSjgxNdyM1v-zrEcxAjsY008mY6Kg/edit) |
| Scholar | Resto | `10/12/26` | Detailed | 6 | [sheet](https://docs.google.com/spreadsheets/d/1p-PucM6GKwj0qsYX6It-sDQ0bt05G59LtoHkkBNBrPo/edit) |
| Berserker Succession | Kslpx | `20/8/26` | Detailed | 7 | [sheet](https://docs.google.com/spreadsheets/d/1FVDiHI3-QmeKb2W0voxARsK-Ux08FW9qrs6LDFt0VR8/edit) |
| Nova Awakening | hiLLo | `20/8/26` | Comprehensive | 2 | [sheet](https://docs.google.com/spreadsheets/d/1zex7GRixYp50rnSsM4WQmBSRgZiY934bJS4KpXB5OFI/edit) |
| Ninja Awakening | McPero | `9/7/26` | Basic | 1 | [sheet](https://docs.google.com/spreadsheets/d/12wAPppsVLlaJ3AieOcJnHIBeMgfgfs6BD0jTxEYTIWU/edit) |
| Maehwa Succession | Netherax | `DPS` | Detailed | 4 | [sheet](https://docs.google.com/spreadsheets/d/14RzMwNcl-bTS_s8tSJC6g6BolCmAtue5Pc0_SSx7jWI/edit) |
| Woosa Succession | hadercy | `8/10/26` | Detailed | 3 | [sheet](https://docs.google.com/spreadsheets/d/1pib3pR-ky4W12o7SeADym6d-pbmxoGvS2Cay9hcgGiQ/edit) |
| Drakania Awakening | schleumer | `20/8/26` | Detailed | 4 | [sheet](https://docs.google.com/spreadsheets/d/1Kl3qljLzFt9824XV9t0yEoGY9S2rRHWkjlN10Eedrxw/edit) |
| Corsair Awakening | Tyd / Sieg | `27/8/26` | Detailed | 2 | [sheet](https://docs.google.com/spreadsheets/d/1Ldnomp2_T3w2Fc7d2KvqsH-9v5qWBSam3V-Qk2aHkyc/edit) |
| Seraph | Menzies | `PvE Combo DPS 21/08/26` | Detailed | not read: opens in the browser, but its download is turned off | [sheet](https://docs.google.com/spreadsheets/d/1tVj7tbCA_yQ2CEJ_BYrT7y2T3hNMUJSyFtmBFD1Wqyk/edit) |
| Drakania Succession | Menzies | `PvE Combo DPS GL 13/11/26` | Comprehensive | 4, listed skill by skill | [sheet](https://docs.google.com/spreadsheets/d/1k8uLMvwibr9FJCWq5gyRDcdMyF87NxOICVIVsqwHugY/edit) |
| Sage Awakening | diego77b | `DPS` | Detailed | in the note of its combo row, and tab `Combos` with inputs | [sheet](https://docs.google.com/spreadsheets/d/1wfGEFL6V1ejeGtLWNzwJesnmbyFt2px9uMATMP7YoWo/edit) |
| Maehwa Awakening | Netherax | `17/9/26` | Detailed | 6 | [sheet](https://docs.google.com/spreadsheets/d/1MG8Ej3ECASx7SeBCg0bqOO_hXOvTBGjgNuZ5RSM0MR4/edit) |
| Dark Knight Succession | Doll / Resto | `3/9/26` | Detailed | 1 | [sheet](https://docs.google.com/spreadsheets/d/1QySe7uklJxUIkTmhr79DkRC-Q7S0RuZKtoME0yqxj6Q/edit) |
| Lahn Succession | Smiley | `DPS` | Detailed | 1 | [sheet](https://docs.google.com/spreadsheets/d/1o3BRffhZRI-nGD97QjmPPw1c0P1Zr3M_LCRnbPAHJ7c/edit) |
| Deadeye | Ucazean/Truth758 | `25/6/26` | Detailed | 2 | [sheet](https://docs.google.com/spreadsheets/d/1U5QqG_3qP_9v9yb4hdPayKf_ZQDiGlaEryyK89DNiXU/edit) |
| Warrior Succession | lekekz | `9/7/26` | Basic | 2 | [sheet](https://docs.google.com/spreadsheets/d/1YRBl2pHEGMxBxiyY7RRhE4JsVhKQYRLla-MvdpjvirI/edit) |
| Wizard Awakening | Netherax | `12/2/26` | Comprehensive | 6 | [sheet](https://docs.google.com/spreadsheets/d/1sOur3Qnix173nGK16ObBNF2_2d0dIj9wl4zCE1vOwGI/edit) |
| Maegu Awakening | Netherax | `12/2/26` | Comprehensive | 2 | [sheet](https://docs.google.com/spreadsheets/d/15VdYHURgGFxA362i7KboJRaaU-qNLtmObP3j2MShM0w/edit) |
| Maegu Succession | Netherax | `25/6/26` | Comprehensive | 3 | [sheet](https://docs.google.com/spreadsheets/d/1F6D6zCWd7w0hgTnKrtvrPxVEqMj5qT2-sXdbXvXc1UQ/edit) |
| Woosa Awakening | hadercy | `PvE` | Detailed | 6 (3 add up) | [sheet](https://docs.google.com/spreadsheets/d/10SvC7Xq93_VoX2mL5QjNNHvml1v2i08oAYgix1r65iM/edit) |
| Witch Awakening | Resto | `28/8/25` | Comprehensive | 5 | [sheet](https://docs.google.com/spreadsheets/d/17_wX-I823GhTcgBfRgE4DdHCa0oErSu91ShZokinSfw/edit) |
| Hashashin Succession | Alec | `Live 06-25-2026 DPS`, not named by the summary | Detailed | 4 | [sheet](https://docs.google.com/spreadsheets/d/160JhRFpS_wMPwEw1vGQApThALkis4IOtcqY1NXBWRFw/edit) |
| Tamer Succession | Captcha | `Sheet6`, not named by the summary | Detailed | in the note of its combo row | [sheet](https://docs.google.com/spreadsheets/d/17dZv53ouniMhIBX9oTCphvT_ezjCICWX9C1Zdi-sDzc/edit) |
| Sorceress Awakening | Doll | `Awak`, not named by the summary | not stated | none found | [sheet](https://docs.google.com/spreadsheets/d/1SaNyNsf7lDoc0f7ALwA5VrTFCmiYznUcBksWel8SzLw/edit) |
| Lahn Awakening | Leth | `DPS`, not named by the summary | Detailed | 3, in the notes of the combo rows | [sheet](https://docs.google.com/spreadsheets/d/1fLs9KTdYmsh6NN9uFOrrKgHTrlECCI4yB0rNUwAUgZU/edit) |
| Dosa Awakening | Netherax | `DPS (VS)`, not named by the summary | Basic | 2 (0 add up) | [sheet](https://docs.google.com/spreadsheets/d/1qXwdDE1UqVciG2GisPARDNJdW2vaIhuQEhwMGEHF-yM/edit) |
| Kunoichi Succession | SatomeShi | `Succ kuno dps`, not named by the summary | not stated | none; only tested groups of 3 to 5 skills | [sheet](https://docs.google.com/spreadsheets/d/1ABkz3MZt7441o6GLUOZh14X_RezbApsFXqvn_CamN90/edit) |

The summary has no sheet for 12 specs: Archer, both Valkyrie, Dosa Succession,
Musa Succession, Sage Succession, and the Awakening of Berserker, Dark Knight,
Guardian, Striker, Tamer and Warrior.

## Limits

- Nothing says that the skills of a formula are in the order they are pressed.
  They read like a rotation, but the order is `unverified`.
- Several tabs are old: those of `28/8/25` are Succession Ninja, both Witch
  specs, Succession Wizard and Awakening Kunoichi. A tab named `DPS`, `PvE` or
  `Release` does not state its date.
- The ranking leaves out AP and monster DP, takes every hit as landing and
  covers less than 10 s, so it does not say which class is stronger in play.
  The summary says the same of itself.
- The method of measuring is stated by few sheets. Attack speed differs between
  them: each class tab gives its own at the top.

## Open questions

- Why Wailing Wind and Breezy Blade differ from the sheet by 2 to 4 frames.
- Whether other classes agree as well as Ranger Awakening does.
