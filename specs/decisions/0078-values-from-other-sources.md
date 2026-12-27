# 0078: Every value that is not from the game's files is on one page

Status: accepted
Date: 2026-12-27
Decided by: the owner (chat, 2026-12-27), who gave points 1 to 4; the name of
the page and the points marked "agent" are proposals the owner has not
confirmed

## Context

The page "Our changes" listed only what we corrected by hand
([decision 0056](0056-our-own-values-over-the-game-files.md)). The app also uses
values of class sheets
([decision 0076](0076-figures-only-a-class-sheet-has.md)), the HP of monsters
from videos, and what other sites give for zones, items and add-ons. Nowhere
could a user see which those are.

## Decision

1. **The original value is kept** beside the one the app uses, whatever the
   source of ours is. Where the files give none, it says "no value".
2. **One page lists every value the app uses that is not from the game's
   files.** It takes the place of "Our changes".
3. **Each has its source.** A test of the owner reads "Tested in-game by" and
   the name.
4. **A source that can be linked is linked**: a video, a class sheet, patch
   notes, a site.
5. The page is called "Other sources" (agent; the owner asked for proposals).
6. What a site gives as a whole is one line with its number of values, such as
   "103 zones", not a line for each (agent).
7. A skill's figures on the Skills page count the hits a Succession passive
   adds, as the combo builder does (owner: the lower figure was an error).

This widens point 3 of decision 0056: a source may be anything that can be named.

## Alternatives considered

- "External values": the owner does not quite like it.
- "Inconsistencies": most of these values disagree with nothing, the files just
  give none.
- A line for each of the 103 zones and 38 items: Parameters already shows them,
  and they all have the same source.

## Consequences

A new kind of value needs its source in the data, in the form
[`research-data-files.md`](../research-data-files.md) gives, and a line on this
page. `research_data.py` fails for a monster without one.
