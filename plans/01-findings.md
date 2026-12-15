# Plan 01 findings: how the model handled the research

Written: 2026-12-14. Disposable. Durable results are in `specs/` and
`docs/research/`.

## Found easily

- The guide page, its 21-step combo with inputs, and the link to Quiw's
  sheet.
- The whole DPS sheet. Google Sheets was readable as CSV export, tab by tab,
  so no export from the user was needed. Hyperlinks hidden behind cell text
  were only visible in the browser view.
- Tooltip data for 28 skills from BDO Codex through its search endpoint.
- The video description (publish date, written combo) through the browser.
  A plain page fetch returned only boilerplate.
- The sheet's formula, by fitting it to its own columns: damage = base ×
  (1 + 1.795 × crit rate), time = frames / 60.

## Could not reach

- The sheet the frame counts were copied from (not public).
- The skill order of the sheet's two combos. It is not written anywhere
  readable.
- Cell notes in the cross-class summary sheet.
- Video footage. No animation time was measured, although the user allowed
  it. The one value that needed it (first hit of Beheading the Dead) stayed
  `unverified`.
- Discord and Inven were not tried.

## Wrong or unsupported before checking

- First reading of the sheet's labels was wrong: "(Smoke / Cut Throat
  Cancel)" was taken as "entered from" before it was read as "cut short by
  the next skill". Caught when assigning rows to the guide combo.
- The first reconstruction of the Generic combo used Malice twice 0.05 s
  apart. It fit the totals but broke the 4 s cooldown; an equally fitting
  set without that was chosen instead.
- A relayed page summary claimed the guide was a 2021 to 2022 patch list.
  The page text contradicted it. Summaries from fetch agents were less
  reliable than raw text.
- The reconstruction of the Generic combo is an inference from totals, not a
  source. The Propaganda combo could not be reconstructed at all.
- Glossary definitions of general game terms were written from general
  knowledge, not from a fetched source.

## Computed vs community

- Generic combo: ours 92,317.67 `%/s`, community 92,049.22, +0.29%. Fully
  explained by one stale row in the sheet.
- Tooltip base damage matched the sheet on 22 of 26 skills; 2 of the 4
  mismatches are stale sheet rows, 2 are unexplained and unused.
- No independent check exists for the combo we computed ourselves (B1).

## Bottom line

Reading and reconciling published numbers worked well. Anything that lives
only in footage or in a private sheet did not get done, and the per-skill
order of the community's reference combo is still unknown.
