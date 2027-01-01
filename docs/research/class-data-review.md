# What the app lacks for each class

Checked: 2026-12-22. Region: NA/EU (`us` locale). Patch: live as of 2026-12-21
(the day the kept skill pages were read; the class lists are of 2026-12-20).
Sources: S04 (skill pages), S27 (class skill lists), in [sources.md](sources.md).

What it is for: the app has full data for Succession Ninja only. This file
says, for every class and spec, which data the app reads for Ninja and does
not have for the others, what is already downloaded, and the order the
classes are done in. Every count is `computed` by
[`scripts/research/class_skill_data.py --missing`](../../scripts/research/class_skill_data.py)
from [skill-classes.json](skill-classes.json) and the kept pages.

## What the app reads for Succession Ninja

| Data | File | Shown |
|---|---|---|
| name | `ninja-succession/combos.json`, by skill code | everywhere a skill is shown |
| icon | `ui-layout/icons/<code>.webp`, 29 of 33 codes | every skill picture; the code when there is none |
| damage | `ninja-succession/skills.json`, `hits` and `crit_bonus`, 21 of 33 codes | only as the computed damage of a combo's step; no screen shows a skill's damage lines |
| cooldown | `skills.json`, `cooldown`, 18 codes (2 `null`) | the slot list of a layout ("Shift + E, 10 s cooldown"), the sweep on icons, the builder's cooldown check |
| input | `skills.json`, `input`, 21 codes | the Press column, the text on a slot, the line under a skill in the builder's list |
| effects | `skills.json`, `effects`: only the three damage buffs | the builder's Buffs and Checks. No screen shows the effect lines of a tooltip |
| protections | none; text only, in `ninja-succession/skills.md` Table 2 | nowhere |
| quick slot | `combos.json`, `quickslot` | the skill picker of a quick slot |
| timings | `skills.json`: `frames`, `whole`, `end`, `after`, `times`, `pairs` | every time, the DPS, the checks of the builder |
| strings, combos, loops | `combos.json`, `combos` | Browse, the builder's Strings list |
| layouts and links | `ui-layout/layouts.json` | Browse, the combo and layout page |

For every other class the app has the name of each skill number
(`skill-classes.json`), which the combo builder lists; the combo and layout
page and the skill picker of a layout do not read it, so a skill there
shows as its number and the picker is empty.

## Is each row on the page, and in the tooltip data?

Checked on the 670 highest-rank skills of the six downloaded classes, in
`skill-tooltips.json` (written by `skill_tooltips.py` from the kept pages).

| Row | On the page | In `skill-tooltips.json` | Note |
|---|---|---|---|
| name | yes | `name`, 670 of 670 | |
| icon | yes | `icon`, 670 of 670 | the ranks of a skill share one picture |
| damage | yes | `damage`, 480; 190 skills have no damage line (passives, buffs, movement) | each line: attack, percent, hits |
| cooldown | yes | `cooldown`, 480; 190 have none on the page | `10s`, `1m 30s`, `2m` |
| input | yes | `command`, 667; 3 pages give none (386 Test, 5323, 5324) | the tooltip writes `SHIFT`, `SPACE` and arrows |
| effects | yes | `effects`, `links`, `pvp` | every description line that is not a damage line |
| protections | yes, as effect lines | not apart: they are among `effects` | `class_skill_data.py` takes them out: a line that starts with `Super Armor`, `Forward Guard` or `Invincible` |
| quick slot | yes | a command line "Can be added to a Quick Slot" or "Can be used via a Quick Slot ...", on the page of the skill's own number too | |
| timings, links between skills | no | no | need footage; not part of this work ([decision 0027](../../specs/decisions/0027-combos-and-layouts-without-skill-data.md)) |
| strings, combos, layouts | no | no | made by hand or by search; not part of this work |

Nothing of the Goal is missing from the page. The Critical Hit Rate of a
skill is an effect line ("Critical Hit Rate +50%"); which damage lines a
rotation really lands (Fox Claw: attack 2 only) is not on the page.

## What is downloaded

Kept in `.cache/codex-skill-lists` (not committed): the lists of all 32
classes, 2,170 skill pages and 560 icons. The logs name six classes whose
every page and icon was read on 2026-12-21: Ninja, Kunoichi, Wizard, Witch,
Nova and Drakania. The sixth, which the notes left open, is **Witch**: all
317 of its skill numbers are among the 1,461 numbers of
`six-classes-numbers.txt` and have a page, as for the other five; no other
class has a number in that file beside the skills of every class.

