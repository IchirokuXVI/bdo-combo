# Classes of the game

Checked: 2026-12-18, specs 2026-12-19. Region: NA/EU. Patch: live as of 2026-12-18.
Source: official site, "Choose a Class" on
<https://www.naeu.playblackdesert.com/en-US/GameInfo/Class>.

Class names in the site's order. The site marks no class as upcoming, and does
not list specs as separate entries.

Specs come from [senseos.gg](https://senseos.gg/guides/black-desert/bdo-awakening-and-succession/)
(for the 2026-10-29 patch) and [metammo.com](https://metammo.com/black-desert-guide/classes)
(checked there 2026-12-17), compared with the
[patch notes of 2026-12-17](https://www.naeu.playblackdesert.com/en-us/News/Detail?groupContentNo=10989&countryType=en-us):

- The patch notes name the Ascension quest of the five Ascension classes and
  the Talent quest of Shai, and add Agent's Awakening. senseos.gg is older and
  gives Agent Succession only; the patch notes win.
- metammo.com's heading for Shai says "Talent & Awakening", its text only
  Talent. senseos.gg and the patch notes say Talent, used here.
- Guardian is missing from the patch notes' list of Awakening quests; both
  guides give it Succession and Awakening, used here.

## Class icons

Checked: 2026-12-22. Region: NA/EU. One icon per class, in
[`ui-layout/icons/classes/`](ui-layout/icons/classes/), named after the class
with no space (`DarkKnight.webp`). Each is cut from the class's symbol on the
official site's class page: the picture
`https://static.pearlcdn.com/asset/portal/bdo_naeu/contents/img/classes/class_<number>/class_detail_top_symbol.png`,
where the square of 100 px in the middle of its width, starting 116 px above
its lower edge, holds the symbol; made 64 px wide. The number in the address
is the site's own number of the class:

| class | number | class | number | class | number | class | number |
|---|---|---|---|---|---|---|---|
| Warrior | 0 | Ranger | 4 | Sorceress | 8 | Berserker | 12 |
| Tamer | 16 | Musa | 20 | Maehwa | 21 | Valkyrie | 24 |
| Kunoichi | 25 | Ninja | 26 | Wizard | 28 | Witch | 31 |
| Striker | 19 | Mystic | 23 | Lahn | 11 | Archer | 29 |
| Dark Knight | 27 | Shai | 17 | Guardian | 5 | Hashashin | 1 |
| Nova | 9 | Sage | 2 | Corsair | 10 | Drakania | 7 |
| Woosa | 30 | Maegu | 15 | Scholar | 6 | Dosa | 33 |
| Deadeye | 34 | Wukong | 3 | Seraph | 32 | Agent | 35 |

## Classes and specs

| order | class | specs |
|---|---|---|
| 1 | Warrior | Succession, Awakening |
| 2 | Ranger | Succession, Awakening |
| 3 | Sorceress | Succession, Awakening |
| 4 | Berserker | Succession, Awakening |
| 5 | Tamer | Succession, Awakening |
| 6 | Musa | Succession, Awakening |
| 7 | Maehwa | Succession, Awakening |
| 8 | Valkyrie | Succession, Awakening |
| 9 | Kunoichi | Succession, Awakening |
| 10 | Ninja | Succession, Awakening |
| 11 | Wizard | Succession, Awakening |
| 12 | Witch | Succession, Awakening |
| 13 | Striker | Succession, Awakening |
| 14 | Mystic | Succession, Awakening |
| 15 | Lahn | Succession, Awakening |
| 16 | Archer | Ascension |
| 17 | Dark Knight | Succession, Awakening |
| 18 | Shai | Talent |
| 19 | Guardian | Succession, Awakening |
| 20 | Hashashin | Succession, Awakening |
| 21 | Nova | Succession, Awakening |
| 22 | Sage | Succession, Awakening |
| 23 | Corsair | Succession, Awakening |
| 24 | Drakania | Succession, Awakening |
| 25 | Woosa | Succession, Awakening |
| 26 | Maegu | Succession, Awakening |
| 27 | Scholar | Ascension |
| 28 | Dosa | Succession, Awakening |
| 29 | Deadeye | Ascension |
| 30 | Wukong | Ascension |
| 31 | Seraph | Ascension |
| 32 | Agent | Succession, Awakening |

32 classes. The app's class list (`src/data/classes.ts`) copies this table.
