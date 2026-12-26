# 0067: Leaving a skill after some of its hits

Status: accepted
Date: 2026-12-26
Decided by: project owner (chat, 2026-12-26). The agent proposed the points
marked "agent", and the owner accepted the whole record the same day

## Context

A use followed by a skill leaves by the first way out after **every** attack
has landed ([`dps-method.md`](../dps-method.md), "A use followed by a skill").
In the owner's tests of Kunoichi (2026-12-26) two pairs did only one hit:
Half Moon Slash (2157) into Halo (2128), and Absolute: Shadow Slash (3123) into
Absolute: Heart Aiming (3114), where the app counts 3296% and the game did
1648%. The data has that earlier way out, but the app never takes it when a
later one exists.

It is common, `computed` with a one-off script over the 58 files: 714 of 2511
skills with a start, in 8273 of 135688 pairs of a start and the next skill, can
be left after some but not all of their hits. 523 skills can be left between
two separate groups of hits.

## Decision

1. A skill that can be left early is offered as **one entry for each number of
   hits it can be left after**, 0 included: Half Moon Slash with 1 hit, and
   with 2. How many hits a use lands depends on the combo, not on a fixed rule.
2. The entries are one skill: they share its number, and using one puts them
   all on **the same cooldown**. An entry can be followed only by the skills
   the files let in after that number of hits.
3. **Any number from the first way out on.** A way out stays open once it is
   open: a skill that can be left at once can, timed well, be left after its
   first hit, its second, or any other (owner). So the entries run from the
   hits landed at the first way out up to all of them. Attacks at most 2 frames
   apart land together and make one entry.
4. **0 hits is worth it for what a skill gives without hitting.** Prime:
   Shadow Explosion gives its jutsu mark even when Ghost Step cancels it at
   frame 1 (owner). A buff that an attack gives still needs that attack.
   - The generator and the suggestions offer an entry with 0 hits only when
     the use gives something that counts and needs no hit; else it is only a
     free bridge between two skills. The user is not limited: the builder never
     refuses such a step (owner).
   - It takes at least 5 frames of 1/60 s, for now: the owner has not settled
     the number. In the files most of these ways out are open from the very
     frame the skill starts, so it would take no time, and cancelling in 1 frame
     is extremely difficult. A margin for such uses may come later; it then
     needs its own record, as [decision 0062](0062-no-time-margin.md), point 4,
     says.
   - The generator has a switch for them, off at first. The style Low APM never
     uses them.
5. **The generator and the suggestions decide** which is better: the whole
   skill, or fewer hits and the next skill sooner. They search with and without
   the early entries and keep the better combo, so a result is never worse than
   today's (agent).
6. **The combo builder** marks each hit in the Timeline with a small marker at
   the moment it lands, so the hits a combo uses of each skill can be seen
   (owner). Hits lost to a cancel have no marker (agent). There is no control to
   change the number for now; a better design may add one later.
   - A skill the user adds lands all its hits, as today (owner: fine for now).
   - A step that comes from the generator or a suggestion keeps its number of
     hits. When the skill after it changes and does not allow that number, or
     there is none, it goes back to all its hits (owner: fine for now).
7. **A saved combo** keeps the number on steps left early only: `2157:1` in
   `seq` is Half Moon Slash left after 1 hit (agent: the form). Combos saved
   before keep their meaning: all hits.
8. `game-skills.json` gets the ways out between the first one and the one after
   every hit, with their exact frame and start, from the game's files.

## Effect

`computed`, best combo of 10 s on 57 specs; the numbers and how they were made
are in [`early-cancels.md`](../../docs/research/game-files/early-cancels.md).

| | |
|---|---|
| leaving after 1 hit or more | 18 specs get a better combo, by 2.0% on average and 4.5% at most |
| leaving with 0 hits for a buff, on top of that, at 5 frames | 5 specs, by 0.6% to 3.7% |
| the new search alone | worse for 9 specs, down to -9.5%, as more options crowd it: point 5 removes these |
| time of a search | 1 to 4 s today, about twice that with both searches |

## Not covered

- **Leaving by a skill that does no damage**, such as Ghost Step (920): these
  have no start and no way in in `game-skills.json`, so no combo can use them.
  The case of point 4 needs them.
- **The jutsu mark itself** counts only with the class mechanics
  ([decision 0065](0065-class-mechanics-in-a-combo.md)). Until then an entry
  with 0 hits pays only for buffs.
- Skills with `hits_under` or `summons`: the files do not say when their hits
  land, so they have no such entries, and no markers in the Timeline. Nor has
  Succession Ninja, whose times come from footage and not from these files.

## Alternatives considered

- **Always the first way out.** It would take damage from every pair that can
  wait for the next hit.
- **Leave it as it is.** The app then counts two hits where the two tested
  pairs did one, and the generator cannot find the faster cancels.
- **A control in the builder now.** The owner set it aside until there is a
  better design.

## Consequences

- With the build, these change: "A use followed by a skill" in `dps-method.md`,
  "A way out" in [`research-data-files.md`](../research-data-files.md), `seq`
  in [`saved-data.md`](../saved-data.md), and "Timeline" in
  [`app-screens.md`](../app-screens.md). Each says so now as not built.
- A combo made by the generator can hold steps the user cannot make by hand.
- An older version of the app cannot read `2157:1`.
