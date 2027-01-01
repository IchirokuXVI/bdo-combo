# Plan 35: several slots at once, and a skill in any slot

Written: 2026-12-31. This plan is disposable. Durable results go to `specs/`.
Status: screens 211 to 220 and [decision 0095](../specs/decisions/0095-several-slots-and-any-slot.md) are accepted (owner, 2026-12-31). The steps below are
proposed. Nothing is built.

Read `AGENTS.md` first, then decision 0095, screens 211 to 220 with their notes in [docs/design/README.md](../docs/design/README.md),
"Telling slots apart while editing" in [app-screens.md](../specs/app-screens.md), [ui-workflow.md](../specs/ui-workflow.md) and
[design-standard.md](../specs/design-standard.md).

## Goal

In an unlocked layout the user selects several slots and moves them together, changes which slot a skill is in, and gives a skill to a slot
that is not on the layout.

## The three pull requests

| | Title | Screens | Needs |
|---|---|---|---|
| A | `feat: select and move several slots of a layout` | 211 to 214 | |
| B | `feat: move a skill to another slot` | 215 to 217 | A merged: both change `ComboPage.tsx` |
| C | `feat!: set a skill in a slot that is not on the layout` | 218 to 220 | B merged: its window has B's button |

Plans [33](33-share.md) and [34](34-stats-and-navbar.md) (Share, Stats) also change `ComboPage.tsx` and `app-screens.md`. Any order works, but not two at the same time.
If Share is built first, C also has to try a shared layout with a slot that is not shown.

In each part, look up the components first (`component-docs`), then write the stories (`write-stories`), as `AGENTS.md` says. Specs change in the
same pull request; when C is done, the row of 0095 in "Accepted, not built yet" goes.

## Part A: several slots

1. **`ViewEditing` in `LayoutView.tsx`.** `selected` becomes a list of names, `onSelect` takes a list, `onMove` takes a list of `{ name, to }`, and
   `dragging: 'view' | 'select'` is new. `ComboPage` keeps the selection and the mode. Lock clears both.
2. **The gestures**, as the table of screen 214. "Held" is `ctrlKey`, `shiftKey` or `metaKey`, read at the press.
   - Keep the numbers of today: 4 px before a press is a drag, 8 px around an icon takes the slot.
   - A rectangle is kept in the layout's px, not the screen's, so the wheel can zoom while it is drawn. It takes a slot when it overlaps the
     50 px square where the slot is drawn, spacing included.
   - The slots it would take are marked while it is drawn. Escape drops it and puts the selection back as it was before the press.
   - Press on one of several selected slots: nothing changes until the pointer is lifted, because it can become a drag. Lifted without a drag,
     only that slot stays selected; with Ctrl or Shift it is taken out.
   - The middle button moves the view in both modes. `onPointerDown` returns early for it today; also stop the browser's own scrolling.
   - A second finger still zooms, and drops a rectangle or puts held slots back.
   - Arrow keys work with Ctrl or Shift too. Today they return on `ctrlKey`. Alt and Cmd stay the browser's.
3. **The click after a press.** The slot's `onClick` also calls `onSelect`, for the keyboard. Harmless today; with Ctrl it would take the slot out
   again right after the press added it. Let it act only when `event.detail` is 0. Try Space and Enter with Ctrl and Shift, and write in the spec what works.
4. **Moving.** New `moveSlots` in `layoutEditing.ts`: the dragged slot goes to `savedAt(...)`, every other one moves by the same difference of saved
   places. Never round the others on their own: with slots off the grid their distances would change. `held` in `LayoutView` becomes a list.
   Dashed outlines show where they were (213).
5. **The box** shows with exactly one selected slot. With several, the ring is inside the slot's edge, so it does not cut the names (211 to 213).
6. **`SlotList`**: `selected` becomes a list. Pressing a row selects only that slot, as today.
7. **`PlayBar`**: the two buttons joined, left of the view buttons, only while unlocked; pressed state and names "Move the view" and "Select slots".
   The help text has the four texts of 214 and keeps its room, so no button moves. "11 slots selected" is said to screen readers.
   Check the bar at 768, 1024 and 1440 px, with and without a combo.
8. **Specs**: `app-screens.md` ("Telling slots apart while editing": the table of 214 goes there), `design-standard.md` (the two buttons, the rectangle,
   the ring of several).

