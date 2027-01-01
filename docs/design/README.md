# Designs

[`screens/`](screens/) holds the approved design of every screen, one web
page each: the target for development
([decision 0021](../../specs/decisions/0021-designs-as-web-pages-in-the-repo.md)).
Where the design and a spec disagree, the spec wins.

## Reading it

- **To look at it:** open a page in a browser. Make the window 1440 px wide,
  390 for the phone pages (15, 16, 25, 50, 51, 52, 59, 68, 72, 75, 95, 96, 97, 103, 136, 139, 143, 152, 153, 156, 157, 158, 162, 165, 168, 173, 178, 181, 182, 188, 199, 200, 202, 220), 820 for 174, 844 x 390 for page 26,
  or 1920 for pages 78 to 82.
- **To build from it:** read the page's HTML. Spacing and layout are in the
  styles; shared values are in
  [design-standard.md](../../specs/design-standard.md). Build shared
  components from it, do not paste its markup
  ([ui-workflow.md](../../specs/ui-workflow.md)).

The pages are still: buttons do nothing, except a few in 78 to 84,
88 to 97, 144 to 158, 163, 165, 169, 170 and 173 that open another of these pages. Read the specs below for what they
do. The fonts load from Google Fonts, so without internet the text looks
different. The game pictures are in
[`docs/research/ui-layout/`](../research/ui-layout/).

Screen 42 is not a page of the app: it collects the states of the folder bar
and the messages. Nor is screen 53: it collects where the texts of the skills
are shown and chosen. The drawn heads in screens 43 and 58 stand for the face pictures of
the game's folder. Screen 58 is screen 43 with one card per state of the
class and spec the app finds; its card replaces the card of screen 43. Screen 59 is the same card on a
phone, which replaces the card of screen 52. Screens 60 to 68 are later
states of the combo builder; where they differ from 5 and 20 to 22 (the
header, the order of Buffs and Checks, how the combo's icons are laid out),
60 to 68 win. In 65 Ninja Step and Ankle Cutter are drawn with their codes;
the app shows the icon where it has one.

Screens 69 to 72 are Apply layout as it is built. They were drawn while the
owner was away, from [decision 0041](../../specs/decisions/0041-applying-a-layout-and-importing-keys.md),
which the owner accepted on 2026-12-22. The owner approved them the same day, 69 with changes
to its texts: no line about what was not tried in the game, no "Also" in
front of the two choices, and a longer line under "Is the game closed?".
The pages here have those changes, and 70 to 72 have them where they repeat
the same texts. Screen 69 replaces
screen 8: a page cannot see whether the game runs, so a tick box asks
([decision 0033](../../specs/decisions/0033-game-folder-from-the-browser.md)).
Screen 8 is still in the folder; it is no longer a target. Where 69 differs
from 7 (General chosen at the start, the two choices off, the spacing, the
screen, the tick box, the longer summary), 69 wins. Screen 70 shows the
dialog by hand twice: the choices, and the files ready with a button for
each. Screen 71 is not a page
of the app: it collects the states of the dialog and the message in the
Library.

Screens 73 to 75 are Import my keybinds as it is built, where screen 28
does not draw it. They were drawn while the owner was away, from the same
decision; the owner approved them on 2026-12-22. Screen 28 is
approved and stays the target for the dialog with a character chosen; in the
built dialog the table's title is "Keys of the quick slots on this layout",
which the owner approved on 2026-12-22 in place of screen 28's wording.
Screen 73 is the dialog with no folder, after the user chose a file. Screen
74 is not a page of the app: it collects the other states of the dialog.
Screen 75 is the dialog at the width of a phone. A phone cannot reach it:
it has no Unlock, and the button shows only while the layout is unlocked.
It shows when a wide window with the layout unlocked is made narrower than
768 px.

Screens 76 and 77 are the class list with its search field and class icons,
approved by the owner on 2026-12-22. Screen 76 is screen 67 with the Class
field open. Screen 77 is not a page of the app: it collects the states of the
field. They draw 16 of the 32 class icons; the app has all of them.

Screens 78 to 87 are the layouts saved in the game, shown in the Library, and
the full screen button of every layout card, approved by the owner on
2026-12-23, and built on 2026-12-24. Screens 78 to 81 replace screens 41 and 38 for what
is under the folder bar; the bar itself does not change. Screen 85 is screen
11 with the full screen button, and replaces it. Screen 82 has no play
controls, because it shows a layout with no combo. Screen 86 is not a page of
the app: it collects the states. Screen 87 is screen 84 with "Only the places"
chosen. The character names, notes and keys are examples. A phone cannot reach the game's folder, so it has no such section.

Screens 88 to 97 are the Skills page: what the app knows of every skill, and
what we changed by hand, approved by the owner on 2026-12-24. Built; the owner
has not accepted the built pages yet.
Screens 88 to 90 are one skill with each of its three tabs, 91 is a skill with
a value we changed, 92 a skill we left out, 93 the page "Our changes". Screen 94 is
not a page of the app: it collects the states. On a phone the list (95),
the skill (96) and "Our changes" (97) are three pages. The numbers were read from the game's files (client 3554, EU,
2026-12-24), except in 91: that the last three hits of Descending Current do
2360% each is assumed, for the mock only. In 94, `[value]` stands for a value that does not exist yet.

