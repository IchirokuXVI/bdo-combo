# What changed from client 3561 to 3569

Checked: 2027-01-01. Region: EU install. Client 3569, live 2026-12-31; the
install went from 3561 straight to it. Everything is `computed` by
[`game_files_diff.py`](../../../scripts/research/game_files_diff.py)
([how](access.md#what-a-patch-changed)), unless a row says otherwise.

## Files

| State | Files |
|---|---|
| same | 835,083 |
| changed | 668 |
| added | 192 |
| removed | 181, of which 178 are the offset files of `.dbss` tables |
| `.dbss` table renamed to `.bss` | 191: 7 with the same content, 27 changed, 157 with no old copy to compare |
| unknown | 45,316: same size, in an archive that was written again, no old copy |

The action files of all classes changed, and the one they share. Of the 156
files of what players summon, 155 are the same and one (`psc_normal`) is
unknown. Of what changed inside the action files, only what our data holds was
compared ([below](#what-changed-in-each-spec)).

## Skills of a class

122 rows of the skill table changed and 22 are new. 114 of the changed ones
belong to five classes; the other 8, and the new ones, are items.

| Class | Rows | Skills | What changed |
|---|---|---|---|
| Agent | 5 | The Silent Acres, Reap | damage against players only |
| Archer | 19 | Covering Fire, Absolute: Covering Fire, Spear of Sylvia, Radiant Explosion, Piercing Light, Marked Bloom, Flow: Light's Trail | damage; Flow: Light's Trail only against players |
| Corsair | 6 | Flow: Squall, Absolute: Squall, Prime: Mareca: Whale Song, Mareca: Spiral of Dreams | damage |
| Striker | 29 | Endless Fight, Ultimate Crush, Infernal Destruction, Skull Crusher, Black Spirit: Skull Crusher, Spiral Cannon, Endless Explosion, Rampaging Predator, Fallout, Battle Cry, Echo Spirit, Savage Somersault, Flow: Bite Off, Autumn Blaze | damage; Echo Spirit's cooldown 12 to 11 s; Endless Fight gives a buff (27081) |
| Tamer | 55 | Skybound Stab, Beast Rampage, Allround Spinner and its Prime, Horror Slam, Prime: Roaring, Prime: Upward Claw, Prime: Throat-Burn, Prime: Jolt Wave, Prime: Fearful Trembling | damage; cooldown of Horror Slam 15 to 12 s, of Prime: Jolt Wave 8 to 6 s |
| Tamer | | Resonance | cooldown 13 to 12 s |
| Tamer | | Absorb Heuklang, Summon Heuklang and its Prime, Skyreach | the text now says that attack speed does not count (`NOT_APPLY_SPEED...`) |
| Tamer | | Surging Tide, its Absolute and Prime | new `COOLTIME_SPEED()`; the first two also `COOLTIME_DAM_PVE()` |
| Tamer | | Flow: Intimidation | damage against players only |

What the new calls in the scripts do is `unverified`: the names are the game's
own, the meaning is our reading of them.

## Check

The Global Lab notes of 2026-12-24
([Black Desert Foundry](https://www.blackdesertfoundry.com/global-lab-updates-24th-december-2026/),
read 2027-01-01) announce the same numbers: Echo Spirit 12 to 11 s, Resonance
13 to 12 s, Prime: Mareca: Whale Song 3903% and 9757% to 5074% and 12684%,
Absolute: Squall 5866% to 6922%, The Silent Acres 25.6% to 35.1% and Reap 44.2%
to 48.88% against players, and the same 14 Striker skills. The official notes
of 2026-12-31 were not read: the page gave no text.

## What changed in each spec

The data of all 58 specs was built again from client 3569 with
[`game_files_class.py`](../../../scripts/research/game_files_class.py) and put
in place of that of client 3561. 50 came out the same, apart from the client
and the date. The other 8:

| Spec | Skills with other damage or cooldown | Skills with other starts, cuts or held ways |
|---|---|---|
| Agent Awakening | 0, two tooltip lines about players | 0 |
| Archer Ascension | 6 | 8 |
| Corsair Awakening | 2 | 0 |
| Corsair Succession | 3 | 0 |
| Sorceress Awakening | 0 | 1 |
| Striker Awakening | 13, and Endless Fight gives All AP +32 for 10 s | 0 |
| Tamer Awakening | 6 | 11 |
| Tamer Succession | 8 | 10 |

What the starts and cuts say, against the same notes:

| Skills | In the files | In the notes |
|---|---|---|
| Archer: Double Tap, Righteous Fire, Flow: Light's Trail, Luthraghon's Call, Full Bloom, Righteous Smite, Marked Bloom, Flow: Grand Bloom | attack speed now shortens pieces it did not | attack speed applies to the casting before the attack, or to the end of Double Tap. Righteous Fire and Flow: Grand Bloom were not among the names we read |
| Tamer: Roaring, Void Lightning, Surging Tide, Lightning of Earth, Fearful Trembling, Evasive Attack, Stretch Kick and others | the same | the same |
| Tamer: Horror Slam | one piece in place of two, no slow motion, its two hits 2 frames apart, not 6: no way out between them | the slowed camera is gone; it leads into Prime: Allround Spinner and Prime: Moonlight Strike |
| Sorceress: Dead Hunt (1788) after 3 hits into Violation (1804) | the way out at frame 34, not 43 | a slow combo of the two after 3 hits, with Violation on cooldown, was a bug and is fixed (read as a summary, not word for word) |

The tooltips of the 45 skills whose text changed were read again from BDO Codex
(S04) on 2027-01-01. All 58 tooltip files agree with the tables of client 3569
as well as they did with those of 3561. Passives, class buffs, add-ons, the
skills of each class and the fragments of a shard did not change.

## Open questions

- Surging Tide, its Absolute and its Prime are slower on cooldown now. How much
  is not known. The app has no use of them on cooldown, so nothing counts it.
- The official notes of 2026-12-31 were not read.