| Test | The mistake it catches |
|---|---|
| `moveSlots`, by hand: snap on, columns at 20%, one slot on the grid and one 5 px off it, the first dragged two lines | each slot is rounded on its own, and the distance between them changes |
| story: a rectangle over two slots, a second one with Ctrl, a third without | the selection is dropped or kept the wrong way round |
| story: Ctrl and a press on a slot twice | the click after the press undoes it (step 3) |
| story: drag one of three selected slots | only one moves, or the press alone drops the selection |
| story of `PlayBar`: switch between the two buttons | required for an interactive component |

## Part B: the slot of a skill

1. **`changeSlotNumber(slots, from, to)`** in `layoutEditing.ts`. The entry of `from` gets the number of `to`, and goes to the other list when the kind changes.
   An entry at `to` gets the number of `from`. `dx`, `dy` and `skill` stay with their entry, `keys` with its number.
   `inputs` are by skill, so they do not change.
2. **Which slots can be chosen**: a function beside it. No skill with `quickslot: false` ends in a quick slot, in either direction. Not known counts as yes. A slot
   with no skill can go anywhere.
3. **`ChangeSlotDialog`** in `src/components/`, on `WideDialog`, as 216 and 217: both kinds with 20 slots each, the slot of now marked "Now", the message,
   Cancel and "Move skill".
   - Nothing is chosen at the start, and "Move skill" is then not available. The message keeps its room, so nothing jumps.
   - Slots that cannot be chosen are dashed and quiet, and screen readers hear why.
   - Not drawn: a slot with no skill yet, the most likely case after adding one. The line is "Quick slot with no skill yet. Its place on the layout stays.", the button "Move slot".
     An empty slot of the layout at the target: "Q6 has no skill yet" and "The two slots change places."
   - After the move the slot stays selected, under its new name.
4. **`SlotBox`**: the number as the square button of 217, 44 px, with `aria-label` "Q4, change the slot" and the same words as a tooltip. Under the pointer and with the focus:
   the number at half opacity, two arrows drawn apart over it, so that "C20" can still be read. Copy the two paths of the screen: Phosphor's own icon has the arrows closer together.
   The box keeps its height: `BOX.height` in `LayoutView` stays.
5. **`SkillDialog`**: "Move to another slot" over "Remove slot", for every slot. One dialog at a time: it takes the place of the skill window.
6. **Keys stay with the number** (0095, row 12): `removeSlot` no longer drops the key. Unlocked, every quick slot has its key button in the list, as on 218.
   `slotList` in `comboPage.ts` gives no key for a slot that is not on the layout, and `ComboPage` opens the key window only for a slot in `layout.slots`: both must work by name.
   The key picker says which quick slot has a key; check that it also does for one the layout does not use.
7. **Import my keybinds** (row 13): `importRows` covers all 20. Those the layout uses take a key first, then by number. The table has the quick slots
   on the layout, and any other with a key now or after; its title becomes "Keys of the quick slots". The message for a layout with no quick slot goes.
8. **Links.** `changeSlots` in `savedRecords.ts` drops the `steps` of a slot that holds another skill. When that skill is now in exactly one slot that did not
   hold it before, its steps go there instead.
