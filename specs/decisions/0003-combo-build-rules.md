# 0003: Rules for timing skills and building a combo

Status: accepted
Date: 2026-12-15
Decided by: project owner (rules proposed by the agent, accepted with the
changes in points 6 to 10)

## Context

The user decided that strings and combos use the best time reliably seen in
footage plus a 3% to 5% margin, and that the community sheet's frame counts
are a reference only. Building the first Succession Ninja strings and
combos needed more rules: what "reliably seen" means, how a skill's time
depends on its neighbours, how cooldowns are checked, which links between
skills are allowed, and how a combo ends.

## Decision

1. A skill's time is stored per variant: the skill plus the skill before it
   (flows) and the follower that cuts it short (cancels). Variants differ
   mostly in time, sometimes in damage or buffs. A variant is resolved when
   skills are joined, so a string has no fixed duration.
2. "Reliably seen" is the second-fastest clean observation of that variant,
   because the fastest one may be a misread. With one or two observations
   the slower one is used and the value is marked `thin`. This holds until
   a later record changes it.
3. Counted time is the best time × 1.04, not rounded. Results also show the
   3% and 5% figures.
4. Cooldowns start when the skill starts and are checked on the timeline of
   the whole combo, not between neighbouring strings only.
5. A skill may follow another only if that pair has been seen in footage
   and the entry rules stated by sources are met (for example Heart Aiming
   only after Shadow Slash). Combos are built from pairs timed at 60 frames
   per second (`strong`); pairs seen only once in freestyle are `weak` and
   not used.
6. Waits are allowed. At a wait the skill before plays in full, with no
   cancel, then nothing is cast until the next skill is ready. A wait may be
   0 frames: a plain link after a skill played in full. A skill that needs a
   given skill just before it (Heart Aiming, Beheading the Dead, Black
   Moonlight, Shadow Stomp) does not start after a wait.
7. A skill may be used during its own cooldown when the game allows it
   (for example Fox Claw). The use counts its reduced on-cooldown damage.
8. A combo has phases: opener, burst, filler. More phases may be added
   later. Each combo shows its DPS and its total damage.
9. A combo is one pass. It continues past the first pass only if it loops:
   the last skill links into the first and every cooldown is met on every
   pass.
10. Combos and openers are ranked purely by DPS. The search for a combo
    after a given opener takes the allowed pass with the highest DPS.

## Alternatives considered

- Fastest single observation: one misread frame would set the time.
- Median observation: describes typical play, not optimized play.
- Round counted frames up per skill: a 3-frame cancel would gain 33%.
- Allow any pair the entry rules permit without a wait: about 2% more DPS,
  resting on times not measured for those links.
- Pairwise string compatibility only: misses cooldowns started several
  strings earlier.
- Block every use during a cooldown: drops uses players make on purpose.

## Consequences

Every time in a combo can be traced to footage. Skills with no clean timing
(Ankle Cutter, Crescent Slash, Ghost Slash, Shadow Clone) cannot appear until
measured. `specs/ninja-succession-timings.md` and
`specs/ninja-succession-strings.md` follow these rules and must be
recomputed if this record is changed.

Points 6 and 7 were accepted after combos C1 to C4 were built. The combo
search did not allow waits or uses during a cooldown, so those combos may
not be the best these rules allow until the search is run again.
