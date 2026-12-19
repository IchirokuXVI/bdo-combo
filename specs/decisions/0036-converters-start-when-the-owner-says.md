# 0036: Old formats are kept from the day the owner says so

Status: accepted
Date: 2026-12-19
Decided by: project owner

## Context

[Decision 0032](0032-saved-items-in-the-browser-and-a-folder.md), point 10,
needs a converter for every change to the shape of saved data from the first
release to `production` that can save. That release went out on 2026-12-19, but
nobody uses the app yet, so converters would protect no one's data.

## Decision

1. The rules of point 10 start when the owner says so, not at the first
   release that can save. Until then the shape of saved data may change with
   no new version, converter, sample file or test.
2. This replaces only the starting moment in point 10 of decision 0032. Its
   rules, and its other points, stay.
3. An agent does not decide that the moment has come. The owner's word is
   recorded in [`../saved-data.md`](../saved-data.md), "Old formats".

## Alternatives considered

- Start at the first release that can save, as decision 0032 said: a
  converter, a sample file and a test for each change, kept for ever, for
  data nobody has.

## Consequences

- Data saved in the app before that day can stop being readable after an
  update. That includes the owner's own.
- The owner must say so before people start using the app.
