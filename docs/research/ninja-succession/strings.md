# Succession Ninja: strings and compatibility

Checked: 2026-12-14. Region: NA/EU. Mode: PvE.
Patch: live as of 2026-12-14.

Strings cut from the combos in [`combos.md`](combos.md). Numbers are
`computed` with [`../../../specs/dps-method.md`](../../../specs/dps-method.md)
from the rows of [`skills.md`](skills.md). Cooldowns are tooltip values
(source S04). The cuts are ours, made where a flow or a cancel ties skills
together. One source, S12, describes freestyle as built from strings and
names some; see "Strings named by a source" below.

## Strings

| id | name | skills (row) | inputs | time_s | damage_pct | dps_pct_s | cooldowns started (s) | can open | seen in |
|---|---|---|---|---|---|---|---|---|---|
| S00 | Beheading opener | Beheading the Dead first hit (none), Shuriken Malice (T18) | Shift + E, Q | unverified | 63692.46 | unverified | Beheading 10, Malice 4 | yes (B1 opens with it) | B1 |
| S01 | Malice weave | Shuriken Malice cancelled (T01), Evasive Shuriken Malice (T17) | Q, A/D + Q | 0.383 | 51316.20 | 133868.35 | Malice 4, Evasive Malice 7 | yes | B1, A1 |
| S02 | Fatal Blow into Heart Aiming | Fatal Blow (T09), Shadow Slash 1 hit (T31), Heart Aiming cancelled by the next skill (T02) | W + LMB + RMB, A/D + LMB, LMB + RMB | 0.550 | 71760.02 | 130472.76 | Fatal Blow 6, Shadow Slash 3, Heart Aiming 10 | yes | B1 |
| S03 | Fox Claw into Black Moonlight | Fox Claw (T14), Black Moonlight flow (T03) | Shift + RMB, Shift + C | 0.983 | 121699.89 | 123762.60 | Fox Claw 6, Black Moonlight 10 | yes | B1, A1 |
| S04 | Fox Claw into Beheading | Fox Claw (T14), Beheading the Dead flow (T16) | Shift + RMB, Shift + E | 1.483 | 119838.42 | 80789.95 | Fox Claw 6, Beheading 10 | yes | A1 |
| S05 | Reposition chain | Cut Throat (T07), Decapitation cancelled (T12), Moon Dive cancelled (T11), Smokescreen (T23) | F, Shift + Z, Shift + X, Space | 1.867 | 174631.81 | 93552.76 | Cut Throat 7, Decapitation 12, Moon Dive 12, Smokescreen 10 | yes | B1 |
| S06 | Blade Spin | Blade Spin (T06) | quick slot | 0.550 | 73899.80 | 134363.27 | Blade Spin 10 | yes | B1, A1 |
| S07 | Ghost Claw | Ghost Claw full (T15) | quick slot | 0.833 | 70221.58 | 84265.90 | Ghost Claw 12 | yes | B1 |
| S08 | Shuriken Flight | Shuriken Flight (T10) | S + Q, then LMB or RMB | 0.783 | 75990.46 | 97009.10 | Shuriken Flight 7 | yes | B1, A1 |
| S09 | Red Rain | Red Rain (T22) | S + RMB | 1.250 | 83380.44 | 66704.35 | Red Rain 8 | yes (S02 calls it a combo starter) | B1, A1 |
| S10 | Malice into Shadow Stomp | Shuriken Malice (T18), Shadow Stomp (T27) | Q, S + E | 0.667 | 45381.25 | 68071.87 | Malice 4, Shadow Stomp 6 | yes | B1 |
| S11 | Evasive Malice | Evasive Shuriken Malice (T17) | A/D + Q | 0.333 | 25658.10 | 76974.30 | Evasive Malice 7 | yes | B1 |
| S12 | Fatal Blow | Fatal Blow (T09) | W + LMB + RMB | 0.200 | 20481.76 | 102408.80 | Fatal Blow 6 | yes | B1, A1 |
| S13 | Heart Aiming into Fatal Blow | Shadow Slash 1 hit (T31), Heart Aiming cancelled (T02), Fatal Blow (T09) | A/D + LMB, RMB, W + LMB + RMB | 0.550 | 71760.02 | 130472.76 | Shadow Slash 3, Heart Aiming 10, Fatal Blow 6 | yes | B2 |
| S14 | Fox Claw | Fox Claw (T14) | Shift + RMB | 0.500 | 43769.70 | 87539.40 | Fox Claw 6 | yes | B2 |

