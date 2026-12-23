# BDO UI layout file: edit experiments

Checked: 2026-12-14. Region: NA. Patch: live client on that date; exact
patch number `unverified`. Screen 3440 x 1440, windowed, UI scale 1.00.
File format: [`format.md`](format.md).

## Terms of service check (before any edit)

Fetched 2026-12-14 through a summarizing fetch tool; wording is close
paraphrase, not verified verbatim.

| Document | Link | Date shown | What it says about local settings files |
|---|---|---|---|
| Terms of Service, NA/EU | <https://www.naeu.playblackdesert.com/en-us/Policy?policyNo=76> | Addendum: effective 2025-04-30. Version list's newest entry: 2026-09-03. Which one the text is: `unverified` | Nothing. Defines "Unauthorized Program" (art. 2.1.14) as a program or device not provided or approved by the company. Sends conduct rules to the Operational Policy |
| Operational Policy, NA/EU | <https://www.naeu.playblackdesert.com/en-us/Policy?policyNo=77> | Same as above | Nothing by name. No mention of UI, cache, local files, settings or configuration |

Operational Policy rows that could be stretched to cover an edit:

| Row (section 5) | Paraphrase | Does a hand or tool edit of `gamevariable.xml` fall inside? |
|---|---|---|
| Client manipulation | Manipulating the server or client, or using them differently from the company's intent | Unclear. The file is user state written into Documents, not the shipped client. Values the in-game Edit UI could also produce look outside it; values it cannot produce are a grey zone |
| Data manipulation | Manipulating game data provided by the company | Probably not; reads as shipped or server data |
| Unauthorized programs and macros | Programs that disable protection, disrupt operation, or play the game | No. Nothing runs against the game process |
| Sharing a program that may affect company content | Warning or time-based restriction | Relevant later, if the app ships a tool that writes this file. Undefined wording |

Other evidence:

- No official statement about `UserCache`, `gamevariable.xml` or
  `GameOption.txt` was found.
- Players on the official forum advise deleting `UserCache` to fix UI
  problems (player advice, not staff):
  <https://www.naeu.playblackdesert.com/en-US/Forum/ForumTopic/Detail?_topicNo=34966&_categoryNo=61>.
- A KR community post (2023-09-12) walks through hand-editing
  `gamevariable.xml` for graphics values:
  <https://www.inven.co.kr/board/black/3584/52156>. No UI-position edits
  and no sanctions reported there.
- No reported sanction for editing these files was found. Absence of
  evidence from a short search, not proof.

Result: **not expressly forbidden, not expressly permitted.** "Editing
`gamevariable.xml` is permitted" stays `unverified`; only a support ticket
to Pearl Abyss would settle it. Not checked: a separate EULA, the Steam
EULA, anti-cheat vendor terms.

## Setup