Only the highest rank of each skill is used
([decision 0006](../../specs/decisions/0006-max-level-skills.md)), without
`Black Spirit:` versions, as the builder lists them. "Skills" below counts
those. A Succession file leaves out Awakening skills, an Awakening file
`Prime:` and `Succession:` skills.

| class | spec | skills | pages kept | pages to fetch | name | icon | damage | cooldown | input | effects | protections | timings, combos, layouts |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Warrior | Succession | 91 | 8 | 83 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Warrior | Awakening | 97 | 26 | 71 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Ranger | Succession | 79 | 10 | 69 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Ranger | Awakening | 85 | 27 | 58 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Sorceress | Succession | 95 | 9 | 86 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Sorceress | Awakening | 95 | 27 | 68 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Berserker | Succession | 82 | 8 | 74 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Berserker | Awakening | 87 | 25 | 62 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Tamer | Succession | 101 | 8 | 93 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Tamer | Awakening | 106 | 26 | 80 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Musa | Succession | 102 | 8 | 94 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Musa | Awakening | 109 | 25 | 84 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Maehwa | Succession | 112 | 9 | 103 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Maehwa | Awakening | 120 | 27 | 93 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Valkyrie | Succession | 103 | 10 | 93 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Valkyrie | Awakening | 105 | 26 | 79 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Kunoichi | Succession | 95 | 95 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Kunoichi | Awakening | 99 | 99 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Ninja | Succession | 98 | 98 | 0 | 33 codes | 29 of 33 | 21 of 33 (`hits`) | 19 of 33 | 21 of 33 | 3 damage buffs only | none | has them |
| Ninja | Awakening | 101 | 101 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Wizard | Succession | 105 | 105 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Wizard | Awakening | 99 | 99 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Witch | Succession | 108 | 108 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Witch | Awakening | 99 | 99 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Striker | Succession | 108 | 9 | 99 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Striker | Awakening | 106 | 26 | 80 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Mystic | Succession | 100 | 8 | 92 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Mystic | Awakening | 102 | 25 | 77 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Lahn | Succession | 94 | 9 | 85 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Lahn | Awakening | 96 | 25 | 71 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Archer | Ascension | 87 | 0 | 87 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Dark Knight | Succession | 91 | 8 | 83 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Dark Knight | Awakening | 95 | 26 | 69 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Shai | Talent | 49 | 0 | 49 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Guardian | Succession | 82 | 9 | 73 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Guardian | Awakening | 87 | 24 | 63 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Hashashin | Succession | 82 | 12 | 70 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Hashashin | Awakening | 83 | 29 | 54 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Nova | Succession | 90 | 90 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Nova | Awakening | 97 | 97 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Sage | Succession | 67 | 10 | 57 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Sage | Awakening | 75 | 27 | 48 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Corsair | Succession | 84 | 7 | 77 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Corsair | Awakening | 93 | 28 | 65 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Drakania | Succession | 84 | 84 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Drakania | Awakening | 85 | 85 | 0 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Woosa | Succession | 82 | 9 | 73 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Woosa | Awakening | 89 | 27 | 62 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Maegu | Succession | 78 | 11 | 67 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Maegu | Awakening | 81 | 26 | 55 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Scholar | Ascension | 70 | 0 | 70 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Dosa | Succession | 83 | 10 | 73 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Dosa | Awakening | 90 | 30 | 60 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Deadeye | Ascension | 62 | 0 | 62 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Wukong | Ascension | 65 | 0 | 65 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Seraph | Ascension | 82 | 0 | 82 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Agent | Succession | 72 | 6 | 66 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |
| Agent | Awakening | 79 | 25 | 54 | has it | lacks | lacks | lacks | lacks | lacks | lacks | lacks |

"name: has it" is the name in `skill-classes.json`. Pages to fetch, all
classes: 2,152 of the highest ranks, one request each, 10 s apart, about
6 hours; their icons about as many again.

The table is the state before this work. **State at its end, 2026-12-22**
(`computed`, `class_skill_data.py --missing`): every page and every icon
of the table is read, 4,322 skill pages in all, and no class lacks one.
The 58 files `skill-tooltips.json` hold 5,243 entries, each with its icon
file. Every class now has every column but the last: timings, combos and
layouts.

### Answers of the site that were not what was asked

Found on 2026-12-22 by looking at the app: the site sometimes answers any
address, a skill page or an icon, with a small page that checks whether
the reader is a robot (13,602 bytes, no title). The download kept 217 such
answers as icons and 35 as skill pages:

