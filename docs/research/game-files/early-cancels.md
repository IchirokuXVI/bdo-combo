# Leaving a skill before its last hit

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU. Patch: 2026-12-24.
Everything here is `computed` with one-off scripts and a prototype of the search
that were not kept, unless it says "the owner". It is the research behind
[decision 0067](../../../specs/decisions/0067-leaving-a-skill-after-some-of-its-hits.md).

## In the files

| what | number |
|---|---|
| skills with a start, over the 58 files | 2513 |
| of them, skills that can be left before all their hits | 1056 |
| pairs of a skill and a number of hits it can be left after, all hits not counted | 2768 |
| skills with a way out after 0 hits | 695 |
| of them, skills that give a buff the method counts, without hitting | 70, in 36 specs |
| ways out after some hits, of a pair that has one after all hits too | 5056 |
| ways out between the first and the last | 23395; 18535 in `game-skills.json` as `between` since the build of the same day, where attacks that land together count once |
| ways out after 0 hits | 7767 |
| of them, open from the frame the skill starts, so that it takes no time | 6396 |

Examples of the last row: Prime: Shadow Explosion starts at frame 30 of its
action and Ninjutsu: Sinew Cut can follow from frame 30 (first hit at 50); Half
Moon Slash starts at frame 10 and Halo can follow from 10 (first hit at 18).

## From the owner, in the game

| what | date |
|---|---|
| a skill that can be left at once can, timed well, be left after its first hit, its second, or any other | 2026-12-26 |
| Prime: Shadow Explosion gives its jutsu mark also when Ghost Step cancels it at frame 1 | 2026-12-26 |
| Half Moon Slash gives its attack speed buff also when Halo cancels it before its first hit | 2026-12-26 |
| cancelling in 1 frame is extremely difficult | 2026-12-26 |

## What it is worth

Best combo of 10 s, default Parameters, 57 specs (all but Ninja Succession,
which is scored from `skills.json`).

**After 1 hit or more**, against today's search: 18 specs better, by 2.0% on
average and 4.5% at most (Kunoichi Awakening, 101243 to 105785 %/s); 30 the
same; 9 worse, down to -9.5% (Maegu Succession), because more options crowd the
same search. Keeping the better of both searches gives +0.6% on average.

**With 0 hits too, only where the use gives a counted buff**, against the better
of the two searches above. Only combos that hold such a use for its buff are
counted; other differences are luck of the search:

| spec | 1 frame | 5 frames | 10 frames |
|---|---|---|---|
| Berserker Awakening | +5.2% | +3.7% | +2.4% |
| Valkyrie Succession | +4.3% | +3.6% | +2.7% |
| Warrior Awakening | +2.2% | +1.8% | +1.0% |
| Nova Awakening | +1.4% | +0.6% | none |
| Ranger Awakening | +1.3% | +0.7% | none |
| Kunoichi Awakening | +1.0% | none | none |
| Sorceress Awakening | +0.5% | none | none |

What the buff of one such use is worth: DPS of the same combo with it over
without it, at 5 frames.

| skill | buff | worth |
|---|---|---|
| 1722 Greatsword Training V (Warrior) | All AP +32, critical rate +26%, 10 s | 14.9% |
| 7745 Prime: Severing Light (Valkyrie) | Melee AP +36, 10 s | 11.5% |
| 1871 Kamasylven Sword Training V (Ranger) | Ranged AP +12, 10 s | 4.5% |
| 5886 Royal Fencing: Attack V (Nova) | All AP +20, 5 s | 2.9% |
| 1826 Blasting IV (Berserker) | Melee AP +32, 10 s | 2.8% |

With no least time at all the search did not end within 40 s for Kunoichi
Succession and Ninja Awakening; with 1 frame it took 1.4 and 2.4 s.
