# 0069: Every page has the Class field in its header and shows one class

Status: accepted
Date: 2026-12-26
Decided by: project owner (points 3 to 6 proposed by the agent, accepted 2026-12-26)

Changes [0011](0011-browse-page-and-cards.md), point 2, and
[0012](0012-library-save-and-apply.md), point 4: the class is no longer a
filter that can be left open.

## Context

The combo builder and Skills had the Class field in the page header. Browse
and Saved had it in the row of filters, with "All classes", so the header
changed when going from one page to another. A list that mixes the combos and
layouts of several classes is also of little use: a player looks for one
class.

## Decision

1. Browse, Saved, the combo builder and Skills have the Class field in the
   page header, in the same place. For now; the owner may change it later.
2. Browse and Saved show one class at a time. There is no "All classes".
3. The field offers a class with its spec, as "Ninja, Succession", as in the
   combo builder and Skills: a combo or a layout belongs to one spec.
4. Browse and Saved share the class: what one shows, the other starts on. It
   is kept in the browser; on a first visit it is "Ninja, Succession". The
   combo builder and Skills keep their own, because changing the class of the
   builder empties the combo.
5. When the class has nothing, the page says which classes have something, so
   saved items of another class do not look lost.
6. Pages about one combo or layout, and "Our changes", which is about all
   classes, have no Class field.

## Alternatives considered

- Keep "All classes" as a choice in the header: it brings back the mixed
  list.
- The class without its spec: the field would differ from the other two
  pages, and the list would mix two specs that share no combo.
- One class for all four pages: see point 4.

## Consequences

- Seeing everything that is saved takes one look for each class. "Saved (4)"
  in the navbar still counts all of them.
- The address of Browse and Saved has the class and the spec.