S13 is S02 with the order changed so that Fatal Blow cancels Heart Aiming.
Same skills, damage and time: footage of B1 shows Heart Aiming is also cut
to 11 frames when Evasive Malice follows it (see
[`frame-measurements.md`](frame-measurements.md)). If S02 is followed by a
skill that does not cancel Heart Aiming, row T08 applies and S02 takes
0.767 s.

"Can open" is `unverified` for every string except S00 and S09: no source
states stance or position requirements, and Heart Aiming's tooltip requires
Shadow Slash or concealment first, which S02 satisfies.

## Compatibility: B directly after A

Rule from `specs/product.md`: B may follow A when every skill B needs is off
cooldown when A ends. Every string is shorter than the shortest cooldown
inside it, so directly after A, B is blocked exactly when the two share a
skill. A cell names the blocking skill, or `ok`. S00 is left out because its
time is unknown; it blocks on Beheading and Malice. S13 has the same skills
as S02, so its row and column are those of S02. S14 blocks on Fox Claw:
with itself, S03 and S04.

| A then B | S01 | S02 | S03 | S04 | S05 | S06 | S07 | S08 | S09 | S10 | S11 | S12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **S01** | Malice, Evasive Malice | ok | ok | ok | ok | ok | ok | ok | ok | Malice | Evasive Malice | ok |
| **S02** | ok | Fatal Blow, Shadow Slash, Heart Aiming | ok | ok | ok | ok | ok | ok | ok | ok | ok | Fatal Blow |
| **S03** | ok | ok | Fox Claw, Black Moonlight | Fox Claw | ok | ok | ok | ok | ok | ok | ok | ok |
| **S04** | ok | ok | Fox Claw | Fox Claw, Beheading | ok | ok | ok | ok | ok | ok | ok | ok |
| **S05** | ok | ok | ok | ok | Cut Throat, Decapitation, Moon Dive, Smokescreen | ok | ok | ok | ok | ok | ok | ok |
| **S06** | ok | ok | ok | ok | ok | Blade Spin | ok | ok | ok | ok | ok | ok |
| **S07** | ok | ok | ok | ok | ok | ok | Ghost Claw | ok | ok | ok | ok | ok |
| **S08** | ok | ok | ok | ok | ok | ok | ok | Shuriken Flight | ok | ok | ok | ok |
| **S09** | ok | ok | ok | ok | ok | ok | ok | ok | Red Rain | ok | ok | ok |
| **S10** | Malice | ok | ok | ok | ok | ok | ok | ok | ok | Malice, Shadow Stomp | ok | ok |
| **S11** | Evasive Malice | ok | ok | ok | ok | ok | ok | ok | ok | ok | Evasive Malice | ok |
| **S12** | ok | Fatal Blow | ok | ok | ok | ok | ok | ok | ok | ok | ok | Fatal Blow |

Exception seen in the data: S03 then S04 (or the reverse) is what combo A1
does. Fox Claw can be used during its cooldown at reduced damage (row T35,
20021.47 instead of 43769.70) and, per S02, its add-on still applies.

## Freestyle rotation as a chain of strings

Combo B1 expressed only with the strings above. Times are frames from the
start of B1 step 2, at 60 frames per second.

| order | string | start_frame | end_frame | B1 steps | cooldown check at start |
|---|---|---|---|---|---|
| 1 | S00 Beheading opener | unverified | 19 | 1 to 2 | first use |
| 2 | S02 Fatal Blow into Heart Aiming, Heart Aiming cancelled (T02) | 19 | 52 | 3 to 5 | first use |
| 3 | S11 Evasive Malice | 52 | 72 | 6 | first use |
| 4 | S06 Blade Spin | 72 | 105 | 7 | first use |
| 5 | S03 Fox Claw into Black Moonlight | 105 | 164 | 8 to 9 | first use |
| 6 | S07 Ghost Claw | 164 | 214 | 10 | first use |
| 7 | S08 Shuriken Flight | 214 | 261 | 11 | first use |
| 8 | S10 Malice into Shadow Stomp | 261 | 301 | 12 to 13 | Malice last started at frame 0: 4.350 s, cooldown 4 s, ok |
| 9 | S05 Reposition chain | 301 | 413 | 14 to 17 | first use |
| 10 | S12 Fatal Blow | 413 | 425 | 18 | Fatal Blow last started at 19: 6.567 s, cooldown 6 s, ok |
| 11 | S09 Red Rain | 425 | 500 | 19 | first use |
| 12 | S01 Malice weave | 500 | 523 | 20 to 21 | Malice last started at 261: 3.983 s, cooldown 4 s, one frame short on sheet times; 4.150 s in the footage, ok. Evasive Malice last started at 52: 7.467 s, cooldown 7 s, ok |

