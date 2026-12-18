# 0028: Fonts are served with the app; components use SCSS modules

Status: accepted
Date: 2026-12-18
Decided by: project owner (accepted 2026-12-18)

## Context

The approved mocks load Barlow and Barlow Condensed from Google Fonts and
type every style into each element. The app needs one home for each value
of the [design standard](../design-standard.md), and a way to style its
components. The app runs on the user's computer and should not contact
another site to show its text
([decision 0010](0010-local-app-with-shipped-content.md)).

## Decision

1. **Fonts.** The fonts are files served with the app, never requested from
   Google or any other site. They come from the packages
   `@fontsource/barlow` (weights 400, 500, 600) and
   `@fontsource/barlow-condensed` (weight 600).
2. **Styling.** Each component is styled with SCSS as a CSS Module,
   `<Name>.module.scss` beside `<Name>.tsx`, compiled with the package
   `sass-embedded`.
3. **Shared values.** Every value of the design standard is a CSS custom
   property, defined once in `src/styles/tokens.scss` with a name taken
   from the standard's tables (`--color-accent`, `--text-56`,
   `--space-16`). Components read these properties and never type a colour,
   size or spacing themselves.
4. **What SCSS adds.** SCSS gives only what a custom property cannot: the
   phone width for media queries, and mixins, kept in
   `src/styles/_mixins.scss`.

## Alternatives considered

- Fonts from Google Fonts, as in the mocks: a request to another site on
  every start, and different text without internet.
- Plain CSS Modules: a custom property cannot be used in a media query, so
  the phone width would be typed in each file.
- CSS-in-JS or a utility framework: more to learn and to check against the
  standard, for no need found here.

## Consequences

- The design values can be read and changed in the browser's tools.
- Two font packages and one build package are added (agreed by the owner,
  2026-12-18).
- The "Text" section of the design standard names where the fonts come from.
