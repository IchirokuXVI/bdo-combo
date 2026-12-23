# 0054: The Library shows the layouts saved in the game

Status: accepted
Date: 2026-12-23
Decided by: project owner (written by an agent; the owner approved the design,
mocks 78 to 87, and accepted this record the same day)

## Context

The game keeps up to four layouts for an account: General, which is the one in
use, and Presets 1 to 3. The owner wants to see them in the Library and to
save them. The game's account file holds only the places of the slots and
which slots show. The skills, the notes and the keys are in each character's
file ([format.md](../../docs/research/ui-file/format.md)), so a layout from the
game has no skills of its own.

## Decision

Rows marked "owner" were asked for by the owner. The others are the agent's,
in the design the owner approved.

| No. | Topic | Rule | From |
|---|---|---|---|
| 1 | Where | A section "In the game" in the Library, under the folder bar and above the saved items, which get the heading "Saved in the app". The filters are the saved items' only | owner |
| 2 | Folder not connected | The section and both headings are not shown at all | owner |
| 3 | What it shows | One big preview at the left, General at the start. The other three are small previews at the right; pressing one shows it big, and General takes its place. An empty preset says "Nothing saved" and cannot be pressed | owner; General's place: agent |
| 4 | Room | On a 1920 x 1080 screen, part of the saved items shows without scrolling | owner |
| 5 | Editing | None. The user saves the layout and edits the copy | owner |
| 6 | No page | A layout from the game has no page of its own. It is seen larger on the full screen | owner |
| 7 | Character | "Show the skills of" chooses the character whose skills, notes and keys show, for all four layouts. It is chosen already when the account has only one. The choice is kept in local storage. With none chosen, slots show their numbers | owner; one choice for all four: agent |
| 8 | Notes | The notes the user set in the game show with the skills, on the big preview and the full screen. There is no switch for them, and no row spacing is added. A slot with no note shows none | owner |
| 9 | Already in the app | A layout counts as in the app when its slots are in the same places as those of a ready-made or saved layout, also at another row or column spacing. Other skills do not make it another layout; the app says how many slots differ. How near the places must be: at most 2 px, in [app-screens.md](../app-screens.md), "When two layouts are the same" | owner asked for the check; the rule: agent, approved; the 2 px: agent, the owner left it to the agent ("it should be pretty close") |
| 10 | What the user can do then | "Open it" opens the layout of the app. "Save" stays, except when the Library has it with the same skills: then there is nothing to save. The Save dialog repeats the warning, with "Open it instead" | owner; the exception: agent |
| 11 | What is saved | The places with the character's skills, notes and keys, or only the places. An item in a quick slot, such as a potion, is left out. With only the places, the user chooses the class (mock 87). The copy keeps the gaps the layout has in the game | agent; the class and the gaps: agent, approved by the owner |
| 12 | Full screen on cards | Every layout card, on Browse and in the Library, has a full screen button beside its other buttons, not on the picture, where it would cover slots. Combo cards have none | owner; the place, and combo cards: agent |
| 13 | How that full screen opens | For a layout from the game: showing every slot. This is an exception to the rule that the full screen opens on the whole screen on a computer: at that size a note is about 8 px high on a 1920 x 1080 screen | agent, approved |
| 14 | Spacing | A layout saved from the game remembers the spacing its slots have, found from its two nearest slots. Rows and Columns start on it, nothing moves until the user changes them, and lowering them takes the gaps away. When no spacing was saved, as in the game's files and in the app's other layouts, the app works it out the same way. The data shape changes freely, with no converter, because nobody uses the app yet ([decision 0036](0036-converters-start-when-the-owner-says.md)) | owner; how it is found: agent |

## Alternatives considered

- Four previews of one size in a row: the first version of the mock. The owner
  asked for one big preview instead.
- A page for each layout from the game, with lists of its slots: dropped by the
  owner. The full screen shows the same, without a list.
- Count a layout as the same only when the skills match too: the skills belong
  to the character, so the same layout would be new for every character.
- The full screen button on the picture: it covered a slot.
- Spacing below 0%, to take gaps away: the number that undoes a spacing is
  another one (-20% for +25%), and is often not a step of 5%.

## Not decided here

- How the app tells an empty preset from a saved one, and which block of the
  file is which preset (`unverified`, `format.md`).
- What a phone shows: it cannot reach the folder, so it has no such section.

## Consequences

- The app must read places from the account's file and turn them into the app's
  slots, the opposite of what applying a layout does.
- The full screen opens from cards, so it also needs a bar with no play
  controls.
- [app-screens.md](../app-screens.md) and [saved-data.md](../saved-data.md)
  hold the details.
