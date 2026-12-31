# Plan 33: Share

Written: 2026-12-31. This plan is disposable. Durable results go to `specs/`.
Status: [decision 0093](../specs/decisions/0093-sharing-with-links-and-images.md) and screens 186 to 190 are accepted (owner, 2026-12-31). The steps
below are proposed. Nothing is built.
The owner added **"Share with my stats"** after approving the screens (0093, point 5; 0094, point 11). The switch is in screens 186 to 188, the message
in 189 and, with every state, in 194. They were drawn again for it, and the owner approved them the same day.
**Build it after [plan 34](34-stats-and-navbar.md)**: the screens have its navbar and its line under the figures, and both plans change `ComboPage.tsx`.

Read `AGENTS.md` first, then [decision 0093](../specs/decisions/0093-sharing-with-links-and-images.md),
[saved-data.md](../specs/saved-data.md) ("A record", "Reading"), [ui-workflow.md](../specs/ui-workflow.md) and
[design-standard.md](../specs/design-standard.md).

## Goal

A person can send a combo and its layout to somebody else from the combo page, as a link and as an image, with no backend.
The link of a ready-made item shows its layout as the preview in a chat.

## Inputs

- Screens, in [`docs/design/screens/`](../docs/design/README.md): 186 the window, 187 its states, 188 on a phone, 189 the page opened from a
  link, 190 the images, a preview and the links that do not open.
- To reuse: `Dialog`, `Button`, `StableLabel`, `Message`, `TextField`; `miniatureView` with `every: true`; `readRecord`; `useScreenshot`,
  `bestScreenshot`; `comboPageData` and `layoutPageData`; `WrongFolderDialog.tsx` already copies text.

## Part A: the link, the image and the shared page

One branch, one pull request: `feat: share a combo or layout as a link and an image`.

1. **The data of a link**, `src/data/shareLink.ts`. No component and no storage.
   - `writeLink(shared)` and `readLink(text)`. JSON: `{"combo": {name, class, spec, entry}, "layout": {...}, "link": {inputs, steps}, "stats": [...]}`, each part
     optional, at least a combo or a layout. `CompressionStream('deflate-raw')`, then base64url with no `=`.
   - Pick the fields one by one. Never spread a record: `characters`, `from`, the `stats` a combo was made with and ids must not get in by accident.
   - `stats` only with "Share with my stats": what `statsFor(parameters, folder)` of plan 34 gives, as a list without field names: the ten typed texts, the two levels, the
     monster, the ticks, what is always on, the add-on rows. With the names the heaviest link tried passes 2,000 characters, without them it does not (0093, "Consequences").
     Read it back into `Parameters` and through the same reader as a record's `stats`, so a tick or zone that is gone drops alone.
   - Reading: build records with new ids around the parts and pass them through `readRecord`. Stop at 100 kB of unpacked data. Answers:
     the items, `newer` or `damaged`.
   - Which of the two links a page gets: ready-made, unchanged and without stats, or not (decision 0093, point 3). The site's address is `location.origin` with `BASE_URL`.
2. **The image**, `src/data/shareImage.ts`, on a canvas 1600 wide. With a layout: 1600 x 900 of it, then a row with the name, class and spec at the
   left and DPS (%/s) and Duration at the right, then the skills in order, 62 px, 22 in a row. No layout: no picture at all, the same row on the panel colour,
   then the skills at 120 px, 11 in a row. Rows start at the first column. The height follows the rows. No combo: no figures and no skills.
   - The figures are passed in by the page, as it shows them: with the combo's own stats while those are seen, and with the user's while "Share with my stats" is on. None for a combo with no figures. No zone, no AP.
   - The view is the one the page opens with: every slot, spacing included. Cooldown slots look as on the page.
   - Load the fonts first (`document.fonts.load`), else the canvas uses another one. A long name is cut with "…".
   - A screenshot that is "none" or another resolution of the app counts as the app's own (Automatic). A picture that does not load leaves the plain ground.
   - PNG for the clipboard: browsers copy no other type ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/write)).
3. **`ShareDialog`** in `src/components/`, as screens 186 to 188.
   - Pass the image to `ClipboardItem` as a promise, made in the press itself: Safari refuses a copy that starts after a wait.
   - "Copied" for 2 s, in the room of the longer text, and said to screen readers.
   - Refused, or no `ClipboardItem`: the messages of screen 187, with Download image.
   - "Use my screenshot" only with the choice `own`. It is not remembered.
   - "Share with my stats": a `Toggle`, on a combo's page only, off each time the window opens. Its `help`: off "Everyone sees the damage with their own stats.", on "Opens
     with your AP, gear and buffs instead of theirs.", not available with no stats set "You have set no stats yet." Link and image change with it; no button moves, and "Copied" goes away.