Screens 140 to 143 are the Skills page with a frame of the timeline pressed,
approved by the owner on 2026-12-26 and built the same day; they stay here
until the owner accepts the build. They win over 88 to 91 and 96 for the
timeline and the line over "Cancels into". Screen 140 is Apprehend, 141 a
frame that loses hits, 143 a phone. Screen 142 is not a page of the app: it
collects the states of a row and of that line.

Screens 98 to 103 are Parameters, in the combo builder: the
monster, the user's stats, skill add-ons, equipment and buffs. Approved by the
owner on 2026-12-24, and built the same day; they stay here until the owner accepts the build. Changed the same day at the
owner's request: Black Spirit's Rage and the class buff, skill percent beside the
damage, the attack speed a combo needs, the default ticks. Screen 98 is the whole view, 99 and 100 the
monster field open, 101 the view with nothing typed. Screen 102 is not a page of
the app: it collects the states of the monster field. Screen 103 is the view on
a phone. The typed stats and the combo are examples; the damage is computed for
them with the formula of decision 0053. Zones, items and add-ons were read on
Garmoth on 2026-12-24 (NA/EU):
[parameters.md](../research/damage/parameters.md).
Screens 183 to 185 are Parameters with gear and reforge stones as ticks, approved by
the owner on 2026-12-28 and built on 2026-12-29; they stay here until the owner accepts
the build ([decision 0084](../../specs/decisions/0084-gear-as-ticks.md)). They win over 98, 101
and 103 for "Your stats", "Class passives" and "Equipment and buffs". Screen 183 has
nothing typed, 184 has stats typed from the game's window, 185 is 184 on a phone.
The figures are worked out by the screens and are not those of the app.
Screen 112, approved the same day as 98, is not a page of the app: it collects the
states of a combo's figures, also on a card. Its row with "42% to 72%" is an
example.

Screens 133 to 136 are the timeline of the combo builder: closed, open, its
states, and open on a phone. The owner chose this place among three on
2026-12-24, and decided on 2026-12-25 that a combo's page does not show it.
Built on 2026-12-25; they stay here until the owner accepts the build. Screen
135 is not a page of the app: it collects the states, each with a title and
a message that the page already shows above the timeline. Only the part from
"Timeline" down to its legend is the target: the rest of 133, 134 and 136 is
a shortened copy of older screens. Their figures are at 40% attack speed; the
app's follow the parameters.

