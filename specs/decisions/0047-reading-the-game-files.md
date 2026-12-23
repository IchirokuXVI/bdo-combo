# 0047: Skill data is read from the game's own files

Status: accepted
Date: 2026-12-23
Decided by: project owner

## Context

Only Succession Ninja has skill times, measured by hand from footage. The
game's installed files hold the timings, cancels and effects of every class
(`../../docs/research/game-files/access.md`). The NA/EU Operational Policy,
section 5, lists "extracting information that has not been disclosed by the
Company" among the acts punished with a permanent restriction, and does not
say whether reading one's own installed files counts.

## Decision

1. The project may read the game's installed files to get skill data. The
   owner's reason: the numbers are not undisclosed, since anyone can open the
   files or record the skills, and this is not datamining of unreleased
   content. The owner accepts the risk to the account.
2. The files are read with the game closed, and never changed.
3. **No game file ever reaches the repository**, nor a copy of one in another
   form, such as a table exported whole. Only numbers and names we worked
   out, in our own data shape, are committed.
4. The game program itself is not taken apart, for now. The owner decides
   again if a condition cannot be understood without it.
5. Any program that opens the files may be used, installed or in a container.
6. Ninja is read first, because footage and other sources can check it. Then
   Kunoichi. Other classes wait.
7. Kunoichi's data comes only from the game's files. Research on Kunoichi
   from other sources is used to compare, never to fill a gap.

## Alternatives considered

- Footage only: slow, and each class has to be measured by hand.
- Frame Atlas's data: its author and licence are not stated, and it is older
  than the installed game.

## Consequences

- Decision [0002](0002-ui-layout-editing.md), point 3, stays: the **app**
  never touches the install folder. This record is about research on the
  owner's computer.
- Extracted files are kept outside the repository, or in `.cache/`, which git
  ignores.
- Icons are game files. None is added from the installed game; the ones
  already in the repository come from BDO Codex
  ([0044](0044-tooltip-data-for-every-class.md)).
- A gap in Kunoichi's data is shown as a gap.
- Decision [0003](0003-combo-build-rules.md) still asks for times and links
  seen in footage. Using times from the files in the app needs a new record.
