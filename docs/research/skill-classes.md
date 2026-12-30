# The classes and spec of each skill number

Checked: 2026-12-20. Region: NA/EU (`us` locale). Patch: live as of 2026-12-20.
Sources: S27 (class skill lists), S04 (skill pages), in [sources.md](sources.md).

What it is for: the game's files hold neither the class nor the spec of a
character, only the skill numbers placed in its slots
([ui-file/format.md](ui-file/format.md)). This table says which classes each
skill number belongs to, and whether it is a Succession or an Awakening skill.

The table is [skill-classes.json](skill-classes.json); its shape is in
[`specs/research-data-files.md`](../../specs/research-data-files.md). Every
count below is `computed` by
[`scripts/research/skill_classes.py`](../../scripts/research/skill_classes.py).

## How it was read

| Step | Script | Result |
|---|---|---|
| Download one skill list per class, once, 10 s apart | `codex_skill_lists.py` | `.cache/codex-skill-lists/`, not committed |
| Download one page per skill that may be Awakening, once, 10 s apart: 939 pages, no failure, 2026-12-20 | `skill_classes.py --candidates`, then `codex_skill_lists.py --skill @<file>` | the same folder |
| Build the table from the kept files | `skill_classes.py` | `skill-classes.json` |
| Check it against character files, read only | `skill_classes.py --characters <UserCache>` | the table below |

The list address is `https://bdocodex.com/query.php?a=skills&type=<class>&l=us`.

| Fact about the lists | Value |
|---|---|
| A row | `[number, icon, name, level, class, flag]` |
| Type word the site knows (26 classes: the class name in lower case, no spaces) | the list of that class |
| Type word the site does not know (`sorceress`, `berserker`, `musa`, `maehwa`, `witch`, `darkknight`) | the list of every class: 10,163 rows, one per skill and class, 7,606 skill numbers |
| The 26 single lists against the list of every class | the same rows (Ninja: 339 in both) |
| Read | 2026-12-20, 14:01 to 14:44 (UTC+1) |
| The `flag` column | not the spec: 1 on Prime, Absolute and Awakening rows alike |

So all 32 classes of [classes.md](classes.md) were read, the six from the
list of every class. Their correct type words were not looked for.

## Rules used

| Field | Rule | Evidence |
|---|---|---|
| Classes | every class with a row for the number | 700, 3107 and 3117 have a Ninja row and a Kunoichi row |
| Left out: a skill of every class | its icon is in the folder `00_common`, or it has a row in all 32 classes | 54 by icon and rows; 2 by icon only (4095, 9848 Rage Absorption); 9 by rows only (88, 207, 646, 659, 2072 to 2076) |
| Succession | the name starts with `Prime:` or `Succession:` | 4707 Prime: Blade Spin III; its page says "Requirements: Succession: Shadow of Darkness" |
| Awakening | the skill's page names, under "Requirements", the class's `Awakening: <weapon>` skill, or a skill found to be Awakening this way. The other ranks of that skill (same name without the rank number, same classes) are Awakening too. Also every skill the game-file data leaves out of Succession as Awakening only, and the cores ([decision 0088](../../specs/decisions/0088-succession-has-no-awakening-skills.md)) | 2124 Sah Spree of Sonan IV requires "Awakening: Crimson Sah Chakram" |
| Neither | everything else. `Absolute:` is neither. `Black Spirit: ...` is neither, also `Black Spirit: Prime: ...` (145 skills): it is another version of a skill, and the skill itself is in the table | owner, 2026-12-20 |

The lists have no Awakening mark, so Awakening is known only for skills
with a page kept for one of their ranks. A page was read for one rank of
every skill that could be Awakening: a class with an Awakening, not a skill
of every class, level 56 or higher, no `Prime:`, `Succession:`,
`Absolute:`, `Black Spirit:` or `Awakening:` name. A skill outside these
limits is taken as not Awakening without a page (`unverified`).

## Result