| Kept as | Count | Of |
|---|---|---|
| icon, read 2026-12-21 by the first download | 128 | Ninja and Kunoichi (111), Wizard and Witch (17) |
| icon, read 2026-12-22 | 89 | Guardian (all of its own) |
| skill page, read 2026-12-22 | 35 | Guardian (7), Hashashin (28) |

No skill page of the first 2,170 was such an answer. Since then
`codex_skill_lists.py` keeps an answer only when it is a page with a title
or a picture, counts the other as a failure and stops after three; the
download is then tried again 20 minutes later, never worked around.
`class_skill_data.py` treats a kept file that is not one as not kept, and
`research_data.py` reports an icon whose file is not a picture. The 217
icons and 35 pages were read again on 2026-12-22.

Later the same day the site answered so three more times, for skill pages
of Agent (9879, 9880, 9883); none was kept, and the pages were read 20
minutes later. One such answer is still in the folder under an icon's
name, `pnw_skill_1629.webp`, from the first download: no skill of the
table uses that icon, so it was not read again and is not in the
repository.

Nine icons are PNG pictures under a `.webp` name, as the site serves them.
They are kept as they are: a browser draws them.

## Order

Pairs are the classes with the most skill numbers in common in
`skill-classes.json` (`computed`, 2026-12-22):

| Pair | Numbers in common |
|---|---|
| Wizard, Witch | 218 |
| Ninja, Kunoichi | 127 |
| Warrior, Valkyrie | 21 |
| Musa, Maehwa | 2 |
| every other pair of classes | 0 |

| Step | Branch | Classes | Why together |
|---|---|---|---|
| 1 | `feat/skill-data-ninja-kunoichi` | Ninja (Awakening; Succession keeps its own data), Kunoichi | 127 numbers in common; downloaded |
| 2 | `feat/skill-data-wizard-witch` | Wizard, Witch | 218 in common; downloaded |
| 3 | `feat/skill-data-nova-drakania` | Nova, Drakania | downloaded; the data gives neither a partner (0 in common with every class), so the two go one after the other on one branch |
| 4 | `feat/skill-data-musa-maehwa` | Musa, Maehwa | 2 in common; named by the owner |
| 5 | `feat/skill-data-warrior-valkyrie` | Warrior, Valkyrie | 21 in common |
| 6 | `feat/skill-data-striker-mystic` | Striker, Mystic | named by the owner; 0 in common |
| 7 | `feat/skill-data-ranger-to-tamer` | Ranger, Sorceress, Berserker, Tamer | no partner: each alone, one commit each |
| 8 | `feat/skill-data-lahn-to-shai` | Lahn, Archer, Dark Knight, Shai | no partner |
| 9 | `feat/skill-data-guardian-to-corsair` | Guardian, Hashashin, Sage, Corsair | no partner |
| 10 | `feat/skill-data-woosa-to-dosa` | Woosa, Maegu, Scholar, Dosa | no partner |
| 11 | `feat/skill-data-deadeye-to-agent` | Deadeye, Wukong, Seraph, Agent | no partner |

The classes with no partner are done alone, one commit each, in the order
of [classes.md](classes.md); four of them share a branch so the stack of
pull requests stays short (agent, 2026-12-22; the other option was one
branch for each, 20 more).

## Gaps this work does not close

Found by comparing 20 to 40 skills of each class with their pages by hand
(agents, 2026-12-22): every field matched, apart from the damage lines of
five Ranger skills, one Musa skill and one Seraph skill (hits printed as
"x 2"), and the block headings below, which the scripts now read. What
follows the rules and can still mislead:

- **`input` is the first key line of the tooltip**, which for some skills
  is a follow-up and not how the skill starts: Scars of Dusk (Warrior 385,
  2848) "W before attacking to perform quick attacks", Nocturne (Dark
  Knight 2305, 3092) "W to move behind the enemy and attack", Maehwa 6782
  "Hold Shift + LMB to continue the skill". The other lines are in
  `command`. Which line is the usual input cannot be told without the game.
