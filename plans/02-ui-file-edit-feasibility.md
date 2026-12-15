# Plan 02: Can the BDO UI layout be edited from a file?

Written: 2026-12-14. This plan is disposable. Durable results go to
`docs/research/` and `specs/`. Read `AGENTS.md` first.

## Goal

Answer one question with evidence: **can a program change the position of
BDO interface elements by editing a file on disk, and under what conditions
does the game accept the change?**

The test case, set by the user: with the game open, find the UI file, read
the current positions, and move the skill cooldown slots and the quickslots
near them closer to the middle of the screen by a clearly visible amount.

## Hard limits

These are not negotiable. Stop and report if the task seems to need more.

- Touch only user settings files under `Documents\Black Desert\`.
- Never read or write the game process memory. Never attach a debugger,
  inject, or hook. Never modify, unpack or replace files in the game install
  folder (`.paz`, `.meta`, executables, Lua, anti-cheat files). Those actions
  can break the terms of service and trigger anti-cheat.
- Never send input to the game window (no simulated keys or clicks). Any
  in-game action is done by the user, by hand, when the plan asks for it.
- Never close, kill or restart the game. Ask the user to do it.
- Back up before every write. Never write without a verified backup.
- Do not copy account IDs, character IDs, character names or chat content
  into any file in this repository. Use placeholders like `<account>`.

## What a first look already showed

Observed on the user's PC on 2026-12-14, read-only, game running
(`BlackDesert64`). Treat as leads to confirm, not as settled facts.

- Settings live in `Documents\Black Desert\UserCache\`:
  - `gamevariable.xml` (small, global)
  - `<account>\gamevariable.xml` (about 200 KB, account level)
  - `<account>\<n>\<character>\gameVariable.xml` (about 125 KB, one per
    character)
  - `Documents\Black Desert\Temp\UserCachePack<account>.bdcp`, rewritten at
    the same second as the XML files. Likely a packed copy, possibly what is
    synced to the server.
- The files are plain text, XML-like, with several top-level elements and no
  single root. A strict XML parser will reject them as they are.
- The account-level file contains `UIData` entries with these attributes:
  `Index`, `IsShow`, `WindowIndex`, `IsUsing`, `IsCombinedToMainPanel`,
  `PendingType` (an anchor such as `LeftBottom`), `PosX`, `PosY`,
  `RelativePosX`, `RelativePosY`, `SizeX`, `SizeY`.
- The same file contains `UISettingPreset0`, `UISettingPreset1`,
  `UISettingPreset2` and `UISettingRevert` entries with the same shape. These
  look like the three in-game Edit UI preset slots plus an undo copy. Their
  `PosX`/`PosY` are in absolute pixels and their anchor is `LeftTop`.
- The account-level file has an empty `SkillCoolTimeSlot` element. The
  per-character file has `QuickSlotData` with `QuickSlotSkillData` entries.
  Cooldown slot contents are probably per character.
- Elements are identified by a number (`Index`), not a name. Which number is
  the cooldown slots and which is the quickslot bar is **unknown**.
- All these files were rewritten at the same second while the game was
  running. So the game writes them during play, not only on exit.
- Public sources say only that UI settings are "saved to the cache" and that
  deleting `UserCache` resets the UI. No public description of the format
  was found.

## Outputs

| File | Content |
|---|---|
| `docs/research/ui-file/format.md` | File locations, structure, each attribute and what it means, the Index-to-element map |
| `docs/research/ui-file/edit-experiments.md` | Each experiment: what was changed, when, what the game did |
| `specs/decisions/NNNN-ui-layout-editing.md` | `proposed` record: feasible or not, the supported method, its limits |
| `plans/02-findings.md` | Short note on how the model performed (disposable) |

Update `docs/research/README.md` and `specs/README.md` as files are added.

## Steps

### 1. Locate and snapshot

1. Resolve the Documents folder from the system (it may be redirected), then
   find `Black Desert\UserCache`. Do not hard-code a user name.
2. Confirm whether the game is running. Record it.
3. Copy the whole `UserCache` folder and the `.bdcp` file to a timestamped
   backup folder **outside** this repository, for example
   `Documents\bdo-ui-backup\<timestamp>\`. Verify the copy by file count and
   hashes. Tell the user the backup path.
4. Record which character is logged in. If it is not obvious from file
   times, ask the user. Do not guess.

Done when: a verified backup exists and the user knows where it is.

### 2. Understand the format

1. Parse without a strict XML parser, or wrap the content in a temporary
   root in memory only. Never write a wrapped version back.
2. Record the exact byte details: encoding, byte order mark, line endings,
   indentation, attribute order, number formatting (digits after the point).
   Any write must reproduce these exactly.
3. List every element type that carries position data, in every file.
4. Work out the coordinate system:
   - Find the screen resolution and the UI scale (`GameOption.txt` is a
     likely place; confirm).
   - Test whether `RelativePos = (Pos + Size/2) / screen size`, or some other
     rule, using several entries. State the rule that fits and how well.
   - Work out what `PendingType` changes, and why `UIData` and the presets
     use different anchors for the same panel.
5. Note anything that looks like a checksum, version stamp or size field
   that an edit could invalidate.

Done when: `format.md` explains every attribute of a position entry, or
marks it `unverified`.

### 3. Identify the target elements

The `Index` numbers have no names. Find the cooldown slots and the quickslot
bar by evidence, in this order:

1. **Ask the user for a screenshot** of the game with the UI visible, or the
   approximate on-screen place and size of the cooldown slots and quickslots.
   Match candidates by position and size.
2. **Diff method**, if the match is not unique: ask the user to open Edit UI,
   move **only** the cooldown slots a little, and save. Compare the file with
   the snapshot. The entry that changed is the cooldown slots. Repeat for the
   quickslot bar. This also shows whether the game writes the file at once on
   save.
3. Record which other elements sit close to the cooldown slots, since the
   user wants the nearby quickslots moved too. Confirm the list with the user
   before editing.

Done when: each target has a confirmed `Index` (and `WindowIndex` if used),
and the user has agreed to the list of elements to move.

### 4. Plan the move

1. Compute the new positions. Move each target toward the screen centre by
   about 15 percent of the screen width as a starting figure, enough to be
   obvious. Keep the group's internal spacing unchanged.
2. Check nothing lands off-screen or on top of another visible element.
3. Compute every dependent value (`PosX`, `PosY`, `RelativePosX`,
   `RelativePosY`) with the rule from step 2, so the entry stays consistent.
4. Show the user a before and after table and get a yes before writing.

### 5. Experiments

Run in this order, one variable at a time. After each, the user looks at the
game and reports what they see. Restore from backup between experiments
unless the next one builds on it. Log each one in `edit-experiments.md` with
the time, the exact change, and the result.

| # | Game state | Edit | Then | Tests |
|---|---|---|---|---|
| A | Running | Live `UIData` entries | Nothing; wait and watch | Does the game re-read the file while running? |
| B | Running | Live `UIData` entries | User opens and closes Edit UI, or reloads the UI by the game's own means if one exists | Does a UI reload pick up the file? |
| C | Running | A preset slot (`UISettingPresetN`) the user does not need | User loads that preset in Edit UI | Are presets read from disk when loaded? This is the most promising live route |
| D | Running | Live `UIData` entries | User switches character or goes to character select and back | Is the file read on character load? |
| E | Closed (user closes it) | Live `UIData` entries | User starts the game | Baseline: does an offline edit survive a start? |
| F | Closed | As E, plus check the `.bdcp` pack | User starts the game | Does a server or pack copy overwrite the local file? |

For A to D, after the result is seen, check whether the game later
**overwrote** the edit (compare the file again after a few minutes and after
the user changes any setting). Record the file write times.

If a write fails because the file is locked, record that as a result. Do not
force it.

Stop early once one route reliably works with the game open; still run E so
the offline baseline is known.

### 6. Restore or keep

Ask the user whether to keep the new layout or go back. If going back,
restore from the backup with the game closed, and confirm with the user that
the UI is as it was.

### 7. Write up

- `format.md` and `edit-experiments.md`, complete and dated, with the game
  version or patch date.
- The `proposed` decision record. It must state plainly:
  - Feasible, feasible with conditions, or not feasible.
  - The route that works (live, preset, or offline only).
  - What the user must do by hand, if anything.
  - Risks: overwrite by the game, server sync, format change after a patch.
  - Whether the per-character and account-level split matters for the app.
- `plans/02-findings.md`: what the model worked out alone, where it needed
  the user, and any wrong assumption it made on the way.

## Known risks

- The game may hold the layout in memory and rewrite the file, wiping any
  live edit. Experiments A to D exist to find out.
- Settings may sync to the server and come back on the next login.
- A malformed file may make the game reset the whole UI or all settings. The
  backup is the recovery path; restore with the game closed.
- The format is undocumented and can change with any patch.
- Editing personal settings files is not known to be against the rules, but
  this plan has not verified the terms of service. Read the current terms
  for the user's region and record what they say about editing local files
  before experiment A. If they forbid it, stop and report.
