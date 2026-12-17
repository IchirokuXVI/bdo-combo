# 0016: How a combo is edited in the combo builder

Status: accepted
Date: 2026-12-16
Decided by: project owner

## Context

Skills have cooldowns and link rules
([decision 0003](0003-combo-build-rules.md)), so moving one can make the
skills after it impossible to use.

## Decision

1. Skills are moved with drag and drop. The selected skill also keeps its
   name, the time it takes, and buttons to move or remove it. The buttons
   never move, whichever skill is selected, and the skill's text never
   pushes them.
2. The remove button shows a trash icon, and dropping a skill on it removes
   the skill.
3. When a change breaks the combo:

   | Waits allowed | What happens |
   |---|---|
   | no | the combo turns grey from the break on |
   | yes | a wait is added where it is needed |

4. The user can remove a wait. If the combo is then invalid, it turns grey
   the same way.
5. Each string in the list shows its duration.
6. Each single skill in the list shows the time it takes. The time has
   another colour when the skill before makes it faster.
7. The list of single skills has no text under its title.

## Alternatives considered

- Buttons only, without drag and drop: slower; drawn in the first mocks.
- Buttons after the skill's name: they moved with the length of the text.

## Consequences

- A wait fixes a cooldown, not a link rule: a skill that cannot follow the
  one before stays grey with waits allowed.
- The timing data says how much a skill is cut short by the one **after** it
  (`ninja-succession-timings.md`). "Faster because of the skill before" is
  that same cut, shown on the skill being added.