4. **The page**, `#/shared/<data>`: `SharedRoute` beside `SavedRoute`, over the records of the link, kept in memory. Same page as a ready-made item, with
   "Shared with you, not saved", Save, Open in combo builder, Apply layout, Share.
   - Save writes the combo, the layout and their link together, or nothing, and opens the saved page in place of the shared one.
   - "Edit layout" asks to save first, as on a ready-made item.
   - The builder keeps `from` only for ids it can find again: opened from here, it has none.
   - No stats in the link: the figures use the user's, or the typical ones, and there is no message.
   - Stats in the link: the page starts with them, with the message, the switch and the warning of plan 34, B2. The state starts as "seen", so a reload starts so again. The line is "With the shared stats: …",
     the titles "You are seeing the shared stats" and "This combo was shared with other stats". Someone who has set no stats gets no warning, and the button "See typical stats". Shared stats that count the same as the user's: no message.
   - Save writes the shared stats as the combo's `stats`. "Open in combo builder" takes only the steps: the builder uses the user's stats.
   - A link that cannot be read: the two messages of screen 190.
5. **Share on every page**: replace "Share (later)" in `ComboPage.tsx`, also on a phone.
6. **Specs**: `app-screens.md` (the row "Share is not available", its row in "Accepted, not built yet", the window, the page), `saved-data.md` (the data in a link; "Old
   formats": links count as files of users).

Tests, each seen to fail first:

| Test | The mistake it catches |
|---|---|
| a saved combo and layout with characters, `from` and keys come back from their link the same, and the text unpacked has no character id, no `from`, no record id and, with the switch off, no stats | private data in a link |
| the stats of a link come back the same, with every tick, a zone and six add-on rows; with a tick that is gone, the rest still does | values in the wrong place of the list |
| a link with stats opens with the figures of those stats, and Back to my stats gives those of the user, whose own set is unchanged | the shared stats are written over the user's, or not used |
| a link cut short, one with a changed letter, one of a higher version | a white page, or a wrong message |
| saving a shared item beside one the user has | an item of the user is replaced |
| stories of `ShareDialog`: Copy link, Copy image, refused, Use my screenshot and back, Share with my stats on and off | each required for an interactive component |

## Part B: previews of ready-made items

After A, its own branch: `feat: show the layout in the preview of a ready-made link`.

1. `scripts/build/previews.mjs`, run by `npm run build:previews` after `npm run build`. Add the folder and the command to `AGENTS.md`.
   - Starts Vite in the script, opens a page with Playwright's Chromium and calls `shareImage.ts` with the figures of `FIRST_PARAMETERS`, so there is one drawing code. Screenshot: 1920 x 1080, not
     that of the computer that builds.
   - For each ready-made combo and layout writes `index.html` and `preview.jpg` (quality 85) in `dist/combo/<folder>/<id>/` or `dist/layout/<folder>/<name>/`.
     Now 9 combos and 5 layouts; the strings of `combos.json` have no page. One image is about 350 kB, against 3.3 MB as PNG (measured 2026-12-31 on screen 190), so about 5 MB in all.
   - Fails when an image is empty, a name has no page, or two items want the same address.
2. Each `index.html`:
   - `og:site_name` "BDO Combo", `og:title` the name, `og:description` "Ninja, Succession. Combo with 21 skills and its layout.", `og:image` as a full
     address with `og:image:width` and `height`, `og:url`, `twitter:card` `summary_large_image`, `theme-color`. Escape every text.
     What Discord reads: [opengraphplus](https://opengraphplus.com/consumers/discord/tags), `unverified` against Discord itself.
   - `location.replace` to `#/combo/<folder>/<id>` with the `?layout=` or `?combo=` it was opened with, and a plain link for a browser without JavaScript.
3. General tags in the app's own `index.html`, with one image, for every other link.
4. Workflows: in `deploy.yml`, `npx playwright install --with-deps chromium` and `npm run build:previews` between the build and the upload. In `checks.yml`, the
   script after its Chromium step, so a broken one is found before a release. Do not rename the jobs.

5. Share copies the new address for ready-made items: `linkAddress` in `src/data/shareLink.ts`. Until then it copies `#/combo/<folder>/<id>`, since the pages of
   this part do not exist and a release between A and B would leave dead links in chats. Update "Share" in `app-screens.md` with it.

No test: the script checks its own output, and `checks` runs it.

## How to tell it is done

- `npm test`, `npm run lint`, `npm run build` and, for B, `npm run build:previews` pass.
- In `npm run preview`: share a saved combo with a layout, open the link in a private window: same skills, slots and keys; the line says
  "With typical stats"; the Library stays empty until Save.
- The same with "Share with my stats" on: the page opens with the DPS the sender saw; Stats in the private window is still empty.
- Copy image in Chrome and Firefox, pasted in an image program. Link and image pasted in one Discord message: by the owner.
- No sideways scroll at 1440 and 390; every button at least 44 px; the page behind does not move when the window opens.
- After the release: the owner pastes a ready-made link in Discord. Only the live site can show this.
