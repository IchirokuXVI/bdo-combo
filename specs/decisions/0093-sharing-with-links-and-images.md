# 0093: Sharing with links and images, with no backend

Status: accepted
Date: 2026-12-31
Decided by: project owner (chat, 2026-12-31, with mocks 186 to 190). Points 1, 5, 6 and 7 are the owner's; the rest was proposed by the agent and accepted with them. "Share with my stats" in point 5 was added by the owner later the same day, and its details accepted then

## Context

The combo page has a Share button that does nothing yet. The app has no backend
([0024](0024-this-repository-is-the-frontend.md)), and what a user saves is only in their browser, so an address such as `#/saved/<id>` opens nothing for
anybody else. A chat app makes the preview of a link from the page's HTML. It does not run the app, and the part of an address after `#` is never
sent to the site ([RFC 9110, 7.1](https://www.rfc-editor.org/rfc/rfc9110#section-7.1)), so a user's own layout cannot be in a preview without a server.

## Decision

1. **Share** is on the page of every combo and layout. It opens a window with the link and an image of the layout, each with its own copy button.
2. **What is shared** is what the page shows: the combo, the layout beside it and the inputs of their link, with changes that are not saved yet.
3. **Two kinds of link:**

   | The page shows | Link | Preview in a chat |
   |---|---|---|
   | only ready-made items, unchanged, without stats | `<site>/combo/<folder>/<id>/`, `<site>/layout/<folder>/<name>/` (the id `ninja-succession:c1` is `ninja-succession/c1`), with `?layout=` or `?combo=` where the page has it | yes |
   | anything saved or changed, or with stats (point 5) | `<site>/#/shared/<version>.<data>`: the items as JSON, compressed (`deflate-raw`) and written in base64url | the same for all, with no layout |

4. **`<version>`** is the `version` of a record. The data goes through the checks and converters of a record
   ([saved-data.md](../saved-data.md), "Reading"), so there is one set of rules. When converters start is still decision
   [0036](0036-converters-start-when-the-owner-says.md): until then an old link may stop opening.
5. **Stats are in a link only when the user turns on "Share with my stats"** in the window of a combo. Without it each person sees the damage they
   would really do with their own stats. With it the link also has the user's stats ([0094](0094-one-set-of-stats-and-a-flat-navbar.md)), and **the combo opens directly with
   the shared stats**, not with those of the person who opens it. That page says so, and can switch to their own.
   - It is off each time the window opens, because the link then shows the user's AP and gear. It cannot be turned on while the user has set no stats.
   - What is added is all of the user's Parameters, with the add-ons of the combo's class and spec only. Never the stats the combo was made with.
   - Such a link has no preview of its own, also for a ready-made combo: the preview would show the DPS of typical stats.
   - A layout's page has no such switch.

   Characters (their records have the account's number), record ids and `from` are never in a link.
6. **The image** shows the layout, then the name, class and spec, **DPS (%/s) and time**, then the combo's skills in order. The two figures are the ones on
   the page at that moment, or those with the user's stats while "Share with my stats" is on, so image and link agree. It never shows the zone or the AP. Skills go from left to right and every row starts at the first column. A combo with **no
   layout has no background**: only the texts and its skills, larger, and the image is as high as they need. A layout with no combo has no figures.
   The background is the app's own screenshot. A user who has set a screenshot of their own gets a button to use it instead, and
   back. Theirs is never on at the start, and a line then asks them to look for chat and names. It stays in their browser: only the copied image has it.
7. **Previews are for ready-made combos and layouts only.** The build makes a small page with the preview's texts and an image for each, with the figures of typical stats. The page
   sends a person on to the app.
8. **Opening a shared link** shows the same page, marked "Shared with you, not saved". Nothing is saved until Save. What is saved gets new ids, so it
   never replaces an item of the user. Shared stats are saved as those the combo was made with (0094, point 10); its saved page opens with the user's own, like any other.
9. A link that cannot be read says so, and says apart when a newer version of the app made it.

## Alternatives considered

- A small server that draws the preview of any layout: automatic for everybody, but it is a backend, and it would see what is shared. It can come later; links already sent keep working.
- A service that stores the data behind a short link: an outside service, and links die with it.
- A file to send: Export does this already, but it holds every record of the browser, characters included.
- One button that copies link and image together: whether a chat app then pastes both is `unverified`.

## Consequences

- Links are short enough for a chat message, also with stats. Discord takes [2,000 characters](https://boldlytype.com/blog/discord-character-limit). Whole links, `computed` 2026-12-31 with a
  one-off script over the 9 ready-made combos and 5 layouts:

  | Shared | No stats | With every stat, tick and add-on set |
  |---|---|---|
  | a combo alone, the longest | 277 | 966 |
  | a combo and its layout, the longest | 842 | 1,523 |
  | made up to be heavy: 40 steps, 40 slots, 20 keys, 20 long texts, names of 60 letters | 1,403 | 2,114; 1,971 with the stats as a list without field names |

  So the stats are written as a list. A link can still be longer than 2,000 with more than that; it opens all the same, but may not fit in one Discord message.
- The ids of ready-made items are now in links in chats, not only in users' files. Renaming one breaks its link.
- The build needs a browser (Playwright, already used by the tests) to draw the images, also in the deploy workflow.
- A preview's image and texts change only with a deploy, and a chat app may keep the old one for a while.
- To change with the build: [app-screens.md](../app-screens.md) (the Share window, the shared page), [saved-data.md](../saved-data.md) (the data
  in a link, "Old formats") and the commands and folders in [AGENTS.md](../../AGENTS.md).