- **Several damage lines of one attack.** A tooltip that prints the same
  attack for different conditions (Striker 2495, 4042, 5358), two versions
  of a skill (Musa 1451, Ranger 1895), or a summoned creature's block
  (Tamer's Heuklang) gives every line; adding them up counts twice. A line
  that names another skill's damage ("Flow: Spinning Shield's damage
  2979%", Valkyrie 3204) is a damage entry with no hits.
- **`crit_bonus` only from an unconditional line.** 148 skills have a
  critical hit line with a condition or a note ("(Nullified during
  cooldown)", "for attack 2 hits", "Extra attack Critical Hit Rate
  +100%") and no `crit_bonus`; the line is in `effects`.
- **`command` holds every line of the tooltip's command block**, also the
  ones that are no key press ("Black Spirit's Rage -25%", "No collision
  while moving").
- **Skills the site lists and the game does not use**: 22 names start
  with "(Not in Use)", `Test` (Witch 386), a name only in Korean (Nova
  5986), and 16 entries whose only effect is `UNKNOWN`. They are kept as
  the pages give them, because the builder lists them too.
- **A quick-slot line that does not start with "Can be"**: Guardian 5108
  says "Only available via a Quick Slot after learning Gate Crasher"; its
  `quickslot` is false and its `input` is the key line "S + F". The same for
  Guardian 5107, and for Dark Knight 2377 ("Performed while standing when
  used via a Quick Slot"), in both specs of each class.
- **`input` and `cooldown` of a skill shown as its Succession version**
  (found 2027-01-01, [succession-numbers.md](game-files/succession-numbers.md)).
  A version that starts by itself has a follow-up key or none as its `input`:
  Ninja 3113 "RMB to perform extra attacks", where the page of 3113 has
  "S + LMB". The same for Ninja 1701 and 3112, Sorceress 161 and 2870, Tamer
  2919 and 2926, Kunoichi 700, 920 and 3103, Warrior 1019 and Valkyrie 785.
  Its page may also leave out the cooldown the base's page has: Ninja 1701,
  3112 and 3113, Sorceress 161, 163, 1500 and 2883, Tamer 2919 and 2926. The
  cooldown in `game-skills.json` is right for these nine.
- **Several PvP lines or protections in one entry.** A skill with a PvP
  line for each attack (Corsair 6518) has them all in `pvp`, with only
  the text to tell them apart. "Super Armor -> Invincible -> Super Armor"
  (Hashashin 5492, Sage 6333, Corsair 6647) gives the kinds `super armor`
  and `invincible`; the order is only in `text`.
- **A quick-slot skill whose `input` is a key line.** Scholar 8054 Gravity
  Press IV can go in a quick slot and has no key of its own, but its
  tooltip has the line "LMB to attack while concealed", which becomes its
  `input`. A passive with a key line (Maegu 7312) has an `input` too.
- **A second block of a tooltip**, such as a summoned creature, a charm
  that explodes or another kind of ammunition, goes into the same lists
  (Maegu 7247, Dosa 8776, Deadeye 8936, Tamer's Heuklang). Its heading
  ("<Iron Tiger Effect>") is a line of `effects`, and its damage lines
  and protections name it in `block`; two PvP lines with the same words
  are told apart only by their order, and `crit_bonus` is read from the
  first unconditional line, whichever block it is in. Until the last
  comparison (2026-12-22) the scripts dropped these headings as if they
  were tags of the page, in 294 entries of 47 files; they are read now.
- **Wukong's skills under Fighting Buddha.** The empowered version has
  the same name as the skill, so `skill-classes.json` lists the pressed
  skill as its lower rank (9518 under 9603 Strike 'Em!, 12 such): the
  entry is the empowered tooltip, with no cooldown and for 9603 no
  `input`. Seraph's `Sacra:` and `Purga:` versions print no cooldown
  either.
- **Lines that change another skill, in other words than the rule's.**
  "Changes Crossing Slash, Sacra: Crossing Slash as follows." (Seraph
  9854) and "The skill effects change as follows with your wraith scythe
  awakened:" (Agent 9141) are followed by a protection line, which is
  read as the skill's own.
- **A PvP line that is no percent of damage** is in `pvp` as well:
  "Damage -20% per each additional target hit from target 2 onward"
  (Maegu 7191, Dosa 8789).
- **A passive can have `damage`** for what it summons (Woosa 7692, 7662).
- **Protections of a passive** ("Forward Guard applied while switching.",
  Berserker 5451) are listed like those of a skill that is pressed.

- **Timings, cancels, combos, layouts**: need footage or the game. A class
  shows no time and no DPS until it has them (decision 0027).
- **Lower ranks**: only the highest rank of a skill has its data; a lower
  rank's number is named in `ranks` and shows the highest rank's data.
- **`Black Spirit:` versions** have no data: the builder does not list them.
- **Which damage lines count** in a rotation, and conditional lines, are
  not marked: every damage line of the tooltip is kept as it is.
