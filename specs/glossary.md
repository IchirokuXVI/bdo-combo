# Glossary

Status: draft
Last updated: 2027-01-01

Terms as this project uses them. Game terms follow in-game tooltips; where a
community term differs, both are given.

| Term | Meaning |
|---|---|
| Succession | The class specialisation that keeps the main weapon and upgrades pre-awakening skills. The other is Awakening |
| Prime | A Succession-upgraded version of a skill. Written `Prime: <skill>`; sheets shorten it to `P:` |
| Absolute | An upgraded pre-awakening skill available to both specialisations. Sheets shorten it to `A:` |
| Rabam | Community name for a skill learned by combining two pre-awakening skills, for example Shuriken: Moon Dive |
| Flow | A follow-up skill or attack that only comes out during or after another skill. Also the act of chaining into it |
| Core | A skill chosen to receive an extra protection or effect. Not researched yet for Ninja |
| Add-on | An extra effect (buff or debuff) the player attaches to a skill; it triggers when the skill hits |
| BSR | Black Spirit's Rage. A gauge; at 100% or 200% some skills turn into a stronger version and grant a 60 s buff |
| Non BSR | Numbers that assume Black Spirit's Rage is not used. The project baseline |
| SA | Super Armor. Cannot be knocked down or stunned during it |
| FG | Forward Guard. Blocks attacks from the front |
| iframe | Invincible frames. No damage taken during them. Tooltips say `Invincible` |
| Cancel | Starting skill B before skill A's animation ends, cutting A short. The damage of A still applies |
| On cooldown | Using a skill before its cooldown ends. Some skills allow it with reduced damage and without their effects |
| Quick slot | The numbered hotbar. Guides say `hotbar`. Some skills have no key combination and can only be used from it |
| Frame | 1/60 of a second. Community sheets time animations in frames |
| `%/s` | Skill damage percent per second. See [`dps-method.md`](dps-method.md) |
| Variant | One specific way of using a skill: normal, cancelled by a named skill, or entered through a flow. Each variant has its own time |
| Combo | An ordered list of skill uses. Its DPS is total damage over total time |
| Loop | A combo whose last skill leads back into its first, played again and again. One time through is a pass, with the wait back to the start. Its first pass starts with nothing up; the repeating pass is the one every later pass is like ([`dps-method.md`](dps-method.md), "Window"). The generator can make loops ([decision 0074](decisions/0074-generated-loops.md)) |
| String | A short fixed sequence of at least two skills that recurs across combos or that a guide treats as a unit |
| Compatible | String B is compatible after string A when every skill B needs is usable when A ends |
| Style | What suggestions and generated combos aim for: Most damage, Flow sequences or Low APM ([decision 0064](decisions/0064-suggestions-and-the-combo-generator.md)). A class can have [an exception in one style](class-mechanics.md#exceptions-that-hold-in-one-style-only) |
| APM | Actions per minute. In the app one use of a skill is one action: keys held or pressed several times inside a skill are not known |
| Suggestion | A skill or string that the combo builder offers to add next, with what could follow it |
| Freestyle | A long combo built by chaining strings by priority instead of following a fixed list |
| UI layout | A saved arrangement of the game interface; specs also call it a UI design. Independent of combos; a combo can have several layouts and a layout can serve several combos. See [decision 0009](decisions/0009-combos-and-layouts-many-to-many.md) |
| Window | The span of time a combo's DPS is measured over |
| Best frames | The time of a skill use as measured: the second-fastest clean observation of that variant ([decision 0003](decisions/0003-combo-build-rules.md)) |
| Whole-skill time | The time of a skill played to its end, with nothing cutting it short. Used before a wait and for the last skill of a combo |
| Wait | A pause inside a combo until the next skill is off cooldown. The skill before it plays in full. Written `~` before the skill; it may be 0 frames. An automatic wait of 20 frames, which is not written, comes before a skill that begins out of a step, a run, a jump, a dodge or a guard when no skill leads into it ([`dps-method.md`](dps-method.md), "What can start a combo") |
| Effect | A buff on the player or a debuff on the target that a skill applies for a set time. What each gives, and what that is worth, is in [`dps-method.md`](dps-method.md) |
| Class buff | The long buff of a class and spec, about 30 s every 3 minutes (Succession Ninja: Prime: Malicious Cut). The user turns it on for a whole combo |
| Black Spirit's Rage (BSR) | A buff any class can use when its rage is full. Here always the 100% one; the user turns it on for a whole combo |
| As played | Frame counts measured from one player's video (`times` in `footage-combos.json`). A record only; the app does not use them |
| Input notation | `W A S D` movement keys, `LMB` / `RMB` mouse buttons, `+` pressed together. Tooltips print arrows: ↑ ← ↓ → are W A S D |
