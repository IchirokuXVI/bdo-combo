# 0033: The app reaches the game's settings folder from the browser

Status: accepted
Date: 2026-12-19
Decided by: project owner

## Context

[Decision 0002](0002-ui-layout-editing.md) lets the app change the game's
settings files, and left open what does it, because the app is a page with
no backend ([decision 0024](0024-this-repository-is-the-frontend.md)). A
page can read and write a folder the user picks, through the browser's File
System Access API. The research layout manager
(`scripts/research/bdo-layout-manager.src.html`) already does this with the
game's folder. Two limits remain: the API is in Chrome, Edge and Opera but
[not in Firefox or Safari](https://www.testmuai.com/learning-hub/file-system-access-api-browser-support/)
(checked 2026-12-19), and a page cannot see whether the game is running,
which decision 0002, point 2 asks for.

## Decision

1. **Access is optional.** The user may pick `Documents\Black Desert`.
   Without it the app still saves, builds and plays combos and layouts.

   | | With the folder | Without |
   |---|---|---|
   | Save items | browser and folder ([decision 0032](0032-saved-items-in-the-browser-and-a-folder.md)) | browser |
   | Characters | listed from the folder | none to pick |
   | Apply a layout | written by the app | by hand (point 5) |
2. **What is written where.** Saved items and snapshots are written only
   inside `bdo-combo-data`. A game file is written only when the user applies
   a layout or imports keys, under decision 0002.
3. **Characters.** The game's files hold no character names or classes
   ([format.md](../../docs/research/ui-file/format.md)). The app shows each
   character's face picture, and the user types a name and picks a class
   once. Only characters with a name and a class can be picked elsewhere.
4. **Game closed.** This replaces point 2 of decision 0002; its other points
   stand. Before each write to a game file the app asks the user to confirm
   that the game is closed. It reads the file again just before writing, and
   refuses if it changed since it was loaded.
5. **By hand.** Without the folder, the user picks their own
   `gamevariable.xml`, the app changes it in the browser, and the user
   downloads the result and puts it in place of the original, following
   steps the app shows: close the game, keep a copy of the original, replace
   it, start the game. Overwriting a character's slots needs that
   character's file as well. Nothing but the settings file is downloaded.
6. The files never leave the computer.

## Alternatives considered

- A desktop program or a local helper: could see whether the game runs, but
  the user must install it, and it is a second program to build and keep up.
- A script the user runs: the owner does not want the user to download
  scripts.
- A ready-made `gamevariable.xml` to download: the file holds all the
  settings of the account, so it must start from the user's own.

## Consequences

- A user who confirms with the game open loses the change when the game
  exits. The confirmation says so.
- The browser gives access to the whole `Black Desert` folder; keeping to
  point 2 is up to the app's code.
- The browser can ask again for access on a later visit. Chrome can
  [remember it](https://developer.chrome.com/blog/persistent-permissions-for-the-file-system-access-api).
  Until the user allows it, the app works as without the folder and compares
  the two sides afterwards.
- Decision 0002 carries a note that its point 2 is replaced by this record.
- Mock 8 (the game is open) must be drawn again, because the app cannot know
  it.
