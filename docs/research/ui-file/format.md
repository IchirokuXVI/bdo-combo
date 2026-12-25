# BDO UI layout file: format

Checked: 2026-12-14. Region: NA (the file's own `Watermark Service="_NA"`).
Patch: live client on that date; exact patch number `unverified`.
Method: read-only inspection of one player's settings files, game running.
Visibility and five more `Index` rows added 2026-12-18 (the game then showed
the server `EU_Balenos3`; the file's watermark was not re-read).
Screen: 3440 x 1440, windowed, UI scale 1.00 (from `GameOption.txt`:
`width`, `height`, `windowed`, `uiScale`).

Status of each statement: `observed` = seen in the files; `fitted` = a rule
that reproduces the numbers; `unverified` = a guess not yet tested in game.
Whether the game accepts edits is in
[`edit-experiments.md`](edit-experiments.md), not here.

## Files

All under the system Documents folder, `Black Desert\`.

| Path | Size | Holds | Position data |
|---|---|---|---|
| `GameOption.txt` | 3 KB | Graphics, sound, resolution, `uiScale`. `key = value` lines | no |
| `UserCache\gamevariable.xml` | 2 KB | Global values | no |
| `UserCache\<account>\gamevariable.xml` | 205 KB | Account-level settings, **live UI layout and the UI presets** | yes |
| `UserCache\<account>\gameVariable_lobby.xml` | 2 KB | Lobby values | no |
| `UserCache\<account>\<n>\gamevariable.xml` | 2 KB | Per-server values | no |
| `UserCache\<account>\<n>\<character>\gameVariable.xml` | 60 to 135 KB, one per character | Per-character settings: quickslot contents, cooldown slot contents | no |
| `Temp\UserCachePack<account>.bdcp` | 349 KB | Binary. Rewritten in the same second as the XML files. Purpose `unverified` (packed copy, possibly synced) | unknown |
| `FaceTexture\<character>.bmp` | 2 MB, one per character | The character's face portrait, 624 x 804, 32-bit BMP. Named by the same character number as the per-character folder (`observed` 2026-12-15, 30 files). Chrome draws it with `createImageBitmap` | no |

The account file and the per-character file have the same 58 top-level
elements. In each, the elements that belong to the other level are present
but empty (the account file has an empty `SkillCoolTimeSlot`; the character
file has an empty `UISettingPreset` and `UIData` entries with no position).

## Byte details (account file), all `observed`

| Property | Value |
|---|---|
| Encoding | ASCII bytes only, no byte order mark |
| Line ending | CRLF. File ends with CRLF CRLF |
| Indent | One tab per level |
| Root | None. 58 top-level elements one after another. A strict XML parser rejects the file |
| XML declaration | None |
| Top-level form | `<Name Version="N">` ... `</Name>`, or `<Name Version="N"/>` when empty |
| Attribute order | Fixed per entry type, see below |
| Integers | Plain, no decimal point (`PosX="1374"`) |
| Booleans | `true` / `false` |
| Floats in `UIData` | Up to 10 significant digits, no trailing zeros (`0.6078488231`); zero is `0` |
| Floats in presets | Up to 6 significant digits (`0.607849`) |
| Checksum, length or hash field | None found in the XML. The `.bdcp` pack is not understood |

`Version` on the blocks: `UIData` 2, `UISettingPreset` 1,
`DynamicPanelScale` 1, `QuickSlotData` 3, `SkillCoolTimeSlot` 2.

## Elements that carry position data

All in the account file.

| Block | Child tag | Count | Anchor used | Meaning |
|---|---|---|---|---|
| `UIData` | `UIData` | 93 (85 with position) | mixed, 4 corners | The live layout |
| `UISettingPreset` | `UISettingPreset0` | 76 (70 with position) | always `LeftTop` | Edit UI Preset 1 (confirmed 2026-12-23, see "Which preset is which") |
| `UISettingPreset` | `UISettingPreset1` | 76 (70) | always `LeftTop` | Preset 2 (confirmed 2026-12-23) |
| `UISettingPreset` | `UISettingPreset2` | 76 (70) | always `LeftTop` | Preset 3 (confirmed 2026-12-23) |
| `UISettingPreset` | `UISettingRevert` | 75 (69) | always `LeftTop` | Undo copy (`unverified`) |
| `PhotoMode` | `Path` | 10 | none | Camera path points, not UI |

The four preset lists sit flat inside one `<UISettingPreset>` block. Each
list starts with an empty marker line such as `<UISettingPreset0/>`.

In this file the live layout equals `UISettingPreset2` in every position
(two entries differ only in `IsShow`).

`DynamicPanelScale` holds four entries `Index` 0 to 3 with `scaleX`,
`scaleY` (here 0.9986, 1, 1, 1). Which panels they scale is `unverified`.

## Attributes of a position entry

Attribute order as written by the game:

```
Index IsShow [WindowIndex IsUsing|IsOpen IsCombinedToMainPanel] PendingType PosX PosY RelativePosX RelativePosY [SizeX SizeY] [extras]
```

| Attribute | Type | Meaning | Status |
|---|---|---|---|
| `Index` | int | Which UI element. Numbers only, no names | observed |
| `IsShow` | bool | Element visible. Read at game start for every positioned entry, see [Visibility](#visibility-isshow) | confirmed 2026-12-18 |
| `WindowIndex` | int 0 to 4 | Only on `Index` 32, five entries. Sub-window number (chat windows, see extras) | unverified |
| `IsUsing` (live) / `IsOpen` (presets) | bool | Only on `Index` 32 | unverified |
| `IsCombinedToMainPanel` | bool | Only on `Index` 32 | unverified |
| `PendingType` | `LeftTop`, `RightTop`, `LeftBottom`, `RightBottom` | Screen corner that `PosX`, `PosY` are measured from | fitted |
| `PosX`, `PosY` | int, pixels | Distance from the anchor corner to the element's **top-left** corner | fitted |
| `RelativePosX`, `RelativePosY` | float 0 to 1 | Element centre as a fraction of the screen. `0`,`0` on 17 live entries (not set) | fitted |
| `SizeX`, `SizeY` | int, pixels | Only on resizable elements (`Index` 9, 21, 32, 113, 140). Presets write `-1` for some | observed |
| `IsPinHold` | bool | Only on `Index` 91 to 110 | unverified |
| `FontSize`, `Transparency`, `LangType`, `IsUsedChattingAnimation`, child `ChatType` lines | | Only on `Index` 32. So `Index` 32 is the chat windows | observed |
| `Alpha`, `Zoom` | float | Only on `Index` 9 and 140 | unverified |

## Coordinate rule (`fitted`)

With screen width `W = 3440` and height `H = 1440`:

```
left = PosX          if PendingType starts with Left,  else W - PosX
top  = PosY          if PendingType ends with Top,     else H - PosY
RelativePosX = (left + width  / 2) / W
RelativePosY = (top  + height / 2) / (H + 1)
```

- The origin is the top-left of the screen; y grows downward.
- For `Right` and `Bottom` anchors, `PosX`/`PosY` still locate the element's
  top-left corner, measured back from the right or bottom edge.
- The `H + 1` (1441) in `RelativePosY` is what the numbers give. Reason
  `unverified`; it may be the window client height.
- Fit: checked on the 40 slot entries below, in both the live list and
  `UISettingPreset2` (80 values). Implied `W` 3439.99 to 3440.01, implied
  `H + 1` 1441.00 in all. Converting a live entry to top-left gives exactly
  the `PosX`, `PosY` of its `UISettingPreset2` twin.
- Element width and height are not stored for most elements. They can be
  recovered from the relative values:
  `width = 2 * (RelativePosX * W - left)`.
- Worked example, live `Index` 128: `RightTop`, `PosX` 1374, `PosY` 461.
  left = 3440 - 1374 = 2066, top = 461. Size 50 x 50.
  `RelativePosX` = 2091 / 3440 = 0.607849 (file: 0.6078488231).
  `RelativePosY` = 486 / 1441 = 0.337266 (file: 0.3372657895).
  Preset twin: `LeftTop`, 2066, 461.

Some hidden or rarely used entries carry relative values that do not match
their pixel values (for example live `Index` 91, 93, 100 imply a height of
64.5). The relative values look like they are only refreshed when an element
is moved. Which of the two the game trusts on load is `unverified` and is an
experiment target.

Why the live list uses four anchors and presets only `LeftTop`: `unverified`.



Which anchor a live entry gets (`fitted`, 2026-12-15): the screen quadrant of the element centre, `Left` when `RelativePosX` < 0.5 and `Top` when `RelativePosY` < 0.5. 66 of the 68 live entries with relative values follow it; the two that do not (`Index` 112 and 21) may carry stale relative values. `scripts/research/bdo-layout-manager.html` uses this rule when it writes a preset's positions into the live list.
A corner anchor keeps an element at the same distance from its nearest edge
when the resolution changes; a preset is a plain snapshot.

## Index-to-element map

| Index | Element | Evidence | Status |
|---|---|---|---|
| 32 (`WindowIndex` 0 to 4) | Chat windows | Carries `ChatType`, `FontSize`, `Transparency` | observed |
| 128 to 137 | Skill cooldown slots, `SlotNo` 0 to 9 (`Index = 128 + SlotNo`), each 50 x 50 | See below; all 20 seen in game on the Ninja, 2026-12-15 | confirmed |
| 148 to 157 | Skill cooldown slots, `SlotNo` 10 to 19 (`Index = 138 + SlotNo`), each 50 x 50 | See below; all 20 seen in game on the Ninja, 2026-12-15 | confirmed |
| 91 to 110 | The other set of 20 slots, each 50 x 65, each with `IsPinHold`. Written in the order 100, 91 to 99, 110, 101 to 109 | Quickslots. The user confirmed five quickslots at the positions of `Index` 91, 92, 93, 95, 100; the Kunoichi file has `Key` 0, 1, 2, 3, 5 filled. Fits `Key` 0 = 100, `Key` k = 90 + k for 1 to 9, and by the write order `Key` 10 = 110, `Key` k = 90 + k for 11 to 19 | partly confirmed; per-key mapping fitted on one character |
| 139 | The row of icons at the left edge under the HP bar: mount, pets, maids and others. At `LeftTop` 0, 139 | Named by the user from the screenshots of 2026-12-18 | confirmed |
| 9 | Minimap, 320 x 280 at `RightTop` 327, 20 | Carries `Zoom`, `Alpha`, `SizeX`, `SizeY`; the minimap is at that place in the screenshots of 2026-12-18 | fitted |
| 114 | The row of round icons along the top, right of the HP bar, at `LeftTop` 505, 5 | Position only, same screenshots | unverified |
| 141 | The menu icons at the top right, left of the minimap, at `RightTop` 827, 0 | Position only, same screenshots | unverified |
| 123 | Something beside the minimap, at `RightTop` 405, 70 | Shown in the same screenshots; not told apart | unverified |
| all others | unknown | | unverified |

The HP bar is none of the 85 entries with a position: it stayed on screen
with all of them hidden (2026-12-18). It is either not in the file or one of
the four shown entries without a position, `Index` 3, 86, 87, 138
(`unverified`).

## Visibility (`IsShow`)

Checked 2026-12-18, EU, 3440 x 1440, UI scale 1.00, game closed for the
write. Method and file state:
[`edit-experiments.md`](edit-experiments.md), row of 2026-12-18.

| Statement | Evidence | Status |
|---|---|---|
| The game reads `IsShow` at start for every entry with a position, not only slots | All 45 shown entries with a position were set to `false`. After the start none was on screen until the user turned some back on (user report; four screenshots show no chat, no quest list, no slots) | confirmed |
| The file can hide elements that the in-game Edit UI cannot hide | Of the five entries the user turned back on (`Index` 9, 114, 123, 139, 141), the user reports that the game offers no way to hide four of them; only `Index` 139 can be hidden in game. All five were hidden by the file | confirmed by user report |
| The game lets the user show such an element again | The user turned the four back on in game. On exit the game wrote them `IsShow="true"` with their positions unchanged | observed |
| The game keeps a file-made `false` it was not asked to change | On that exit the other 40 entries were written back `IsShow="false"` | observed |
| Entries without a position | `Index` 3, 86, 87, 138 were left `true`. Whether `false` hides anything there is not tested | unverified |

So a tool that writes this file can offer a "hide" for elements the game
only lets the player show. Which elements the Edit UI cannot hide is known
for those four only.

Quickslot entries in the character file (`observed`, 2026-12-15, all
character files): an empty slot is `QuickEmpty Key Position KeyboardKey Memo`;
a skill is `QuickSlotSkillData Key SkillNo SkillLevel Position KeyboardKey
[Memo]`, with `SkillLevel` 1 in all 77 seen. `KeyboardKey` is not the key
the player presses; what it means is `unverified`. In game
(2026-12-15) the labels on the Ninja's quickslots showed the user's own
bindings and ignored the `KeyboardKey` written in the file, and `Key` 0 was
QS1.

The real binding is in the same character file, in the `ShortcutKey` block:
`ShortcutKey_Action_Key InputType="QuickSlotN" Alt IgnoreFuncKey keyCode`,
with a Windows key code (49 = "1", 112 = F1, 0 = none). Checked 2026-12-16,
read only, by the agent: the Ninja's backup of 2026-12-15 16:35 holds 1 to 5, F4, F1,
8, 9, 0 for `QuickSlot1` to `QuickSlot9` and `QuickSlot0`, exactly the labels
seen in game that day. `QuickSlot0` is the tenth slot. All 28 character files
have the block (20 quickslot entries each). `QuickSlot10` is read as slot 20,
`unverified`.

A keyboard line has four attributes: `InputType`, `Alt`, `IgnoreFuncKey`,
`keyCode`. Nothing for Shift or Ctrl. `Alt="true"` makes the key work only
together with ALT. `IgnoreFuncKey` is `false` everywhere seen; its meaning is
`unverified`. Writing a key there works and the game keeps it, also with ALT
([`edit-experiments.md`](edit-experiments.md), "Quickslot keys").

The game's "Set Hotkey" window (read from the owner's screenshots of the
Kunoichi and the Ninja, EU, 2026-12-20, not published) accepts F1 to F12, 1 to
0, the 26 letters, Tab, left Shift, Space and `/`. Grey, not accepted: Esc,
`~`, `-`, `+`, Backspace, `[`, `]`, `\`, Caps Lock, `;`, `"`, Enter, `,`, `.`,
right Shift, both Ctrl, both Windows and both Alt. A grey key can still have
an action: Enter opens the chat. A key in use is red there, a free one white,
and on both characters that matched the `ShortcutKey` block. The window shows
8 in red when only ALT + 8 is used.

### The other keys of a character

`observed`, 2026-12-20, EU, read only, on the 28 character files; counted
with one-off commands, not kept.

| Fact | Value |
|---|---|
| Block | `<ShortcutKey Version="15">` in 26 files; `Version="14"` in 2 files, both last written 2026-12-14 |
| Keyboard lines | `ShortcutKey_Action_Key` (64 in a version 15 file, 60 in version 14) and `ShortcutKey_UI_Key` (54, and 52), all with `InputType`, `Alt`, `IgnoreFuncKey`, `keyCode` |
| Controller lines | `ShortcutKey_Action_Pad`, `ShortcutKey_UI_Pad`, `ShortcutKey_Action_Pad_Func1`, `ShortcutKey_Action_Pad_Func2`; no `keyCode` |
| `keyCode` 1 and 2 | on `Attack1` and `Attack2`: the mouse buttons, not keyboard keys |
| `Alt="true"` | on no line of the 28 files |
| Names (`InputType`) | movement and combat (`MoveFront`, `Jump`, `Dash`, `Kick`, `GrabOrGuard`, `WeaponInOut`), the camera, `QuickSlot0` to `QuickSlot19`, windows (`Inventory`, `Skill`, `WorldMap`, `Guild`, `Mail`, `Pet`), and names that do not say what they do (`Complicated0` to `Complicated3`, `KBAction1` to `KBAction3`, `Removed51` to `Removed54`) |

What each name does in game is `unverified`: the app's words for them
(`src/data/gameActions.ts`) are read from the name alone.

The Ninja's file, its own quick slot keys left out, gives the same keys as
the game's "Set Hotkey" window showed in red and white on 2026-12-20 (computed
with `characterKeys` of `src/data/gameCharacters.ts` on a copy of the file):

| Colour | Keys |
|---|---|
| Red | F2, F3, F5 to F9, every letter, Tab, left Shift, Space |
| White | F1, F4, F10 to F12, 0 to 9, `/` |

A quickslot is drawn as a key label in the top 15 px of its 50 x 65 box and
the 50 x 50 icon under it (`observed`, user screenshot, 2026-12-15).

Evidence for the cooldown mapping. The per-character file has 20
`SkillCoolTimeSlot` children (`SlotNo` 0 to 19, `SkillNo` 0 when empty) and
20 `QuickSlotData` children (`Key` 0 to 19). Skill names from
<https://bdocodex.com/us/skill/ID/>, checked 2026-12-14.

| Character | Filled `SlotNo` | Where `128 + SlotNo` / `138 + SlotNo` puts them |
|---|---|---|
| Ninja | 0 to 7, 19 (9 skills) | One compact group of 9: `Index` 128 to 135 and 157, x 2066 to 2269, y 384 to 585 |
| Kunoichi | 0 to 8, 11 to 15, 17 to 19 (17 skills) | The same group of 9, plus 8 in a grid: `Index` 136, 149 to 153, 155, 156, x 2314 to 2464, y 406 to 606 |

The user reports two clusters of skills right of centre, slightly above the
middle, on the Kunoichi. That is what this mapping predicts.

## When the game writes the files (`observed`, small sample)

| Time (2026-12-14) | File written | What the user was doing |
|---|---|---|
| 10:12:42 | Kunoichi character file | Unknown; game started 10:09 |
| 14:36:44 | Account file, Ninja character file, `.bdcp` | Playing the Ninja |
| 14:49:43 to 14:49:48 | Account file, `.bdcp`, then Ninja character file | About when the user left the Ninja for the Kunoichi |
| 14:53:39 | Nothing since 14:49:48 | Playing the Kunoichi. Its file still dated 10:12:42 |

So the newest character file is **not** a safe way to find the logged-in
character: a character's file can stay untouched for minutes after login.
What triggers a write (leaving a character, a settings change, a timer) is
`unverified`.

## In-game Interface Edit Mode (`observed`, screenshots)

Added 2026-12-15 from three screenshots by the user (EU, 3440 x 1440,
Drakania): one in play, two in Interface Edit Mode at interface scale 100%
and 120%.

| Item | Seen |
|---|---|
| Presets | "Load Preset": Preset 1, Preset 2, Preset 3. On-screen note: "You can save up to 3 presets" |
| Scope | On-screen note: "UI changes will be applied to all the characters in the account" (matches the account-level `UIData`) |
| Interface Scale | A slider with ends 50 and 200, shown as "Interface Scale (100%)" and "(120%)" |
| Options | Combat Focus Mode, Disable Mode (label cut off), Custom HP Bar, Adjust Camera (View), Auto-align Quick Slots (on), Show Grid |
| Buttons | Save (ENTER), Reset |
| Slot labels | Cooldown slots labelled `CD1` to `CD20`; quickslots `QS1` to `QS19` and up (some shown `[Off]`) |
| Other named elements | Skill Cooldown, Skill Guide ("Only displayed in combat areas"), Display Current Key Input, Skill Log, Kill Notification, Buff List, Quick Slot, Item Drop Log, Rare Item Drop Log |
| Input guide | In play, a text shows under each cooldown slot (for example `S+F`). It is the player's own memo, see `SkillCoolTimeMemo` below |
| Look of the input guide | Measured by eye on two frames of the owner's recordings of 2026-12-15 19:33 and 2026-12-18 20:03 (not published), EU, 3440 x 1440, where touching slots of 50 px are 62 px apart (columns +24%), so UI scale 1.00. One line, never wrapped or cut, centred on the slot, white with a thin dark outline. Capitals 10 px high, so letters of about 14 px; their middle is about 34 px under the middle of the slot, 9.5 px under its bottom edge. `W+LMB+RMB` is about 90 px wide and goes past the slot on both sides; in the second frame `S+RMB` and `hold S+RMB` overlap. No text under a quickslot: it has only its key, in light blue, at the top centre above the icon. Measured again on two screenshots of the owner of 2026-12-22 20:47 and 20:48 (not published: they show the chat), EU, 3440 x 1440, a Drakania with slots about 62 px apart, at UI scale 1.00 and 1.25. At 1.00: the picture of a skill, with its frame, is 40 x 40 px in the middle of its 50 px slot, in cooldown slots and in quickslots; capitals are 10 px high and start 9 px under the picture, so their middle is 34 px under the middle of the slot, as above; the next picture, 62.5 px lower, starts 3 px under them. At 1.25 every size is 1.25 times as big (picture 50 px, capitals 12 to 13 px, 12 px under the picture) and the slots stay where they are, so the rows close in; there the pictures of a row cover the texts of the row above, and a text covers the text beside it |

So the game offers four layouts to write to: the live one ("general") and
Preset 1 to 3. Which `UISettingPresetN` block is which in-game preset:
"Which preset is which", below. The input text is the player's memo per skill (next section).

### Which preset is which

`confirmed`, 2026-12-23, EU, 3440 x 1440, UI scale 1.00, read only, game
running. The owner said which character each in-game preset is for, before the
file was read. The slots each block shows are the slots that character has
filled:

| In game | Owner's layout | Block | Slots shown | Fits because |
|---|---|---|---|---|
| Preset 1 | Succession Ranger | `UISettingPreset0` | 17 cooldown, 7 quick | columns, as in the Ranger's description (`../ui-layout/reference-layouts.md`); quickslots 1 to 4 filled and shown; cooldown slots 9 and 15 empty and hidden |
| Preset 2 | Awakening Drakania | `UISettingPreset1` | 20 cooldown, 8 quick | the three rows of the screenshot of 2026-12-15, with Legacy in the 20th quickslot |
| Preset 3 | Succession Kunoichi | `UISettingPreset2` | 20 cooldown, 11 quick | a screenshot of the owner of the same day (not published: it shows the chat): skills, places and the keys 1, 2, 3, 4 and F4 |

The live layout differed from Preset 3 in 5 quickslots only. A shown slot can
be empty, or hold an item (`QuickSlotItemData`).

`Key` 19 is `Index` 109: Legacy is where the owner's screenshot has it.

## Input guide text: `SkillCoolTimeMemo` (`observed`, 2026-12-15)

The text under a cooldown slot is not generated by the game. It is a memo
the player writes per skill, stored in the per-character file:

```
<SkillCoolTimeMemo Version="1">
	<SkillCoolTimeMemo SkillNo="7010" Memo="S+F"/>
	...
</SkillCoolTimeMemo>
```

| Property | Observed |
|---|---|
| Where | `UserCache\<account>\<n>\<character>\gameVariable.xml`, one block per character; empty (`<SkillCoolTimeMemo Version="1"/>`) on characters with no memos |
| Key | `SkillNo` (the skill, not the slot), so a memo follows the skill to any slot. It is a **base skill number, not the rank id** used in `SkillCoolTimeSlot`: memos written under rank ids were re-keyed by the game on exit (2026-12-15), for example Fox Claw 4720 to 958. Where a skill's rank id and base number are the same (Cut Throat 2078, Red Rain 4724) nothing changed. How to find the base number without the game: `unverified` |
| Sample | The Drakania file: 21 memos, for example `S+F`, `F (S+RMB)`, `(LMB)+RMB`, `(S)+LBM` |
| Shift arrow | The user types a Shift arrow; the file holds `??` in its place (`??+E`, `(??)+LMB`, `?? + F`). The arrow is lost on save, matching the ASCII-only bytes of these files, and the game shows `?` |
| Non-ASCII memo | Written as UTF-8 with the game closed (2026-12-15), the Shift arrow (`E2 87 A7`) shows as several garbled characters, and the game writes the same bytes back on exit. So it does not read memos as UTF-8. Encoding `unverified` |
| Line ending | CRLF in every memo block read on 2026-12-15 at 16:40 (two characters, the Drakania sample included). An earlier read the same day saw LF; the game has rewritten the files since. Entries are sorted by `SkillNo` |

So an app can set the input guide by writing memos, with the game closed,
under the same conditions as positions (decision 0002). Writing
memos is not tested. A Shift arrow cannot be stored; the text would need
`Shift` or another ASCII form.

## Character names and classes

Not stored in any file under `Documents\Black Desert` (`observed` 2026-12-15: searched the account file, the lobby file, the per-server file and a character file for names or a class field). The account file's `CharacterOrderList` gives the roster order as `CharacterNo` and `Order`. A tool can tell a character by its face portrait (`FaceTexture`), its file date, or the skills in its slots. The class and spec are worked out from those skills: on 28 character files, the right class for all 25 with a skill placed ([skill-classes.md](../skill-classes.md), 2026-12-20).

## Open questions

- In-game confirmation of the quickslot `Key` to `Index` mapping for `Key`
  10 to 19 (0 to 9 confirmed on the Ninja, 2026-12-15).
- What triggers a write of the account file and of a character file, and
  how to tell which character is logged in.
- Meaning of `IsPinHold`, `IsCombinedToMainPanel`, `DynamicPanelScale`.
- Whether the game reads `Pos*`, `RelativePos*`, or both.
- What `.bdcp` contains and whether it overrides the XML.
- Whether any local file holds character names. None holds the class
  either, but the skills placed in a character's file tell it for most
  characters: [skill-classes.md](../skill-classes.md).
- Whether a `ShortcutKey` block of version 14 means the same as one of
  version 15. Its lines have the same attributes; the app reads only 15.
- What a preset looks like in the file when nothing was ever saved to it: all
  three of the owner's hold a layout.
- Which entry, if any, is the HP bar, and what `Index` 3, 86, 87, 138 are.
- The full list of elements the Edit UI cannot hide (four known: `Index` 9,
  114, 123, 141), and what `Index` 114, 123 and 141 are by name.
- Whether a preset entry's `IsShow="false"` hides such an element when the
  preset is loaded in game.
- How the base skill number that keys a memo relates to the rank id (Fox
  Claw 4720 to 958): needed to write memos for skills not yet seen in a file.
