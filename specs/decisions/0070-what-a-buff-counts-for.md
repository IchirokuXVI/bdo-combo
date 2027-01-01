# 0070: What a buff counts for

Status: accepted
Date: 2026-12-26
Decided by: the owner (chat, 2026-12-26), who gave points 1, 2, 4 and 5 and
accepted the record with the points marked "agent"
Point 1 would be changed by [0099](0099-a-skill-gains-from-its-own-buffs.md) (`proposed`), 2027-01-01: the skill's own later hits gain too

## Context

An add-on's buff starts with the use of its skill, also when the skill lands no
hit. In the game the skill has to hit. That matters more once a skill can be
left with 0 hits ([decision 0067](0067-leaving-a-skill-after-some-of-its-hits.md)).
A skill's own down, air and special attack buffs count for nothing, whatever the
shares in Parameters. And the app shows what a skill gains from the buffs that
are up, but not what a skill adds by giving one.

## Decision

1. **An add-on needs a hit.** Its buff starts when the first hit of the use
   lands, and lasts its seconds from there. A use that lands no hit gives none.
   This changes when an add-on starts in
   [decision 0059](0059-how-skill-add-ons-count.md), points 2 and 4. The rest of
   it stays: the skills that start after gain from it, never the skill itself.
   - Where the data does not say when the hits land (`hits_under`, `summons`,
     and Succession Ninja), it starts with the use, as today, when the use
     counts its damage (agent).
2. **A skill's own buffs of down, air and all special attack damage count**, in
   the formula the class buff and the add-ons already use: down and air at the
   shares of Parameters.
   - All special attack damage goes into the critical, back, down and air parts,
     as [decision 0053](0053-turning-buffs-into-damage.md), point 1, says. That
     holds for every such buff that lasts a time, Shai's class buff too.
   - A down or air buff whose share is 0% is worth nothing: it is not listed in
     Checks or "Already up", and does not make a combo "too slow" (agent).
3. **What the generator picks does not change by point 4.** It compares whole
   combos, so what a buff brings is already in each of them (agent).
4. **What a use adds with its buff** is the combo with that buff of that use,
   less the same combo without it. When the buff was not up, that is all the
   damage it amplifies.
5. **A buff that is renewed early** counts for the use that renews it only from
   the moment the old one would have ended. The seconds both cover count for
   neither. A 10 s buff renewed with 2 s left gives 8 s to each of the two uses.
   - Those 2 s still count in the damage of the combo, so what the uses add can
     be less than what the buff adds in all (agent).
   - Two different buffs of one kind follow the same rule: only what the combo
     would lose without this one counts for it (agent).
   - Attack speed adds no damage but saves time, so the figure is the change of
     the combo's `%/s`, and its damage beside it (agent).

## Checked

`computed` with one-off scripts that were not kept, on combos of 20 s made by the
generator, back attack damage +5% for 10 s on two skills, B used while the buff
of A is up. "By hand" adds up what the buff amplifies in the seconds point 5
gives each use.

| | Kunoichi Awakening | Warrior Awakening | Hashashin Succession |
|---|---|---|---|
| A, then B, used at | 2139 at 0.00 s, 3114 at 7.37 s | 1730 at 0.00 s, 388 at 7.54 s | 6137 at 3.50 s, 5615 at 10.74 s |
| left when B renews it | 2.63 s | 2.46 s | 2.77 s |
| A adds, with and without; by hand | 18650; 18650 | 19845; 19845 | 16314; 16314 |
| B adds, with and without; by hand | 18071; 18071 | 19862; 19862 | 9500; 9500 |
| in the seconds both cover | 7004 | 4531 | 5870 |
| the buff adds in all | 43724, +2.11% | 44238, +2.33% | 31685, +1.78% |

So "with and without" and the owner's count of seconds are one rule.

The first hit of a skill that takes add-ons lands 0.44 s after its start in the
middle case, and within 1.2 s for 9 of 10 (1268 skills, attack speed +20%): the
buff ends that much later than the app has it now.

What the buffs of point 2 are worth while up, with the typical stats:

| buff | gain |
|---|---|
| All special attack damage +2% | 1.6% to 1.7% |
| down or air +10%, at a share of 10% | 0.6% |
| air +5%, at a share of 10% | 0.3% |
| down or air, at a share of 0% | 0 |
| for comparison, back +5% at 75% | 2.4% |

Skills a combo can use that give one: down 16, air 2, special 1, each class and
spec counted. No skill but four class buffs gives back attack damage; those, and
the add-on, count already.

## Alternatives considered

- **One formula over the whole combo at the end.** Right only for what is always
  up: which skills a 7 s buff covers, and how attack speed moves the skills,
  would be lost. The method runs the formula for each use.
- **All the seconds of a renewed buff for the use that renews it.** It would pay
  a use for damage the combo has without it.
- **Sharing the seconds both cover between the two.** The sum would fit, but
  neither figure would say what the combo loses without that use.

## Consequences

- Built on 2026-12-26. "Add-ons" and "What
  counts" in [`dps-method.md`](../dps-method.md) have the rules, and decision 0059
  has a line that points here.
- Combos with add-ons get slightly other figures.
- The figure of point 4 is shown in the box of the Timeline, as "What its buffs
  add" (screens 160 to 162, approved by the owner on 2026-12-26).