9. **Specs**: `app-screens.md` ("Telling slots apart while editing", "Quick slot keys", "Import my keybinds" with its worked example, the import's row in "Open questions"), `saved-data.md` ("The keys of quick
   slots", "Save changes of a layout"), `design-standard.md` (Slot box, Skill window, the new dialog).

| Test | The mistake it catches |
|---|---|
| `changeSlotNumber`: Q4 to a free Q6 with the key F1; Q8 and a taken Q6; C6 to Q6 | the places are swapped with the numbers, or the key goes with the skill |
| which slots can be chosen: a swap that would put a skill with `quickslot: false` in a quick slot | only the skill that is moved is checked, not the one that comes back |
| `changeSlots`: the steps of a link after a move | a combo lights the wrong slot, or its steps are lost |
| story of `ChangeSlotDialog`: choose a free slot, a taken one, move | required for an interactive component |
| story of the page: add a quick slot, press its number, choose Q6 | the wish that started this |

Two tests change, because the decided behaviour does: `layoutEditing.test.ts`, "stays when its skill changes, and goes away with the slot", and `importKeys.test.ts`, "gives
no key to a quick slot that is not on the layout".

## Part C: slots that are not on the layout

1. **The data** (row 17): `dx` and `dy` of `LayoutSlot` become optional, both or none, and none only with a skill. The check in `savedRecords.ts` says so. `research_data.py` does not change:
   ready-made layouts keep a place for every slot. If plan [36](36-version-2-of-saved-items.md) is released by then, this is a new version of saved items, with a transformer, a sample file and a test.
2. **Then follow the type check.** It finds every use of `dx` and `dy`. A type `PlacedSlot` and one function `placedSlots` keep it in one place. These compile without an error and still have to change:

   | Where | Must |
   |---|---|
   | `layoutSpacing.ts`, `moved` | leave such a slot alone. With no place it computes `NaN`, JSON makes that `null`, and the saved layout can no longer be read |
   | `accountFile.ts`, `applyPositions` | hide it. It shows every slot with a skill today |
   | `applyLayout.ts`, `applyFacts` | `shown` without them; the counts of skills with them |
   | `browse.ts` | counts and pictures without them |
   | `gameLayouts.ts`, `samePlaces` | compare only slots with a place, the count of cooldown slots too |
   | `comboPage.ts`, `stepSlot` | light a slot that shows, never one that does not |
   | `ComboPage.tsx`, `placed` of the bar, `used` | count slots with a place |

   `freeSlot` must keep counting them, else a new slot takes a number that has a skill. `duplicates` counts them too (row 19), and `withUsedTexts` keeps their texts.
   `slotsProblem`, `applyCooldownSlots` and `applyQuickSlots` need no change.
3. **`setSkill` on a slot that does not exist** adds it with no place. **`showSlot(slots, name, at)`** gives it one. **Remove skill** takes the entry away; the key stays.
4. **Where "Show on the layout" puts it**: the grid place nearest to the middle of the view whose square overlaps no other slot, inside the view when there is one. Then the window
   closes, and the slot is selected.
5. **`SlotList`**: unlocked, every row is a button (218). A row with a skill and no place has the warning icon and "Not shown on the layout" in place of its input and cooldown.
   The count says "19 of 20 used, 1 of them not shown."
6. **`SkillDialog`**, as 219: the warning, then "Show on the layout", "Move to another slot", "Remove skill". For a slot with no skill yet, the first only, and no warning.
   "In slot Q14, not shown" in the rows. The map marks nothing.
7. **`ComboPage`**: the line under the layout's name, "2 more slots have a skill but are not shown on the layout"; with one, "1 more slot has a skill but is not shown on the layout".
   Also locked and on a phone (220). A slot with no place can be open in a window, but is never in the selection of part A: nothing on the picture would show it. So the page keeps which slot a window is for apart from the selection; today both are `selectedName`.
8. **The summary of Apply layout** (not drawn, text only): after the sentence on the skills, "2 of these slots stay hidden: they are not on the layout." Only when their choice is on.
9. **Specs**: `saved-data.md` (the shape, an example), `research-data-files.md` ("a saved layout can leave out `dx` and `dy`"), `applying-a-layout.md` ("Which slots are shown"), `app-screens.md`
   (the lists, the skill window, "When two layouts are the same", the summary; the row "A slot with a skill is shown in game when the layout is applied"), `design-standard.md` (List of slots, Skill window).

| Test | The mistake it catches |
|---|---|
| a layout with such a slot goes through `withSpacing` and is read back as a valid record | the `NaN` of step 2 |
| the check refuses a slot with `dx` only, and one with no place and no skill | a record the rest of the app cannot draw |
| `applyPositions` and `applyQuickSlots` with such a slot in Q14: `IsShow="false"`, and the skill is in the character's file | the slot shows at a wrong place, or its skill is not written |
| `samePlaces`: the same layout with one more cooldown slot that is not shown | the app no longer knows a layout it applied itself |
| the free place, by hand: the middle taken by one slot | the new slot lies on another one |
| story of the page: set a skill in Q14, see the warning, "Show on the layout" | the way through it |

## How to tell it is done

- `npm test`, `npm run lint`, `npm run build` and `research_data.py` pass, for each part.
- Each new test was seen to fail first, for the reason in its table.
- In the browser, on a saved copy of "Freestyle": 11 slots selected with two rectangles and moved; saved, reloaded, the same places; a new quick slot
  moved to Q6; a skill set in Q14, applied to a copy of the settings files by hand, and the lines of Q14 looked at.
- The screens beside the build at 1440, and 220 at 390. No sideways scroll, every button at least 44 px, nothing moves when a slot is selected.
- `npm run storybook:stop` at the end.

## For the owner

Worth a try in the game after C, not needed for the build: does a skill in a hidden quick slot still come out with its key? Nobody has tested it. If it does not, the warning should say so.
