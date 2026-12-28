# 0073: Dragging a skill in the Timeline changes its hits

Status: proposed
Date: 2026-12-26
Decided by: project owner asked for it (chat, 2026-12-26): points 1, 2 and 3.
The agent chose the points marked "agent"

## Context

[Decision 0067](0067-leaving-a-skill-after-some-of-its-hits.md), point 6, left
the combo builder with no control for the number of hits a skill lands, until
there was a better design. The owner then asked to drag a skill in the
Timeline to make its time shorter or longer, so that users choose how many
hits it does.

## Decision

1. In the Timeline of the combo builder, the bar of a skill is dragged to the
   left or right to change how long it is used, and with it how many hits it
   lands. What comes after it moves with it.
2. It takes only lengths the game allows: never shorter than the first way out
   into the next skill, never longer than its last hit needs.
3. The aim is the number of hits. So the bar has one length for each number of
   hits of decision 0067, points 1 to 4, 0 included, at its shortest time, and
   goes from one to the next (agent). A way out stays open once it is open, so
   the game allows the frames in between too, but they only lose time.
4. A length at which the next skill is still on cooldown is not offered: a skill
   is played in full before a wait, so it could not be kept (agent). A skill
   further on can still turn grey, or get a wait with "Allow waits" on, as after
   any other change ([decision 0016](0016-combo-builder-editing.md)).
5. The last skill, one before a wait, and one whose file does not say when its
   hits land have one length and cannot be dragged (agent).
6. While it is dragged only the timeline changes. Letting go is one change of
   the combo, which one Undo takes back; Escape cancels it. The left and right
   arrow keys do the same. On a touch screen only the selected skill is dragged,
   so a swipe still scrolls the timeline (agent).

This replaces "There is no control to change the number for now" in point 6 of
decision 0067. The rest of 0067 stays, also that a number goes back to all hits
when the skill after it no longer allows it.

## Alternatives considered

- **Any frame between two ways out.** It loses time for no hit, and a saved
  combo keeps a number of hits (`2157:1`), not a time.
- **Turning the combo grey where the next skill is not ready.** The dragged
  skill would then be the last one counted, and be drawn in full: the opposite
  of what the user did.

## Consequences

- Holding a key for more hits is not covered: the data has one way of using each
  start ([decision 0057](0057-scoring-a-class-from-the-game-files.md), point 2).
- About 1 pair of skills in 10 has more than one length (12,860 of 135,995 cuts
  of the 58 files, `computed` with a one-off count of the cuts with an `early`
  and an `after_hits` or `between`). The others cannot be dragged.
- `app-screens.md`, "Timeline", and `design-standard.md`, "Combo timeline", are
  updated with the code.
