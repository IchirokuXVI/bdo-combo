# Which Succession Ninja skills can go in a quickslot

Checked: 2026-12-15 (Crescent Slash row 2026-12-18), BDO Codex tooltips (source S04 in
[`ninja-succession/`](.)). Region: NA/EU. Patch: live on those dates.
"The number written into a slot" added 2026-12-22 from the files of this
repository; nothing was read from the game or the Codex again that day. Moved here on 2026-12-17 from the layout file of
loop L2, so it does not depend on one combo.

`yes` = the page says "Can be added to a Quick Slot". `not listed` = the line
is missing, which does not prove the game refuses it (`unverified`).

| skill | codex_id | quickslot |
|---|---|---|
| Beheading the Dead | | yes |
| Black Moonlight | | yes |
| Blade Spin | 4707 | yes |
| Block Jump | 700 | yes |
| Boss Slaughter | 3129 | yes |
| Concealment | 1701 | yes |
| Absolute: Crescent Slash | 3113 | yes |
| Cut Throat | | yes |
| Dark Frenzy | | yes |
| Death's Descent | 3107 | yes |
| Decapitation | | yes |
| Evasive Shuriken Malice | 4723 | not listed |
| Fatal Blow | | yes |
| Fox Claw | | yes |
| Ghost Claw | 4038 | yes |
| Ghost Greeting | 3117 | not listed |
| Heart Aiming | 6796 | not listed |
| Malicious Cut | 4691 | yes |
| Moon Dive | | yes |
| Ninja Step | 1684 | yes |
| Red Rain | | yes |
| Shadow Clone | 3116 | yes |
| Shadow Slash | 4701 | not listed |
| Shadow Stomp | | yes |
| Shuriken Flight | | yes |
| Shuriken Malice | | yes |
| Smokescreen | | yes |
| Target Chase | 1670 | yes |
| Throwing Kick | 3105 | yes |

Ankle Cutter and Crescent Slash go in slots as their Absolute versions
(3112, 3113; BDO Codex, 2026-12-18), not as Succession: Ankle Cutter (5322)
or Succession: Crescent Slash (5321). The Succession versions run by
themselves after the Absolute skill and do not work in a cooldown slot
(user, 2026-12-18).

Succession: Ninjutsu: Concealment (2080) has no such line, but it activates by
itself with Concealment, so Concealment goes in the quickslot (user,
2026-12-15).

## The number written into a slot

The game's files name a skill by a number, `SkillNo`
([`format.md`](../ui-file/format.md)). The number of each skill is `no` in
[`footage-combos.json`](footage-combos.json). They were taken on 2026-12-22 from the tables
`COOLDOWN` and `QUICK` of `scripts/research/ui_write_slots.py`, which now
reads them from `footage-combos.json`. Each is the BDO Codex id of the skill's highest
rank (`skills.md`, Table 1; `skill-list.md`), and the same number the Ninja's
own slots held. The two tables gave the same number for every skill in both.

| written with | date | codes | result |
|---|---|---|---|
| `ui_write_slots.py`, layout E | 2026-12-15 | 12 cooldown slots, 10 quickslots | every skill in its slot in game (`edit-experiments.md`) |
| `ui_write_slots.py`, freestyle layout | 2026-12-18 | cooldown slots, quickslots 1 to 13 | not yet confirmed in game |

Which number was in which of those writes was not recorded, so a number that
only the freestyle layout uses is `unverified` in game.

Two research sources disagree on one skill:

| skill | `ui_write_slots.py` | `bdo-layout-manager.src.html` (`CODE`) | chosen | reason |
|---|---|---|---|---|
| Crescent Slash (`CS`) | 3113, Absolute: Crescent Slash | 5321, Succession: Crescent Slash | 3113 | The Succession version runs by itself after the Absolute skill and does not work in a cooldown slot (user, 2026-12-18). The Python table was changed that day; the page was not |

Skills of `footage-combos.json` with no `no`:

| code | skill | BDO Codex id in the research | why it has no `no` |
|---|---|---|---|
| `AC` | Ankle Cutter | 3112, Absolute: Ankle Cutter (above) | never written into a slot; in no table of `ui_write_slots.py`. `unverified` |
| `GS` | Ghost Step | 920, Ghost Step III (`skill-list.md`) | the same |
| `AS` | Alert Stance | 6797 (`skill-list.md`) | the same |
| `BH1` | Beheading the Dead, first hit | | a part of a skill: it uses the slot of `BH` |
