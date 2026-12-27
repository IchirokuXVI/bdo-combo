# 0077: "When a monster dies" counts the whole pack

Status: proposed
Date: 2026-12-27
Decided by: project owner (points 1 to 3, in chat, 2026-12-27); the agent wrote
the record, which waits for the owner to accept it

## Context

In [decision 0064](0064-suggestions-and-the-combo-generator.md), point 3, a
generated combo can end when a monster dies, and the user picks one monster of
the zone. But zone monsters come in packs, and a combo hits the whole pack. The
owner's recording at Nymphamaré Castle
([zone-monsters.md](../../docs/research/damage/zone-monsters.md)) shows a pack
that is always the same 8, with the same kind always the toughest. Choosing one
of its monsters says little: the pack is dead when the toughest one is.

## Decision

1. **Whole pack.** For monsters that are always in a pack, "When a monster dies"
   has one choice, "Whole pack" (the wording may still change), in place of one
   for each monster of the pack.
2. **The damage it needs** is the HP of the toughest monster of the pack, plus
   about 10%. The extra is there because the HP is an estimate and because the
   player can miss attacks.
3. **Bosses and other monsters** can be shown apart in the same list.

Worked example, Nymphamaré Castle (`computed`):

| monster | in a pack | HP |
|---|---|---|
| Coral Naga Chief Shaman | 1 | 2,400,000 |
| Coral Naga Lookout | 2 | 1,870,000 |
| Coral Naga Trickster | 5 | 1,800,000 |
| **Whole pack** | 8 | 2,400,000 x 1.10 = **2,640,000** |

## Alternatives considered

- One choice for each monster of a pack: the toughest decides when the pack is
  dead, so the others are never the useful choice.
- The average HP of a pack, as `monster-hp.json` has now: the toughest monster
  would still be alive.
- The HP with nothing added: a missed attack, or an HP read a little low, would
  leave it alive.

## Consequences

- Not built. Until it is, `monster-hp.json` keeps its shape and one average for
  a pack.
- When it is built: `monster-hp.json` needs to say which entries are a pack and
  the HP of its toughest monster;
  [research-data-files.md](../research-data-files.md),
  [app-screens.md](../app-screens.md) and [saved-data.md](../saved-data.md)
  (the name of the chosen monster is kept in the browser) change with it.
- A new recording should show the HP of each kind in a pack, not only the
  average.

## Open questions

- Most zones have only the average of a pack, so the HP of the toughest is not
  known. Is the average plus 10% used there until it is measured?
- Do bosses and other monsters shown apart get the 10% too?