| Count | Value |
|---|---|
| Classes read | 32 of 32 |
| Skill numbers in the lists | 7,606 |
| Left out, of every class | 56 |
| Kept | 7,550 |
| Of several classes | 368 |
| Succession | 1,006 |
| Skill pages kept | 4,267 (942 when the counts of 2026-12-20 were made) |
| Awakening | 1,224, of which 99 only by the game-file data (2026-12-29); none of several classes, none in the six classes without one |
| Neither | 5,320, of which 556 `Absolute:` |

## Versions of a skill

Added 2026-12-21 for the combo builder, from the same lists (nothing read
again). The rules are the owner's (2026-12-21, `app-screens.md`, "Which
skills a class and spec has"); `skill_classes.py` writes them to the table
as `top` and `base` (`research-data-files.md`).

| Field | Rule | Example |
|---|---|---|
| `top` | on a lower rank: the highest rank of the same skill (same name without the rank number, same classes). The highest rank has the largest numeral. A skill of the game-file data is never a lower rank: that data has each skill once, at its last rank (2026-12-26) | 4702 and 4703, Prime: Black Moonlight I and II, have `top` 4704, Prime: Black Moonlight III |
| `base` | on the highest rank of a `Prime:`, `Succession:` or `Absolute:` skill: the highest ranks of the skills it is a version of. A base has none of those prefixes nor `Black Spirit:`, shares a class, and its name without the rank is the version's name without prefix and rank, or ends with `: ` and that name | 3121 Absolute: Black Moonlight and 4704 have `base` [1658], Ninjutsu: Black Moonlight V |

