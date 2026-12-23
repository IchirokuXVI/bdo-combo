# Plan 16: A complete combo builder for Kunoichi, from the game's files

Written: 2026-12-23, narrowed to Ninja and Kunoichi the same day. This plan
is disposable. Durable results go to `docs/research/` and `specs/`. Read
`AGENTS.md` first, then decision
[0047](../specs/decisions/0047-reading-the-game-files.md),
[game-files/access.md](../docs/research/game-files/access.md),
[dps-method.md](../specs/dps-method.md),
[research-data-files.md](../specs/research-data-files.md),
decisions [0003](../specs/decisions/0003-combo-build-rules.md) and
[0039](../specs/decisions/0039-how-the-combo-builder-checks-a-combo.md), and
`docs/research/skill-animations.md` (pull request 70; merge it first).

## Goal

A player can build any Kunoichi combo in the app, Succession or Awakening,
and the app gives right times, DPS, cancels, buffs and debuffs.

- **All of Kunoichi's data comes from the game's files.** Existing Kunoichi
  research is only compared with the result.
- **Ninja goes first**, as the test: our footage, the community sheet and
  Frame Atlas can prove the reading right or wrong. What is learned there is
  then applied to Kunoichi.
- No other class.

## Already done (2026-12-23)

| Step | Result |
|---|---|
| Program | BDO PAZ Browser in a container with no network, game folder read only |
| Skill tables | open; 238 cooldowns compared, none differs |
| Action files | read to the last byte, after one correction for the newest patch |
| Start, end, speed | not found in a first quick look |

## What the builder needs

| Need | In the game's files | State |
|---|---|---|
| **Timing** | | |
| Start, end and speed of each piece | action files | **not found: the main unknown** |
| Which speed applies (attack, cast, move, none) | `apply_speed_buff_type` | field known |
| Hit-stops and short speed changes | events | structure read |
| Order of the pieces of a skill | transitions of the class file | structure read |
| **Cancels** | | |
| From which frame, into which skills | transitions, element records | structure read; meaning open |
| Conditions (skill used before, key held, buff up) | shared condition table | partly named by the program |
| Faster start after certain skills | transitions into another piece | as above |
| Movement and evasion skills as cancels | the same | as above |
| Skills that only work after another, or only from a quick slot | conditions, tooltip | open |
| **Damage** | | |
| Percent and hits | tooltip text | a number field is not known |
| Frame of each hit, so a cut skill loses the right hits | events | lead in `access.md` |
| Skill used during its cooldown: allowed, and reduced by how much | allowed: not shown by the program yet; how much: tooltip | open |
| Critical chance of a skill | tooltip, buffs | open |
| Damage over time | `buff.dbss` | open |
| **Buffs and debuffs** | | |
| Which, value, length, stacking, on whom | `skill.dbss` to `buff.dbss` | open, tables read |
| The frame a buff starts, and whether it needs a hit | events | open |
| Passives | `skill.dbss`, `buff.dbss` | open |
| **Rules** | | |
| Cooldown, shared cooldowns | `skill.dbss` | cooldown checked |
| Cost: MP, stamina | `skill.dbss` | field known |
| Keys, also those that differ after another skill | command tables, conditions | open |
| Protections and their frames | tooltip; events | open |

### What was missing from the list, and is easy to forget

| Item | Why it matters for Kunoichi | Default |
|---|---|---|
| Both specs, and changing weapon | Awakening combos mix main weapon and Sah Chakram; a change may cost time | both specs; the change is a step with a time |
| Skill versions | `Prime:`, `Absolute:` and Flow skills replace others | highest version of the spec (decision 0006) |
| Summons | the game has two action files for things Kunoichi summons; their hits are not in her own file | read them; count their damage if they deal any |
| Core skills | they change a skill's effect or cooldown | listed, off by default |
| Add-ons | the player picks them; they change buffs and DPS | read them; modelling them is the owner's choice (today: not modelled) |
| The player's attack speed | every time depends on it | a setting |
| Black Spirit's Rage | other crit chance and speed | reported apart, as today |
| Down, air and back attack bonus | tooltips give them | read and stored, not in the DPS (as today) |
| Number of targets hit | area skills | one target, as today |
| Game frame rate | combos run a little faster above 60 FPS | note only |

### Not in the files

| Input | What we do |
|---|---|
| How much AP, DP reduction or attack speed is worth in damage | the server works it out. `dps-method.md` uses the owner's estimates for Ninja; Kunoichi needs the same choice (part E) |
| Base critical chance and critical damage | depend on gear. Today constants from a Ninja sheet; proposed: settings of the player |
| Real damage on a monster | out of scope; the unit stays tooltip percent |

## Limits

- Decision 0047: read only, game closed, no game file in the repository, the
  game program is not taken apart.
- Never touch the running game, its memory, network traffic or anti-cheat.
- No leaked server files or private servers. When a fact comes from a
  document made with them, say so.
- Before each commit, check that no extracted file is staged.
- An unknown stays marked `unknown`. Never fill it from another source for
  Kunoichi.
- Our scripts use the standard library, and the program where they must read
  its formats.

## Parts

One branch and pull request each, in this order.

| Part | Branch | Answers |
|---|---|---|
| A | `research/ninja-file-timing` | Where are start, end, speed and hits? |
| B | `research/ninja-file-cancels` | When can a skill be cancelled, and into what? |
| C | `research/ninja-file-effects` | Damage, buffs, debuffs, costs, keys |
| D | `research/ninja-file-check` | Is it right? |
| E | `spec/skill-timing-data` | How is it stored, and how is DPS worked out from it? |
| F | `research/kunoichi-files` | The same for Kunoichi, and is it right? |
| G | its own plan | The builder in the app |