Screens 160 to 162 add the row "What its buffs add" to the box of that
timeline: with Fatal Blow selected, its states, and on a phone. Approved by
the owner on 2026-12-26 and built the same day; they stay here until the owner
accepts the build. For that box they win over 134 to 136. Screen 161 is not a
page of the app: it collects the states. Its add-ons and its last two states
are samples; the other figures were computed with the app's method.

Screens 163 to 168 are leaving a skill after some of its hits
([decision 0067](../../specs/decisions/0067-leaving-a-skill-after-some-of-its-hits.md)),
approved by the owner on 2026-12-26 and built the same day; they stay here
until the owner accepts the build. Screens 163 to 165 add the switch "Cancels
before the first hit" to the settings of the generator, and win over 147 to 151
and 153 for that bar; their combos are those of 148. Screen 164 is not a page
of the app: it collects the states. Screens 166 to 168 add a mark for each hit
to the timeline, and win over 134 to 136 and 160 to 162 for its lane "Skills",
its legend and the Damage of its box. Their combo and figures come from the app.

Screens 169 to 174 are loops in the generator
([decision 0074](../../specs/decisions/0074-generated-loops.md)), approved by the
owner on 2026-12-27, without a second sentence that was under the switch, and
built the same day; they stay here until the owner accepts the build. They add
the switch "Loop" and a result that is a loop, and win over 147 to 151, 153, 163
and 165 for the settings. Screen 171 is not a page of the app: it collects the
states and the messages. Screens 172 and 174 show the details twice: opened, and
at the end of the list. The loops and their figures come from the app's search.

Screens 137 to 139 are the cards of Browse, all of one size, approved by the
owner on 2026-12-25 and built the same day; they stay here until the owner
accepts the build. They win over screen 112, and over 1, 11, 15 and 85, for
the card. Screen 138 is not a page of the app: it collects the states, with
the details of the warning icon open. "42–72%" and "42–100%" are examples.

On 2026-12-26 the owner asked for the Class field in the page header of
Browse and Saved, as in the combo builder and Skills, with one class shown at
a time ([decision 0069](../../specs/decisions/0069-one-class-at-a-time.md)).
Every screen that shows one of those pages was changed: 1, 4, 6 to 8, 11, 12,
14, 15, 32, 34, 35, 38 to 41, 43 to 52, 58, 59, 69, 70, 72, 75, 77 to 81, 83 to 85,
87, 126, 127, 132, 137 and 139. Screen 159 is new: Saved, for a class with
nothing while another class has saved items. Built the same day; the owner has
not approved the changed screens yet.

The same day the owner asked for one size of the page title on every page. On
every phone screen with a page header (15, 16, 25, 50 to 52, 59, 68, 72, 75, 95 to 97, 103,
132, 136, 139, 143, 152, 153 and 156 to 158) the title is now 28 px and the
emblem has the smaller size that only the combo builder had.

Screens 144 to 158 are the suggestions of the combo builder and its generator,
approved by the owner on 2026-12-26. The suggestions (144, 145, 146, 152) are
built and wait for the owner's acceptance, with what the owner changed later that
day: the details open with the pointer on the row but not on the button at its end,
and on a phone that button is wider. The generator is built and waits for it too; its
screens were designed again the same day, so that nothing changes height while it is used, and
approved with the owner's text for how long a search takes. Screen 144 is the Combo
tab with the suggestions (point at one to see what follows it), 145 the same
with one open, 152 the same on a phone. Screens 147 to 150 are the Generator
tab: before a search, with combos of 10 s, until a monster dies, and from the
combo in the builder; 153 is a phone. Screen 154 is its window of skills, with
the 14 choices of Wizard Succession, and 155 the details of a combo; 156 to 158 are
the same on a phone, where the window has two tabs. Screens 146 and 151 are not pages of the
app: they collect the states. On the Combo tab only the block "Suggestions" and
the third tab are the target; the rest is a copy of the page as built. The
menu "Combo builder" gets a third entry, "Generator". On the Generator tab
"Generate combo" is the main button, so "Save combo" is an outlined one there.
The figure of a suggestion is the DPS over the next 4 s when its sequence is
followed; "Combo DPS (%/s) goes to" is that of the whole combo after its
sequence. The combos and figures were computed for Magaia Temple and 2,220 AP,
for 144 to 146 and 152 by a prototype that is not in the repository, for the others
by the search of the app, except where a page says sample. Those of Wizard are
estimates.
The choices "Margin" in 151 wait for a recording.

