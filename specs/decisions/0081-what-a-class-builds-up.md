# 0081: What a class builds up is a state with versions of its skills

Status: proposed
Date: 2026-12-28
Decided by: agent, while building part 5 of plan 30; the owner has not
confirmed it

## Context

Many classes build something up and use it: jutsu, Serene Mind, ions, a form,
a helper with a time. The rule of each is in
[class-mechanics.md](../class-mechanics.md) and asks for the needs N1 to N19.
[Decision 0065](0065-class-mechanics-in-a-combo.md) wants one engine that knows
no class. A trial with Kunoichi Succession, whose rule is accepted, showed what
the engine must do.

## Decision

1. The values are in `class-mechanics.json`
   ([decision 0080](0080-a-file-for-what-a-class-adds.md)), in more lists
   for a class and spec: **states**, **gives** and **versions**; **forms** with
   what each skill asks of them and does to them; and what **shortens** a
   cooldown.
2. A **state** has a name, how long it lasts (or no end), the most there can be
   of it, and how much there is at the first step of a combo. A counter is a
   state of which there can be more than one.
3. A skill **gives** a state when it is used, or once a hit has landed. A use on
   cooldown gives none, unless the file says so.
4. A skill has **versions**: with these states up, or without them, its hits do
   other damage, and it can use states up. An addition (decision 0080) can ask
   for states in the same way. The first version that fits counts. A use left
   before its first hit uses nothing up.
5. A skill can be **used on cooldown** only when it has a version for it. It
   does not start the cooldown again, and gives none of the skill's buffs. Without such a version nothing changes:
   the skill waits or the combo breaks.
6. A state that is up is in the same set as the buffs that are up. So a loop
   carries it from pass to pass as it does a buff, and the damage of a step sees
   it.
7. **The search** keeps two combos apart when their states differ, and counts a
   state that is up for the damage it will add once it is used, so that a combo
   is not dropped while it builds one up.
8. A **form** is one of a list of which exactly one is on: Hexeblood or
   Dragonblood, Accel or not, the kind of ammunition. Nobody has to say which one
   a combo starts in: any that lets all its skills come out, unless the class
   always starts in one. A skill that cannot come out in the form that is on
   breaks the combo: "Sundering Roar needs Hexeblood". A loop must end in the
   form it starts in.
9. A skill can **shorten** the cooldown of others by some seconds, for one of
   them only when it comes straight after it.
10. **Groups**: of some states only so many can be up at once, and one more ends
   the oldest: Dosa's two circles.
11. A version, or a stronger skill, can hold for some **starts** of the skill
   only, where the game's files tell the two apart by the skill before.
12. An addition can come only when the skill is **left before its first hit**.
13. What we know a skill does and do not count is **left out** in words, and
   Checks shows them.
14. Where a class has no such list, nothing is worked out and every figure is the
   same as before.
15. A **learned** skill that changes others is in the same file: what it makes
   stronger, which buff it adds, or the form a combo starts in. It counts when
   the user picks it (decision 0066, point 5). With no pick, each of its choice
   is worked out and the better one for the combo counts.

## Alternatives considered

- Code for each class: 50 class specs, and every patch would change code.
- A state as a buff with a time only: it cannot be used up, nor counted.
- A form that the user picks before the combo: one more setting, and wrong as
  soon as a combo changes form. Where a pick is
  made before the fight, as for Seraph, it is one of the skills to learn.
- A version of a skill as a skill of its own: the user would have to choose
  between two entries of the same skill, and a saved combo would hold a number
  that no skill has.

## Consequences

The search looks at more combos for a class with states. The
Timeline says which state is up and Checks why a skill does less (mocks 175 to
182). A class with a choice of learned skills that change others takes one search
for each of them while none is picked.
