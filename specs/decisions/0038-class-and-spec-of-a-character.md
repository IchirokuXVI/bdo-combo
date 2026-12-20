# 0038: The app finds the class and spec of a character, and a name is optional

Status: accepted
Date: 2026-12-20
Decided by: project owner

## Context

The game's files hold neither the class nor the spec of a character
([decision 0033](0033-game-folder-from-the-browser.md)), so the user types a
name and picks a class for each one. The files do hold the skills placed in
a character's slots, and
[skill-classes.json](../../docs/research/skill-classes.json) says which
classes and which spec each skill number belongs to. On the owner's 28
character files this gave the right class for all 25 that have a skill
placed, and a spec for 18 of them
([skill-classes.md](../../docs/research/skill-classes.md)).

## Decision

1. The app works out the class and spec of each character from the skill
   numbers in `SkillCoolTimeSlot`, `QuickSlotSkillData`, `SkillCommandLock`
   and `BlackSpiritSkillBlock` of its file. `SkillCoolTimeMemo` is never
   read for this. `SkillCommandLock` holds the skills the player locked, so
   that their key does nothing unless the skill is in a quickslot. A locked
   skill counts like a placed one: the character has it.
2. The class:

   | The classes that all its known skills have in common | Class |
   |---|---|
   | one | that one |
   | two or more | not chosen; shown as "Ninja or Kunoichi" until the user chooses one |
   | none, or no skill is known | not known |

   A skill number that is not in the table is ignored. A skill of every
   class is not in the table.
3. The spec, only with one class:

   | Case | Spec |
   |---|---|
   | The class has one spec (Archer, Scholar, Deadeye, Wukong, Seraph: Ascension; Shai: Talent) | that one, and it cannot be changed |
   | A Succession skill placed, no Awakening skill | Succession |
   | An Awakening skill placed, no Succession skill | Awakening |
   | Both kinds, or neither | not known |

   Succession is a skill named `Prime:` or `Succession:`. `Absolute:` and
   `Black Spirit:` skills are neither.
4. What the user chose wins over what the app finds, always, for the class
   and for the spec. The card then says what the skills say.
5. A character record gets an optional `spec`.
6. A name is optional. A character with one class can be picked, with or
   without a name. This replaces "a character is saved once it has both a
   name and a class". Where a character with no name is shown, its class
   and spec stand for it ("Kunoichi, Awakening"). Two such characters of
   the same class and spec look the same there; the user gives one a name
   to tell them apart.
7. What the app finds is worked out again each time it reads the folder.
   The last result is kept on this computer only: it is not a record, and
   neither the export nor the folder has it.
8. A trial character has a file like any other and is listed like any
   other.
9. Characters looks like
   [screen 58](../../docs/design/screens/58-characters-class-found.html):
   two cards per row, Class and Spec side by side, a quiet line that says
   where the values came from, and a message only when the class is
   missing. A phone has the Spec field too, under Class
   ([screen 59](../../docs/design/screens/59-phone-characters-spec.html)).
   It finds nothing, having no folder.

Worked example: 700 is Ninja and Kunoichi, 4707 (Prime: Blade Spin III) is
Ninja. With both placed: Ninja, Succession. With 700 alone: "Ninja or
Kunoichi", no spec.

## Alternatives considered

- Guess Awakening from the skill number: the plan forbids it; the skill
  pages were read instead.
- Count `Black Spirit: Prime: ...` skills as Succession: rejected by the
  owner; they are another version of a skill that is in the table itself.
- Keep the name required: rejected by the owner; most users have one
  character per class and would not name them.
- A "Can be picked" line on every card: rejected by the owner; a card says
  something only when information is missing.

## Consequences

- `saved-data.md` (the character record, and when it is saved),
  `app-screens.md` (Characters, the save dialog, Select character) and the
  open question on classes in `docs/research/ui-file/format.md` must be
  updated when this is built.
- The save dialog's rule becomes: characters with one class, named or not.
- Screen 43 is replaced by screen 58 for the card. Screens 44, 45 and 52
  still show the old card.
- The table is 584 KB with the skill names. The app needs only the number,
  the classes and the spec, and loads the table only when it reads
  characters.
- A new class or skill in the game needs the lists read again, or its
  characters have no known class.

## Open questions

- Whether a character can have a skill of the other spec locked or placed.
  Then both kinds are there and the spec is not known (point 3). Not seen
  on the owner's 28 characters.
