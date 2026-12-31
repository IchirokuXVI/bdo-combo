# 0094: One set of stats, in a dialog from the navbar, and a navbar with no menus

Status: accepted
Date: 2026-12-31
Decided by: project owner (chat, 2026-12-31, with mocks 191 to 202). Points 1 to 4, 6, 7 and 9 are the owner's; the rest was proposed by the agent and accepted with them. Points 11 and 12 were added by the owner later the same day

## Context

Parameters are one set for every combo ([0058](0058-parameters-typed-before-consumables.md), point 10), but they are a tab of the combo builder, so they
look like a part of the combo being built. The owner asked whether each combo should have its own. Players change crystals, lightstones and
consumables for each grind zone, so a combo can be made with other stats than the ones they have now.

## Decision

1. **One set, called Stats.** Every figure in the app uses it: cards, order, pages, builder and generator. No set for each combo, and no named sets.
2. **Stats and Characters are at the right end of the navbar.** Each opens a big dialog over the page the user is on. Stats has the whole form of
   today's Parameters. The Parameters tab of the combo builder and the Characters button of the Library go. Backups stays in the Library.
3. **The navbar has no menus:** Browse, Library, Combo builder, Skills. On a phone it is **one row**: the app's name, Browse, Library, Builder, and a
   menu button (an icon, "More" for screen readers) with Skills, Characters and Stats. There the combo builder is "Builder" and Library has no number of saved
   items. It fits from 360 px. On Skills the diamond is under the menu button.
4. **A combo keeps the stats it was made with**, as a note. Only its page says so, and only when they are not the user's: zone, AP and attack speed, with
   "See it with those stats". This message and "Too fast for this combo" are as wide as the page. Then the figures, the chart and the player use them until "Back to my stats".
5. That view is not remembered: leaving or reloading the page goes back to the user's stats (not on a shared page, point 11). It changes no stats and no combo. The box keeps its place and size.
6. **"Too fast for this combo" is about the user's own attack speed**, also while the combo's stats are shown.
7. Changing Stats changes them for every combo, from wherever the dialog was opened.
8. The line under the figures says whose they are: "With your stats", "With typical stats" (none set yet) or "With this combo's stats". The first two have a
   button that opens Stats.
9. **The dialog shows a combo's figures only when it is opened on that combo's page or in the builder**: DPS, duration and attack speed needed above the form, and
   what each row adds to the DPS. Opened from Browse, Library or Skills it has none of them. The skill add-ons are those of the class and spec of the page.
10. **What is kept with a combo:** all of its Parameters, with the add-ons of its own class and spec only. The builder writes them when it saves a combo. Editing
    the name or the characters does not change them. A ready-made combo, one saved before this, and one from a link without stats have none.
11. **A combo shared with stats opens with the shared stats**, not with those of the person who opens it ([0093](0093-sharing-with-links-and-images.md), point 5). It is the one page that starts with
    other stats than the user's. It has the message and the switch of point 4, "Back to my stats", and the warning of point 6 is about the user's own speed there too. A reload starts
    with the shared stats again. Opening it changes no stats of the user.
    Someone who has set no stats goes back to the typical ones: the button is then "See typical stats".
12. **No warning about attack speed while the user has set no stats**, anywhere in the app: a combo's page, a shared one, the combo builder, and the icon on a card. This
    holds for "Too fast" and "Too slow". A new user never set the attack speed it speaks of, so it would only confuse. "Attack speed needed" still shows, and the figures stay as
    they are: at the highest attack speed that works. "Has set no stats" is that of point 8.

## Alternatives considered

- Stats for each combo, used for its figures: two combos could no longer be compared, and there would be two forms to keep apart.
- Named sets, one for each zone: refused by the owner, too much for a user to keep up to date.
- Stats and Characters as pages: the owner chose dialogs, so the user stays on the combo.

## Consequences

- The address `#/builder/parameters` goes. It opens the builder.
- A record of a combo gets one more optional field, so it is also in an export and in the game's folder. It is never in a link: "Share with my stats" sends the user's own
  ([0093](0093-sharing-with-links-and-images.md), point 5).
- To change with the build: [app-screens.md](../app-screens.md) ("Navbar", "Parameters", "The game's folder, characters and backups"),
  [design-standard.md](../design-standard.md) ("Page header"), [saved-data.md](../saved-data.md). Mocks 191 to 202 replace 125 to 132.