Combo B2 (union reading) as a chain, frames from the start of its step 2:

| order | string | start_frame | end_frame | B2 steps | cooldown check at start |
|---|---|---|---|---|---|
| 1 | S00 Beheading opener | unverified | 19 | 1 to 2 | first use |
| 2 | S13 Heart Aiming into Fatal Blow | 19 | 52 | 3 to 5 | first use |
| 3 | S11 Evasive Malice | 52 | 72 | 6 | first use |
| 4 | S06 Blade Spin | 72 | 105 | 7 | first use |
| 5 | S03 Fox Claw into Black Moonlight | 105 | 164 | 8 to 9 | first use |
| 6 | S07 Ghost Claw | 164 | 214 | 10 | first use |
| 7 | S08 Shuriken Flight | 214 | 261 | 11 | first use |
| 8 | S10 Malice into Shadow Stomp | 261 | 301 | 12 to 13 | Malice last started at 0: 4.350 s, cooldown 4 s, ok |
| 9 | S05 Reposition chain | 301 | 413 | 14 to 17 | first use |
| 10 | S12 Fatal Blow | 413 | 425 | 18 | Fatal Blow last started at 40: 6.217 s, cooldown 6 s, ok |
| 11 | S09 Red Rain | 425 | 500 | 19 | first use |
| 12 | S14 Fox Claw | 500 | 530 | 20 | Fox Claw last started at 105: 6.583 s, cooldown 6 s, ok |
| 13 | S01 Malice weave | 530 | 553 | 21 to 22 | Malice last started at 261: 4.483 s, ok. Evasive Malice last started at 52: 8.017 s, cooldown 7 s, ok |

Unlike B1, every cooldown check passes with room to spare.

## Strings named by a source

S12 (25:53 to 32:15) says the author does not think of single skills while
freestyling but of small strings, and that the DPS sheet S01 should be read
the same way: as flows and cancels that raise a skill's `%/s`, not as a list
of skills. Strings the source names:

| named in S12 | our id | time_s | damage_pct | dps_pct_s | why the source groups them |
|---|---|---|---|---|---|
| Malice, Evasive Malice | S01 | 0.383 | 51316.20 | 133868.35 | "Highest DPS combo" in the kit; top row of S01 |
| Blade Spin, Fox Claw, Black Moonlight | S06 then S03 | 1.533 | 195599.69 | 127565.02 | Black Moonlight is best used as a flow from Fox Claw |
| Decapitation, Moon Dive, Smokescreen | last three skills of S05 | 1.583 | 139247.11 | 87945.54 | Each skill cancels the end lag of the one before |
| Heart Aiming cancelled with Malice or Fatal Blow | S13 | 0.550 | 71760.02 | 130472.76 | Second-highest row of S01, only when cancelled |
| Moon Dive cancelled with Smokescreen or Cut Throat | part of S05 | | | | Same end-lag reason |
| Beheading the Dead, Black Moonlight, Blade Spin | none | not computed | | | All three have a 10 s cooldown and come back together. Order not stated |

What the source says about strings in general:

| statement in S12 | effect on the model |
|---|---|
| Skills are grouped so that their cooldowns come back at the same time. Malice has about half the cooldown of the skills it is paired with, so it is used twice per cycle | A string can be defined by cooldown alignment, not only by flows and cancels |
| The Beheading, Black Moonlight, Blade Spin group only exists when the pull opens with Red Rain. Opening with Beheading splits the group | Which strings are available depends on the opener |
| The author "cannot list all the possible strings"; each player finds their own | The string list is open-ended, not a fixed set per class |
| The class has no loopable combo: opener, main burst, then freestyle | A combo has phases with different goals |