Screens 175 to 182 are what a class builds up and the learned skills that change
others, approved by the owner on 2026-12-28 and built the same day; they stay here until
the owner accepts the build. 175 and 176 are the Timeline of Kunoichi Succession
with a skill that does less and with a release, 178 the same on a phone. 177 is not a
page of the app: it collects the rows of forms and counts, and the texts of
Checks. 179 and 180 are the window of skills for Agent Succession and Seraph, 181 and
182 on a phone. Only the rows "Built up" and "What is built up", the new texts of
Checks and the window are the target; the rest is a copy of the page as built.

Screens 125 to 132 are the navbar with sections and menus, approved by the
owner on 2026-12-24 and built. They have the numbers they have in Claude
Design; 104 to 111 and 113 to 124 are not in this folder. Screen 125 is not a
page of the app: it collects the states. In 126 to 132 only the navbar and the
title "Saved" are the target. What is under them is a copy of an older screen
and repeats its content: 1, 41, 61, 88, 93 and 15 win there. The navbar
replaces the one in every other screen. There is no 129: it is the navbar on
Parameters, and 125 shows the navbar's state. The link to
Parameters does nothing in these pages.

Screens 186 to 190 are Share
([decision 0093](../../specs/decisions/0093-sharing-with-links-and-images.md)) and
191 to 202 are Stats and the navbar
([decision 0094](../../specs/decisions/0094-one-set-of-stats-and-a-flat-navbar.md)).
The owner approved them on 2026-12-31. All of them are built, and stay here until the owner
accepts the build. The same day the owner asked for
"Share with my stats" and for no warning about attack speed before stats are set:
186 to 189, 191, 194 and 201 were drawn again, and the owner approved those too.

- 187, 190, 194 and 198 are not pages of the app: they collect states, and 190
  the images that Share makes.
- The navbar of 198 replaces the one in every other screen, 125 to 132
  among them. The title "Library" replaces "Saved" of 126 to 132.
- 191 and 200 are Stats opened on a combo's page or in the builder, 201 and 202 the
  same from any other page: no figures of a combo, and nothing at the end of a
  row. They replace the place of the form in 98 to 103, 112 and 183 to 185, not what is in it.
- 195 is the target for the builder's tabs, its line under the figures and
  its messages; 196 for Characters over another page (the cards stay those of 58
  and 59); 197 for the Library's header, with no Characters button.
- 192, 193 and 199 are the target for the line and the messages of a combo's page, 189 for one
  opened from a link with stats. Without stats it has no message, and the line of 194.
  The rest of the page is a copy of the page as built.

The combos, layouts and numbers shown are examples. Some of them (Easy loop,
Cancel loop and others) are no longer in the data. Real content comes from
`combos.json` and `layouts.json`
([research-data-files.md](../../specs/research-data-files.md)).

Screens 211 to 220 are selecting and moving several slots of a layout, moving a
skill to another slot, and skills in slots that are not on the layout
([decision 0095](../../specs/decisions/0095-several-slots-and-any-slot.md)).
The owner approved them on 2026-12-31. 211 to 217 are built, and wait for the
owner to accept them; 218 to 220 are not built yet, but for the keys of 218 and
its button "Move to another slot".