### A. Timing of Ninja

1. Join the pieces with Frame Atlas by action name (636 names, all found).
2. Look for start, end and speed where the quick look did not: coded values
   in the parameter block (compare pieces that share a value), the item lists
   by their type byte, the Action rows of the class file.
3. Accept a place when it gives the known value for at least 99% of the
   pieces where it is not the default, found on one half of the names and
   checked on the other. Explain the misses: a patch since client 3444 is a
   fair reason.
4. The same for the frame of each hit, hit-stops and speed changes.
5. Work out times with the formula of `skill-animations.md`.

**If the place is not found**, write down what was tried and stop. The
options are then the owner's: taking the program apart (decision 0047, point
4), or footage.

Done when: times come from the files alone, with no help from Frame Atlas.

### B. Cancels of Ninja

1. For each piece: from which frame, into which skill or group, under which
   condition, to which starting piece.
2. Decode first the conditions combos need: skill used before, key held,
   skill learned, buff up, cooldown ready, animation ended.
3. Find what we already know: every pair of
   `ninja-succession/skills.json`; Heart Aiming only after Shadow Slash; Fox
   Claw's slow start after Fatal Blow.
4. Count which hits land before each cancel.

Done when: every known pair is found or explained, and the share of unknown
conditions is given.

### C. Damage, buffs and rules of Ninja

1. Percent and hits per attack, from a number field if there is one, else the
   tooltip text of the game's own language file.
2. Follow each skill's buffs to value, length, target and stacking. Test:
   Shadow Slash +15% attack speed, Beheading the Dead DP -20, Fatal Blow
   melee AP +20, 10 s each.
3. Costs, shared cooldowns, use during cooldown, keys, protections, add-ons.
4. Compare with `skills.json` and `skill-tooltips.json`; explain each
   difference.

### D. Check Ninja

Frame Atlas reads the same files, so agreeing with it proves the reading, not
the game. Footage decides.

1. Compare with every time of `ninja-succession-timings.md` and the practice
   recordings, each at its own attack speed.
2. Explain Blade Spin, which Frame Atlas has a quarter to a third slower than
   the recording.
3. Work out community combo B1 and compare its length with the video.

| Result | Then |
|---|---|
| within 2 frames or 5% for at least 90% of the pairs | go on |
| a steady difference | find the missing factor, and test it on other skills |
| no pattern | stop and report |

The limits are a proposal; the owner may change them before D starts.

### E. Data shape and method

Written as `proposed`; the owner accepts.

| Topic | To decide |
|---|---|
| Data file | pieces, windows, hits and effects for any attack speed, in place of fixed frames per follower |
| Decision 0003 | times and links from files in place of footage, and whether the 4% margin stays |
| Damage of a cut skill | only the hits that land |
| Buff values, crit chance and damage | settings, estimates or left out |
| Unknown conditions | shown as "not sure", never as a break |
| Saved files | users' combos with skill numbers must still open (`saved-data.md`) |

### F. Kunoichi

1. Run A to C for Kunoichi, both specs, and her summons. Commit the result
   **before** opening any other Kunoichi research.
2. Then compare: `kunoichi-*/skill-tooltips.json`, Frame Atlas, and the
   owner's other Kunoichi research. List each difference and which side is
   right. The files' value is kept unless the game shows it is wrong.
3. Ask the owner for one recording at 60 FPS: about ten skills, alone and in
   pairs, both specs, attack speed known. Predict the times first and commit
   the prediction. Same limits as D.
4. Fill the first table for Kunoichi: found, unknown or not needed.

Done when: every damaging skill of both specs has times, cancels, damage and
effects, or a written reason why not.

### G. The app

Write the next plan: read the new file, work out times from the attack speed,
check cancels for real, show buffs and debuffs, and show what is unknown.
Its test: ten Kunoichi combos, community and new, built in the app and
compared with the recording or the game.

## Outputs

| File | Content |
|---|---|
| `docs/research/game-files/timing.md`, `cancels.md`, `effects.md` | each field: where it is, how it was found, how many values match |
| `docs/research/game-files/check-ninja.md`, `check-kunoichi.md` | predicted and measured |
| `scripts/research/game_files_*.py` | our readers and comparisons |
| data files of part E | our own numbers and names only |
| `specs/` | data shape and method |

Update the indexes and `docs/research/sources.md` in the same change.

## Risks

| Risk | What we do |
|---|---|
| Start, end and speed stay hidden | part A stops early, before other work depends on it |
| A patch changes the format, as the last one did | note the client version with every result; `game_files_check.py` shows a break at once |
| Conditions stay unknown | shown as unknown |
| Ninja is right and Kunoichi is not | her own recording, predicted first |

## Out of scope

- Every other class; PvP; monsters; items and gear.
- A tool for users that reads their game files.
- Finding the best Kunoichi combo by search. It becomes possible afterwards.

## Done when

- [ ] Ninja's times from the files agree with our footage, by part D.
- [ ] Kunoichi's data is complete, or each gap has a reason.
- [ ] Her times are checked against a recording predicted beforehand.
- [ ] The data shape and method are accepted.
- [ ] The app builds the ten combos of part G with right times and DPS.
