# 0065: Class mechanics count in a combo, and are researched first

Status: accepted
Date: 2026-12-26
Decided by: project owner, in chat on 2026-12-26 (points 1, 2, 4, 5 and 6); the
agent proposed the points marked "agent", and the owner accepted the whole record
the same day

## Context

Many classes have a mechanic of their own: something one skill builds and
another uses, a form that opens other skills, or ammo that changes every skill.
These are not the passives of
[0060](0060-class-passives-in-a-combo.md), which give critical rate, special
attack damage or speed. The app does not know them, so some of its figures and
combos are wrong. `computed` on 2026-12-26 with the app's own code, client 3554:

| class and spec | what the app does |
|---|---|
| Agent Awakening | To the Gallows does 0 damage. Wraithfire always counts the attacks of the awakened scythe: 28180% in place of 7884% |
| Kunoichi Succession | the release hits of Prime: Danse Macabre (7484% x2) and Prime: Wheel of Wrath (10478% x2) never count |
| Deadeye | Absolute: Quick Draw counts with regular ammo and Absolute: Gunslinger's Entrance with Marni rounds, in one combo. Absolute: Sunset Piercer does 0 damage |
| Seraph | the search made one combo of 10 s with normal, Sacra and Purga skills, which need different forms |

## Decision

1. **They count.** A class mechanic that changes the damage, the time or the
   cooldown of a skill, or which skills can be used, counts in a combo: in its
   score, its checks, the suggestions and the generator.
2. **One engine.** The main engine is the same for every class. A class and spec
   that needs more gets a small part of its own. The main engine never names a
   class (agent: the last sentence).
3. **Data before code** (agent). What several classes share, such as a counter
   that skills raise, others use up and that runs out, is written once, and a
   class gives only its values. A class gets code of its own only for what its
   data cannot say.
4. **Research first.** Every class and spec is looked at, one by one, before
   anything is built. How it is built is decided after that, in a record of its
   own: some classes may not fit points 2 and 3 as they are written here.
5. **Compared with players.** Two combos that players use are recorded for each
   class and spec, where they can be found, and compared with ours. They are kept
   as research. They are not imported into the app, as the owner decided on
   2026-12-25 for the
   [community sheets](../../docs/research/community-dps-sheets.md).
6. **Confirmed by the owner**, from the game:
   - Kunoichi Succession: Prime: Danse Macabre and Prime: Wheel of Wrath use up
     the three jutsu (Ghost, Soul, Spirit).
   - Agent Awakening: a Soul Snatch skill always raises the level by one when it
     hits.
7. **A choice made before the fight is not a state** (agent). Two skills of which
   a player can have only one, such as Agent's Piercing Round and Explosive Round,
   are a setting of the character, not something a combo builds.

## Alternatives considered

- **Build Kunoichi and Agent now, the others later.** Faster to a first result,
  but the shape would be made for the two simplest cases, and Deadeye or Seraph
  could force it to be made again.
- **Code of its own for every class.** Free to do anything, but the same timers and
  counters would be written, and go wrong, many times.
- **Data only, no code for a class.** The simplest to check. Not promised, since
  nobody knows yet whether it can hold every class.
- **Leave the figures and warn the user.** Honest, but the generator would go on
  making combos the game does not allow.

## Consequences

- Until this is built, the figures of these classes stay wrong as in the table.
- The research gives each class and spec a page: its mechanics, two combos of
  players and what differs from ours.
- A later record decides the shape of the data, the parts of a class, how the
  search keeps combos that are still building a state, and where the choice of
  point 7 is set.
- [`dps-method.md`](../dps-method.md) and
  [`research-data-files.md`](../research-data-files.md) change when it is built,
  not now.