- 214 and 217 are not pages of the app: 214 has the bar in each state and the table
  of what each press and drag does, 217 the states of the slot's button and of the
  window that changes the slot.
- 215 and 217 win over 37 for the head of the box beside a slot. 218 wins over 31
  and 37 for the lists: unlocked, every row can be pressed and every quick slot has
  its key button. In 213, 215 and 216 the rows of unused slots are still the
  old ones; do not copy them.
- 219 is the skill window for a slot that is not on the layout. For a slot
  that is, screens 30 and 33 stay the target, with "Move to another slot" over "Remove slot".
- The navbar is a copy of the one built when they were drawn. The target is that of 198.

## Saving a design

Export each approved screen from Claude Design as one HTML page with no
scripts, named `NN-what-it-shows.html`, and replace the old one. Pictures
point to the files already in the repository. Then update the table below.

## Which specs go with which screen

Every screen also needs [app-screens.md](../../specs/app-screens.md),
[design-standard.md](../../specs/design-standard.md) and decisions 0010 and
0019. The numbers are the numbers in the file names.

| Area | Screens | Decisions |
|---|---|---|
| Browse | 1, 11, 12, 15, 85, 137 to 139 | 0011, 0012, 0054, 0058, 0069 |
| Combo page, Combo tab | 2, 13, 16 | 0013, 0020 |
| Combo page, Layout tab | 3, 25 | 0013, 0014, 0015 |
| Building and editing a layout | 19, 29, 30, 31, 33, 36, 37, 211 to 220 | 0007, 0014, 0015, 0020, 0095 |
| Grid, spacing and options | 10 | 0018 |
| Skill inputs and notes | 53 | 0009, 0015 |
| Quick slot keys | 54, 55, 56, 57 | 0014, 0037 |
| Full screen and screenshots | 23, 24, 26, 82 | 0013, 0017, 0054 |
| Library | 4, 14, 32, 34, 35, 159 | 0012, 0020, 0069 |
| Saving and unlocking | 6, 18 | 0012, 0015 |
| Copying to the game's folder | 38, 39, 40, 41, 42 | 0032, 0033 |
| Characters | 43, 44, 45, 52, 58, 59, 196 | 0033, 0034, 0038, 0094 |
| Backups | 46, 47, 48, 49, 51 | 0032 |
| Layouts from the game | 78, 79, 80, 81, 82, 83, 84, 86, 87 | 0012, 0033, 0054 |
| Library, phone | 50 | 0012, 0034 |
| Applying a layout | 7, 8, 32, 69, 70, 71, 72 | 0012, 0014, 0020, 0033, 0041 |
| Importing keybinds | 28, 73, 74, 75 | 0014, 0037, 0041 |
| Changing the combo or the layout | 9, 17 | 0013 |
| Combo builder | 5, 20, 21, 22, 60 to 68, 76 | 0013, 0016, 0039, 0040 |
| Combo builder, Parameters | 98 to 103, 112, 183 to 185 | 0053, 0058, 0059, 0060, 0084 |
| Combo builder, timeline | 133 to 136, 160 to 162, 166 to 168, 175 to 178 | 0016, 0039, 0062, 0067, 0070, 0081 |
| Combo builder, suggestions | 144, 145, 146, 152 | 0003, 0039, 0058, 0062 |
| Combo builder, generator | 147 to 151, 153 to 158, 163 to 165, 169 to 174, 179 to 182 | 0003, 0039, 0058, 0062, 0063, 0064, 0066, 0067, 0074 |
| Class list | 76, 77 | 0005, 0069 |
| Navbar | 125 to 128, 130 to 132, 197, 198 | 0019, 0029, 0094 |
| Stats | 191 to 195, 199 to 202 | 0058, 0061, 0084, 0094 |
| Share | 186 to 190 | 0093, 0094 |
| Skills | 88 to 97, 140 to 143 | 0047, 0048, 0049, 0056 |
| Design standard | 27 | 0019 |