| Item | Value |
|---|---|
| Backup | `Documents\bdo-ui-backup\20261214-144433\` (whole `UserCache`, the `.bdcp` pack, `GameOption.txt`; 42 files, SHA-256 verified, list in `SHA256SUMS.txt`) |
| Game state at backup | Running (`BlackDesert64`, started 10:09) |
| Logged-in character | The one whose per-character file shares the account file's write time (14:36:44). Name not recorded |
| Passive observation | No settings file changed between 14:36:44 and the format analysis after the backup |

## In-game settings features that touch these files

Seen in the game's Settings window on 2026-12-14 (user screenshots).

| Feature | What the game says or the file shows | Relevance |
|---|---|---|
| Custom Save 1 / 2 | Stored in the account file as `GameOptionCustomize`, `Data Type="0"` and `"1"`. Game options only (graphics, sound, input, `UiScale`). No element positions | None for layout |
| Setting Archive | Server-side copy of "game client and UI settings". Saved automatically on a normal exit; "Redownload Last Saved Settings" fetches that copy. Separate manual `Upload` and `Download`. Listed contents: chat window, quick slot, UI on/off and location, order settings, all game settings; all family and character settings | `Download` applies a layout while the game runs. Confirms settings sync to a server. Whether `Upload` sends the files on disk or the in-memory state is experiment G |
| Delete Cache | Not pressed. Players describe it as wiping `UserCache` | Avoid |

## Experiments

The move under test: 25 entries shifted 250 px toward the screen centre
(left), no vertical change. Entries: cooldown slots `Index` 128 to 137 and
148 to 157, and the five quickslots beside them, `Index` 91, 92, 93, 95,
100. All are `RightTop`, so `PosX` grows by 250 and `RelativePosX` drops by
250 / 3440. Example, `Index` 128: `PosX` 1374 to 1624, `RelativePosX`
0.6078488231 to 0.5351744294. The user confirmed the on-screen count before
the edit: 9 icons in the left cluster, 13 in the right (8 cooldown slots and
5 quickslots), on the Kunoichi.

| # | Time | Game state | Change | User action | Result | File overwritten later? |
|---|---|---|---|---|---|---|
| A | 14:58:57 | Running, Kunoichi logged in | Live `UIData` entries only (presets untouched). File was not locked; write succeeded. Pre-write copy in `Documents\bdo-ui-backup\expA-pre-145857\` | None; watch | **No change on screen.** The game does not re-read the file by itself | No. At 15:02:00 the file still held the edit and its write time was still 14:58:57 |
| B | about 15:00 | Running | Same file state as A | Opened Edit UI and closed it without saving | **No change on screen** | No, as above |
| C | 15:02:06 | Running | Same move written to the 25 `UISettingPreset2` entries (`LeftTop`: `PosX` minus 250, `RelativePosX` to 6 digits). The live `UIData` edit from A left in place. Pre-write copy in `Documents\bdo-ui-backup\expC-pre-150206\` | Loaded preset 3 in Edit UI | **No change on screen.** Presets are served from memory, not re-read from disk | No. At 15:03:31 the file still held both edits, write time still 15:02:06. Loading a preset did not make the game write the file |
| D | pending | Running | Same file state as C (live `UIData` and `UISettingPreset2` both edited) | Went to character select and re-entered the Kunoichi | **No change on screen.** A screenshot after re-entry shows both clusters at the old positions (about x 2070 to 2460) | **Yes.** `.bdcp` written 15:03:53, account file 15:04:03, Kunoichi file 15:04:04. Both edits gone: live `UIData` and `UISettingPreset2` are back to the old values. The game wrote its in-memory layout on leaving the character and did not read the file on re-entry |
| G | 15:54:31 | Running | Live `UIData` and `UISettingPreset2`, same move. Pre-write copy in `Documents\bdo-ui-backup\expG-pre-155431\` | Settings, Setting Archive: Upload, then Download | **No change on screen.** What came back from the server was the old layout, so Upload sent the game's in-memory state (or flushed it to disk first), not the edited file | **Yes.** At 15:55:47 the game rewrote the account file, `GameOption.txt`, the `.bdcp` pack and **every** character file in one second. Both edits gone. This also shows the pack holds all the XML files: a download unpacks it over the whole `UserCache` |
| E / F | 15:57:56 | Closed by the user. No game process. On exit the game wrote the pack (15:57:32) and the account and Kunoichi files (15:57:34) | Live `UIData` entries only; presets and the `.bdcp` pack untouched. Full closed-state backup in `Documents\bdo-ui-backup\closed-155756\` | Started the game, entered the Kunoichi | **Both clusters moved 250 px toward the centre** (user report). The game reads the live `UIData` entries from the XML at start | No. At 16:04:41, game running: account file still as edited (write time 15:57:56), pack unchanged (same hash, 15:57:32). Neither the local pack nor the server copy replaced the edit on start. `UISettingPreset2` still holds the old positions |

Follow-up, same day:

| Time | Event | Observation |
|---|---|---|
| 16:15:15 to 16:15:18 | User closed the game normally after playing with the moved layout | The game wrote the pack and the account file. The 25 moved entries were written back **exactly as edited**, including the `RelativePosX` strings. So an offline edit survives a normal exit, and the 10-digit float formatting used for the edit matches the game's own |
| 2026-12-15 15:59:59 | Layout E (`../ui-layout/ninja-l2.md`, removed 2026-12-16; in git history) written to the general layout, game closed, by `scripts/research/ui_write_general.py`: 29 live `UIData` entries (19 cooldown slots, quickslots `Index` 91 to 100 set `IsShow` true). Presets byte-identical, CRLF kept. Backup in `Documents\bdo-ui-backup\layoutE-general-pre-20261215-155959\` | Not yet confirmed in game |
| 2026-12-15 16:19:40 | Quickslot positions in the general layout re-mapped to `Key` = digit (key 10 = `Key` 0): 10 live `UIData` lines. Backup in `Documents\bdo-ui-backup\layoutE-general-pre-20261215-161940\` | Not yet confirmed in game |
| 2026-12-15 16:19:41 | **Slot contents test**, game closed, by `scripts/research/ui_write_slots.py`: in the Ninja's character file, 12 `SkillCoolTimeSlot` lines (new `SkillNo`) and 10 `QuickEmpty` lines turned into `QuickSlotSkillData` (`SkillLevel` 1, `KeyboardKey` 48 + `Key`). 22 lines, line endings kept. Backup in `Documents\bdo-ui-backup\slots-ninja-pre-20261215-161941\` | **Works.** User screenshot: every skill in its planned slot. Labels on the quickslots showed the user's own bindings (1 to 5, F4, F1, 8, 9, 0 for `Key` 0 to 9), not the written `KeyboardKey`, so in-game QSn = `Key` n − 1 and the 16:19:40 re-map was wrong. A quickslot icon sits 15 px below its box top (key label above it). Left over: CD4 still showed Ninja Step. On exit (16:32:39) the game wrote both files back with every edit kept |
| 2026-12-15 16:35:27 | Fix, game closed: quickslot positions back to QSn = `Key` n − 1 and 15 px higher; unused slots hidden (`Index` 131, 102, 103, 109; the rest were hidden already). 14 live `UIData` lines. Backup `layoutE-general-pre-20261215-163527` | **Works** (user screenshot): quickslot icons on the grid, CD4 gone, and a key label drawn over the bottom of the icon above stays readable (user: Block Jump's label is clear) |
| 2026-12-15 16:35:28 | Ninja file: quickslot contents moved to match (`Key` 0 to 9), `KeyboardKey` and `Memo` restored to their values before the test (all `KeyboardKey` 0), as decision 0007 says. 10 lines. Backup `slots-ninja-pre-20261215-163528` | **Works** (same screenshot): skills in place, labels show the user's own bindings |
| 2026-12-15 16:46:45 | Input-guide spacing, game closed: every vertical offset of layout E from the screen centre x 1.2 (10 px between touching rows), as the user picked. 29 live `UIData` lines. Backup `layoutE-general-pre-20261215-164645` | **Works** (same screenshot) |
| 2026-12-15 16:46:46 | **Input guide**, game closed: 19 `SkillCoolTimeMemo` lines written into the Ninja's empty memo block (CRLF, sorted by `SkillNo`, as the game writes other characters' blocks), by `scripts/research/ui_write_slots.py`. Keybinds unchanged. Backup `slots-ninja-pre-20261215-164646` | **Works** (same screenshot): each memo under its slot. Rows at +20% leave room for the text. `LMB+RMB` overlaps `A/D+Q` in the next column; a quickslot's key label overlaps the memo of the slot above (user: acceptable) |
| 2026-12-15 16:56:53 | **Shift arrow test**, game closed: 5 memos changed from `Shift+` to the arrow U+21E7 written as UTF-8 (`E2 87 A7`), the only non-ASCII bytes in the file (15). Backup `slots-ninja-pre-20261215-165653` | **Fails.** The game shows the arrow as several garbled characters (user screenshot), so it does not read the memo as UTF-8. The user chose `^` for Shift instead |
| 2026-12-15 17:16:18 | Game exit after the arrow and memo tests | The game wrote the Ninja file back with all 19 memos, the arrow bytes kept as written, but **12 memos re-keyed** to other skill numbers, for example Fox Claw 4720 to 958, Fatal Blow 4721 to 949, Shadow Slash 4701 to 1662. The 7 whose rank id is also their base number kept it. Slot and quickslot `SkillNo` were not changed. So memos are keyed by a base skill number that differs from the rank id used in slots |
| 2026-12-15 17:16:56 | Column spacing, game closed: every horizontal offset of layout E × 1.24 (12 px between touching columns), user's request. 29 live `UIData` lines. Backup `layoutE-general-pre-20261215-171656` | Not yet confirmed in game |
| 2026-12-15 17:16:57 | Memos: Shift written `^` (5 lines), keyed by the base numbers the game used. 19 memos, no duplicates, file ASCII again. Backup `slots-ninja-pre-20261215-171657` | Not yet confirmed in game |
| 2026-12-18 02:26:31 | Freestyle layout positions, game closed: `ui_write_general.py --layout ninja-succession:freestyle`, 34 live `UIData` lines, QS14 (`Index` 103) hidden. Before it, the script mapped QS11 (`Key` 10) to `Index` 100, QS1's, instead of 110 (`format.md`), so the C1 write moved QS1 to QS11's place and left `Index` 110 where it was; fixed to 110. Backup `ninja-succession-freestyle-general-pre-20261218-022631` | Not yet confirmed in game |
| 2026-12-18 02:26:34 | Freestyle layout slot contents, game closed: `ui_write_slots.py --layout ninja-succession:freestyle`, cooldown slots and quickslots 1 to 13, memos Black Moonlight `LMB`, Beheading the Dead `^+E`. Keybinds kept. Backup `slots-ninja-pre-20261218-022634` | Not yet confirmed in game |
| 2026-12-23 11:30 | Read only: the Ninja file as the game last wrote it. The slot of Crescent Slash holds 3113; its note `S+LMB`, which `ui_write_slots.py` writes under 3113, is under 5321 | 5321 is the base number of Crescent Slash |
| 2026-12-18 02:47:17 | **Hide everything**, game closed, EU, by a one-off script (not kept): `IsShow` set to `false` on all 45 live `UIData` entries that were shown and have a position (chat windows 0, 1, 4; 21 slots and quickslots; `Index` 9, 21, 113, 114, 119, 123, 139, 141, 143, 159, 161). The four shown entries without a position (`Index` 3, 86, 87, 138) left as they were. 45 lines, one attribute each; presets byte-identical, CRLF kept. Backup `hide-all-general-pre-20261218-024717` | **Works.** Every one of the 45 was hidden at start; the HP bar stayed. Four of them (`Index` 9, 114, 123, 141) are elements the in-game Edit UI does not let the player hide, though it lets the player show them (user report). The user turned five back on in game (those four and `Index` 139) and took screenshots at 3440 x 1440, 2560 x 1440, 1920 x 1080 and 1600 x 900. On exit (02:59:13) the game wrote those five `true` and the other 40 still `false`, positions unchanged. Details: `format.md`, Visibility |
| 2026-12-18 03:02:58 | Restore, game closed: the whole account file copied back from the 02:47:17 backup, SHA-256 equal. The file as the game left it kept in `screenshot-layout-pre-restore-20261218-030258`. This also undid what else the game had saved in that session (`OtherPlayerNameTagVisible`, five `PetInfo` lines, one `Time` line) | Not yet confirmed in game |
| 16:16:09 | Restore, game closed: the 25 live `UIData` entries moved back by 250 px. Pre-write copy in `Documents\bdo-ui-backup\restore-pre-161609\` | All 25 lines byte-identical to the pre-edit original. Not yet confirmed in game |

## Quickslot keys

Tested 2026-12-20, EU, on the owner's Ninja, game closed for each write, by
one-off scripts (not kept). The original keys were put back. Written to
`ShortcutKey_Action_Key` in the character file ([`format.md`](format.md)).

| Written | In game | After a normal exit |
|---|---|---|
| `QuickSlot8`, `Alt="true"`, `keyCode="56"` (8) | ALT + 8 fires it, 8 alone does not. Label: "8" | kept |
| `QuickSlot7`, an added `Shift="true"`, `keyCode="55"` (7) | fires with 7, with or without Shift. Label: "7" | `Shift` removed, key kept |
| `QuickSlot7` on 8 and `QuickSlot8` on ALT + 8 | each fires its own skill | both kept |

Reported by the owner, 2026-12-20: with a quickslot on ALT + 8, setting 8 for
another quickslot in the game's own window removes the ALT + 8, as if 8 were
already assigned. That fits the window showing 8 in red then
([`format.md`](format.md)).

## Summary

| Route | Works? |
|---|---|
| Edit while the game runs, wait | No |
| Edit, then open and close Edit UI | No |
| Edit a preset, then load it in Edit UI | No |
| Edit, then character select and back | No; the game overwrites the file on leaving the character |
| Edit, then Setting Archive Upload and Download | No; the game overwrites every settings file |
| Edit with the game closed, then start it | **Yes** |
| Hide an element with the game closed (`IsShow="false"`), including one the Edit UI cannot hide | **Yes** |
| Set a quickslot's key with the game closed, with or without ALT | **Yes** |
| Set a quickslot's key with Shift | No; the game removes it and the key works alone |

The game reads the layout from the XML only at start, keeps it in memory,
and writes memory back over the file on leaving a character, on Setting
Archive actions, on exit, and at other times not yet pinned down.

Editing slot contents in a character file works (above). Not tested: whether
"Redownload Last Saved Settings" brings back the pre-edit layout; positions
the in-game Edit UI could not produce; other resolutions or UI scales;
starting on a second PC.

One value the Edit UI cannot produce is tested: hiding an element the game
only lets the player show (2026-12-18, above). It works, and the game keeps
it on exit.