The "other three skills" that Malice is paired with are not named in the
transcript. The footage shows them: Evasive Shuriken Malice, Shadow Stomp
and Cut Throat, demonstrated as the chain Malice, Evasive Malice, Shadow
Stomp, Cut Throat. S06 uses the same chain in a boss fight. Timings and
counts are in [`freestyle.md`](freestyle.md).

## Strings seen in freestyle footage

From [`freestyle.md`](freestyle.md): what one player (S06) repeats in a
107 s boss fight, and what the other (S12) demonstrates.

| string | evidence | our id |
|---|---|---|
| Evasive Malice, Shadow Stomp, Cut Throat | S06: 4 times, and Shadow Stomp is followed by Cut Throat 5 of 5. S12: demonstrated 5 times | none yet; overlaps S10 and S05 |
| Shadow Slash, Heart Aiming, then Evasive Malice or Malice | S06: 7 of 7 Heart Aiming uses | S02 / S13 without Fatal Blow |
| Shadow Slash, Heart Aiming, Evasive Malice, Shadow Stomp, Cut Throat | S06: 3 times. The longest chain that repeats | the two rows above joined |
| Blade Spin, Fox Claw, then Beheading or Black Moonlight | S06: Fox Claw is followed by one of the two 9 of 14 times. S12: demonstrated twice | S06 then S03 or S04 |
| Malice, Fatal Blow | S06: 6 times, the most common thing after Malice | none yet |
| Malice, Evasive Malice | S06: only 3 of 23 Malice uses, although it is the sheet's top entry | S01 |
| Moon Dive, Smokescreen | S06: 2 of 4 Moon Dive uses | end of S05 |

A second boss fight by a different player (S13, 127 s) uses different
strings:

| string | evidence in S13 |
|---|---|
| Beheading, Black Moonlight, Blade Spin, Shuriken Flight | Black Moonlight then Blade Spin 7 of 10; Blade Spin then Shuriken Flight 7 of 10; the three together 6 times. This is S12's "three 10 s skills that come back together" |
| Fatal Blow, Shadow Slash, Malice, Evasive Malice, Shadow Stomp | Twice in full; Malice then Evasive Malice 6 of 7 Evasive Malice uses, as a 2 to 4 frame cancel |
| Cut Throat, Smokescreen, then an unidentified 7 s skill | Cut Throat then Smokescreen 5 of 6 |
| Ghost Claw, then a 12 s skill (Moon Dive or Decapitation) | 4 of 5 |
| Red Rain, Dark Frenzy | 3 times as a flow |

Only Evasive Malice into Shadow Stomp and the 10 s group are common to both
fights. Which strings a player uses is a matter of style, as S12 says.

What the S06 fight shows about how strings are used:

| finding | detail |
|---|---|
| Skills fall into priority groups | Malice and Cut Throat are pressed as soon as they are ready; the 10 s damage skills almost every cooldown; Heart Aiming, Shadow Stomp, Smokescreen and Moon Dive only when needed |
| Strings are short | Nothing longer than five skills repeats in 107 s |
| A fight is not a loop | After an opening that resembles the burst combo, the order is driven by which cooldowns are ready |

## Result

Both rotations are expressed purely as strings, and every adjacent pair is
`ok` in the table above. So the string model in `specs/product.md` can
express them. Things the model as written does not cover were found; they
are recorded under `Open questions` in `specs/product.md`:

1. Compatibility depends on the whole chain, not on the previous string.
   Order 12 is `ok` after S09 in the pairwise table, yet its Malice is
   limited by order 8, four strings earlier.
2. A string's time is not fixed. The last skill of a string is shorter or
   longer depending on the first skill of the next string (cancels), and the
   first skill depends on the previous one (flows). S05 ends with Smokescreen
   here; Moon Dive's 34-frame row only applies because Smokescreen follows.
3. Some skills may be used during cooldown at reduced damage. "Shares a
   skill on cooldown" is then a cost, not a block.
4. Strings are also chosen for cooldown alignment, and the set of usable
   strings depends on the opener (S12).
5. A pull has phases: opener, main burst, freestyle (S12).