| Count | Value |
|---|---|
| Lower ranks (`top`) | 3,960 |
| Highest ranks | 3,590, of which 1,077 versions |
| Versions with a base | 931; 159 of them with two or more (one for each class, or a base of each spec) |
| Versions whose base is an Awakening skill | 49: 47 `Prime:`, 2 `Absolute:` (Warrior's Prime: Solar Flare, whose base Solar Flare IV is Awakening by its page) |

Two skills of one name and class are not two ranks of one skill. Until
2026-12-26 one of the two got the other as its `top`, and the app left it out:
7 skills with damage of Drakania Awakening (6992, 6996, 6999, 7002, 7008,
7013, 7036: one form of the halberd), 11 of Wukong (9522, 9536, 9540, 9544,
9553, 9557, 9561, 9568, 9608, 9611, 9614) and 3301 Absolute: Pendulum Kick of
Lahn Awakening. No other class had it on a skill with damage (`computed`: the
skills of each `game-skills.json` against the app's list).

Names alone also join too much and too little. Since 2026-12-29 what the game's skill table says is put over them
([`skill-versions.json`](skill-versions.json), decision 0089): 65 "Succession: ..." numbers get their base as `top`, 49 versions
another `base`, and the Witch loses four numbers of the Wizard. The table then has 4,025 numbers with a `top` and 867 versions with a `base`.
The counts of this part are those of the names. The lists: [`game-files/succession-numbers.md`](game-files/succession-numbers.md).

`replaced` (2026-12-30, decision 0092) says for each class and spec which skill takes the place of this one, from `left_out` of the game-file data. It hides
105 rows that names, `top` and `base` left in the app's lists: 69 in Succession and 36 in Awakening.

A later version with another name has no rank in it that says so. Since 2026-12-28 the game's files
give it: 15 skills of Wukong (Crush III, 9543) have the last version (Crush to Bits!, 9544) as their `top`,
and with them their lower ranks and empowered versions, 48 numbers in all.

Versions with no base, by class (`Prime:` or `Succession:` / `Absolute:`),
of the versions each class has. With no base, the builder lists such a
skill as one of its own, and its base, if any, as another:

| Class | Versions | No base: Prime | No base: Absolute |
|---|---|---|---|
| Warrior | 41 | 3 | 0 |
| Ranger | 34 | 4 | 1 |
| Sorceress | 42 | 4 | 0 |
| Berserker | 37 | 3 | 0 |
| Tamer | 41 | 3 | 2 |
| Musa | 40 | 3 | 0 |
| Maehwa | 40 | 3 | 0 |
| Valkyrie | 45 | 6 | 1 |
| Kunoichi | 43 | 4 | 0 |
| Ninja | 46 | 9 | 2 |
| Wizard | 49 | 23 | 0 |
| Witch | 52 | 24 | 0 |
| Striker | 49 | 4 | 0 |
| Mystic | 43 | 3 | 0 |
| Lahn | 42 | 4 | 0 |
| Archer | 18 | 0 | 0 |
| Dark Knight | 40 | 4 | 0 |
| Shai | 0 | 0 | 0 |
| Guardian | 38 | 4 | 0 |
| Hashashin | 38 | 4 | 0 |
| Nova | 46 | 6 | 0 |
| Sage | 31 | 3 | 0 |
| Corsair | 42 | 4 | 0 |
| Drakania | 40 | 7 | 0 |
| Woosa | 38 | 6 | 0 |
| Maegu | 35 | 5 | 0 |
| Scholar | 14 | 0 | 0 |
| Dosa | 37 | 5 | 0 |
| Deadeye | 16 | 0 | 0 |
| Wukong | 1 | 0 | 0 |
| Seraph | 19 | 0 | 0 |
| Agent | 36 | 6 | 0 |

Most Primes with no base are skills with no earlier version, such as the
`Succession:` skill of each class and Prime: Red Rain. Ninja's two
Absolutes with no base are Absolute: Shuriken Malice and Absolute: Shuriken
Flight, whose bases are named another way; each is listed twice. Wizard and
Witch have many: their Primes have names such as Prime: Blizzard: Domain,
which match no base by this rule. No list of exceptions is kept (owner,
2026-12-21: ask first).

## Check against the owner's character files

Read only, 2026-12-20, 28 character files. Only the skill numbers in
`SkillCoolTimeSlot`, `QuickSlotSkillData`, `SkillCommandLock` and
`BlackSpiritSkillBlock` count, never `SkillCoolTimeMemo`. The class is what
all placed skills of the table have in common.

| Result | Characters |
|---|---|
| One class | 25 |
| No skill placed | 3 |
| Two or more classes | 0 |
| Succession (a Prime or Succession skill placed) | 6: the Ninja (14 such skills), a Kunoichi (12), Ranger (13), Maegu (11), Woosa (2), Dark Knight (1) |
| Awakening | 6: Drakania (19 such skills), Warrior (2), Witch, Sorceress, Maehwa (1 each), and the Kunoichi of folder `...2488`, a trial character (1: 2124). The owner confirms the Kunoichi (2026-12-20) |
| Fixed spec | 6: Archer, Scholar, Deadeye, Wukong (Ascension), two Shai (Talent) |
| One class, spec not known | 7: Tamer, Lahn, Guardian, Corsair, a second Ranger, Dosa, Agent |
| Both a Succession and an Awakening skill | 0 |

The owner's Succession Ninja comes out as Ninja, Succession. The owner
checked the class and spec of the others and found none wrong (2026-12-20).

## Gaps

- **Trial characters have a file too.** Folder `...2488` is a trial
  character (playable only in some PvP content, on its own tab in the
  game), beside the owner's own Kunoichi in `...6216`. Nothing in the file
  tells a trial character from another.
- **Locked skills.** `SkillCommandLock` holds the skills the player locked,
  so that their key does nothing unless the skill is in a quickslot (owner,
  2026-12-20). In `...2488` the one Awakening skill, 2124, is a locked
  one, and it gave the right spec. Whether a character can have a skill of
  the other spec locked is `unverified`.
- **Awakening skills outside the pages read.** An Awakening skill below
  level 56, or one with an excluded name, would be missed. None is known.
- **`NEW_CLASS 13`, `14`, `18`, `22`.** Class names in the list of every
  class that are not in classes.md. 13, 14 and 18 have only the 54 skills
  of every class. `NEW_CLASS 22` has 353 rows, every one also a row of
  another class (211 of Maehwa, 198 of Musa). All four are ignored.
- **Patches.** The table is the state of the site on 2026-12-20. A new
  class or skill needs the lists read again.
