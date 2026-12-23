# Game files: damage, effects, costs, cooldowns and keys

Checked: 2026-12-23. Client 3554, EU install. How the files are opened:
[`access.md`](access.md). The counts are for Ninja, all 98 skills of
[`../ninja-succession/skill-tooltips.json`](../ninja-succession/skill-tooltips.json)
(S04, live on 2026-12-21), unless said otherwise.

## Where each value is

| value | place |
|---|---|
| cooldown, mana, stamina, points, level needed, preceding skills | `skill.dbss`, one record for each skill and rank |
| damage percent and hits, crit bonus, targets, protections, PvP damage, use in cooldown | the `script` text of the same record, such as `DAM_ATT_2(6804,2);` |
| the tooltip line of each script function | `languagedata_en.loc`, text type 46, by the hash of the function's name: 2,126 of the 2,132 functions used by any skill have one |
| buffs of a skill | up to 10 buff ids in `skill.dbss`; value, length and stacking in `buff.dbss` |
| which hit gives which buff | the attack event in the action file: the number of the damage line, and the numbers of the buffs it applies, one list for monsters and one for players |
| crowd control | buff type 14: kind and length. Knockback 1, stun 4, stiffness 6, bound 7, floating 12, air smash 13, down smash 14 |
| keys | `languagedata_en.loc`, text type 55, by the name in `skilltype.dbss`; the exact key conditions are in the action file ([`cancels.md`](cancels.md)) |
| add-ons | `skillawakeningability.dbss`: 96, each a buff |

Reading a script line: functions on one line belong together.
`SUPER_ARMOR();COOLTIME();` reads "Super Armor (Nullified during cooldown)".
A skill can be used during its cooldown when its record says so; then
`COOLTIME_DAM()` reads "Damage reduced during cooldown". The size of that
reduction is not in the text.

Stacking: buffs with the same `group` share one place and the higher `level`
stays. This is the program's reading of the fields; it was not tested in game.

## Checks

| check | result | script |
|---|---|---|
| names against S04 | 98 of 98 | `game_files_tooltips.py` |
| cooldowns against S04 | 98 of 98 | `game_files_tooltips.py` |
| tooltip lines against S04 | 677 the same; 3 only in the game, 5 only in ours | `game_files_tooltips.py` |
| key lines against S04 | 220 of 222 | `game_files_tooltips.py` |
| hits in the tooltip against attack events in the action file, the 18 Succession combo skills | 17 of 18; Shuriken Flight's 2 extra hits are in its follow-up pieces, so all 18 are explained | `game_files_hits.py` |
| "+x for n sec" of the tooltip against the value and length of the skill's buffs | 32 of 35; the other 3 belong to a passive that adds to another skill, and to a mark that holds a state | one-off, not kept |

The differences are ours, not the game's: two Shadow Slash lines are missing
an "x" in S04's copy, one skill's text is a function without a tooltip line,
and Alert Stance's two key lines were cut when saved.

## Passive attack speed

Succession: Shadow of Darkness gives +3% attack speed (tooltip and buff), and
Shining Blade +10%. Our notes count only the second.

## Not found or not checked

- The share of damage left when a skill is used during its cooldown.
- How damage is computed from AP, DP and the percentages: that is done by the
  server. The files give the inputs only.
- Skill cores: not looked for yet.
- Which add-on fits which skill: the 96 effects are read, the link is not.
- What an attack speed level gives in percent ([`timing.md`](timing.md)).
- S04 takes its data from the same files, so agreeing with it proves that we
  read them correctly.

## Which skills a class has

| file | holds |
|---|---|
| `ui_skillgroup_combat.bss`, `ui_skillgroup_awakening.bss` | the skill window of each of the 32 classes: a grid of skill groups, sorted into tabs |
| `skillgroup.bss` | the skill numbers of each group, one per rank, in order |
| `skillfusionslotlist.bss` | the enhanced skills of each class, two for each of three slots |
| `skillclasstypelist.bss` | useless for this: every row allows every class |

Checked for all classes with
[`game_files_skill_lists.py`](../../../scripts/research/game_files_skill_lists.py):
6,964 pairs of skill and class agree with
[`skill-classes.json`](../skill-classes.json), none disagrees. 1,440 more are
the 45 or so skills every class has, which our file leaves out.

A piece name such as `BT_WAIT` can be in several packages of one class file
(on foot, on a horse, with a rifle). The one on foot is in the package
`..._weaponmain_...`.
