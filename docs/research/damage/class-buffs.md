# Black Spirit's Rage and the class buffs

Checked: 2026-12-23. Region: NA/EU. Patch: live as of 2026-12-23, client 3554.

What the two buffs give that a user can turn on for a whole combo. Findings, not
decisions: the choice is in
[decision 0055](../../../specs/decisions/0055-what-each-buff-does-to-a-combo.md)
(`proposed`). Data: [`buffs.json`](buffs.json). What a buff is worth in damage:
[`damage-formula.md`](damage-formula.md). S numbers: [`sources.md`](../sources.md).

## Black Spirit's Rage (BSR)

| Rage used | All AP | Attack and casting speed | Critical rate | Other | Length |
|---|---|---|---|---|---|
| 100% | +30 | +25% | +30% | | 60 s |
| 200% | +55 | +25% | +50% | max HP +2000 | 60 s |

- Three sources agree: the official notes of 2024-06-05 (S60), today's tooltip
  (S04, skill 3459) and the buffs of skill 3459 in the files of client 3554.
  So nothing changed it since: the client is the live one.
- The notes give it to every class. Shai also keeps a skill of its own; the notes
  do not print its values. The owner says that Shai gets only critical rate +50%
  for 1 minute (`unverified`).

## Class buffs

The long buff a class casts about every 3 minutes: 30 s long, 180 s cooldown.
Values are those of the tooltips (S04), read by
[`class_buffs.py`](../../../scripts/research/class_buffs.py).

**Which skill it is, is `unverified` until the owner agrees.** The rule: the
skill with a 180 s cooldown and a buff of 20 s or more; a "Prime" one before any
other. Four specs have none like that:

| Spec | Chosen | Why |
|---|---|---|
| Awakening and Succession Tamer | Absorb Heuklang | 60 s on the caster, 330 s cooldown |
| Awakening Nova | En Garde | 30 s, and its cooldown is 30 s too: it can always be up |
| Wukong | none | no timed AP, speed or critical buff of 20 s or more |

Different from the rest: Crimson Eclipse (Awakening Kunoichi) lasts 20 s, every
120 s. Accuracy has no known value in damage, so Prime: Enhanced Spirit
(Succession Warrior), which gives nothing else, changes no figure.

| class and spec | chosen | gives | other candidates |
|---|---|---|---|
| agent-awakening | Gannicus's Burden (9138) | all_ap +30, accuracy +60, crit_rate +100% |  |
| agent-succession | Prime: Gannicus's Gambit (9968) | all_ap +30, accuracy +60, crit_rate +100% |  |
| archer-ascension | Watcher (3915) | all_ap +20, accuracy +48, down_damage +10%, air_damage +10%, back_damage +10%, crit_damage +10%, crit_rate +100% |  |
| berserker-awakening | Titan Syndrome (1844) | melee_ap +35 |  |
| berserker-succession | Prime: Berserk Form (5411) | crit_rate +30% | Titan Syndrome (1844): melee_ap +35 |
| corsair-awakening | Family's Honor (6705) | all_ap +20, attack_speed +20%, crit_rate +20% |  |
| corsair-succession | Prime: Hydropower (6625) | all_ap +10, attack_speed +15% |  |
| dark-knight-awakening | Overlord (2422) | attack_speed +30%, crit_rate +24%, accuracy +80 |  |
| dark-knight-succession | Prime: Spirit Absorption (4781) | attack_speed +30%, crit_rate +24%, accuracy +80 | Overlord (2422): attack_speed +30%, crit_rate +24%, accuracy +80 |
| deadeye-ascension | Gunslinger's Standoff (9043) | all_ap +10, crit_rate +30% |  |
| dosa-awakening | Elemental Invocation (8768) | all_ap +30, crit_rate +50% |  |
| dosa-succession | Prime: Cloud Legion (8711) | accuracy +80, down_damage +15%, air_damage +15%, back_damage +15%, crit_damage +15% |  |
| drakania-awakening | Burning Resolve (7044) | all_ap +30, crit_rate +30%, accuracy +60, attack_speed +10% |  |
| drakania-succession | Prime: Dragon's Fury (6976) | all_ap +30, accuracy +60, attack_speed +15% | Burning Resolve (7044): all_ap +30, crit_rate +30%, accuracy +60, attack_speed +10% |
| guardian-awakening | Omua's Glare (5103) | all_ap +20, crit_rate +50%, accuracy +60, crit_damage +20% |  |
| guardian-succession | Prime: Omua's Aura (5213) | all_ap +20, crit_rate +50%, accuracy +60, crit_damage +20% | Omua's Glare (5103): all_ap +20, crit_rate +50%, accuracy +60, crit_damage +20% |
| hashashin-awakening | Aal's Grace (5619) | all_ap +20, crit_rate +30%, accuracy +60, attack_speed +20%, crit_damage +15% |  |
| hashashin-succession | Prime: Blade's Pact (5658) | all_ap +30, accuracy +60, attack_speed +15% |  |
| kunoichi-awakening | Crimson Eclipse (2150) | all_ap +20, attack_speed +10%, accuracy +40, crit_rate +16% |  |
| kunoichi-succession | Prime: Ninjutsu Commence (4630) | all_ap +20, attack_speed +20%, accuracy +60, crit_rate +24% | Crimson Eclipse (2150): all_ap +20, attack_speed +10%, accuracy +40, crit_rate +16% |
| lahn-awakening | Annihilator (3293) | all_ap +25, attack_speed +25% |  |
| lahn-succession | Prime: Crescent Charm (4885) | all_ap +20, attack_speed +25%, crit_rate +20% | Annihilator (3293): all_ap +25, attack_speed +25% |
| maegu-awakening | Foxspirit Conduit (7362) | all_ap +25, crit_rate +30% |  |
| maegu-succession | Prime: Foxspirit: Form (7279) | all_ap +25, crit_rate +30% |  |
| maehwa-awakening | General's Might (2065) | all_ap +20, accuracy +60, crit_rate +30%, attack_speed +20% | Tiger Blade (1554): attack_speed +23% |
| maehwa-succession | Prime: Blade of Maehwa (4243) | all_ap +35, crit_rate +30%, attack_speed +20% | Tiger Blade (1554): attack_speed +23%; General's Might (2065): all_ap +20, accuracy +60, crit_rate +30%, attack_speed +20% |
| musa-awakening | Musa's Soul (1988) | all_ap +30, accuracy +60 | Tiger Blade (1289): attack_speed +23% |
| musa-succession | Prime: Eye of the Storm (4766) | all_ap +30, crit_rate +30%, accuracy +60 | Tiger Blade (1289): attack_speed +23%; Musa's Soul (1988): all_ap +30, accuracy +60 |
| mystic-awakening | Dragonize (2773) | all_ap +32, attack_speed +30% |  |
| mystic-succession | Prime: Amplify Martial Spirit (5374) | all_ap +28, accuracy +60, attack_speed +30% | Dragonize (2773): all_ap +32, attack_speed +30% |
| ninja-awakening | Asura (2109) | all_ap +20, accuracy +80 |  |
| ninja-succession | Prime: Malicious Cut (4691) | all_ap +20, accuracy +80, crit_rate +30%, back_damage +10%, air_damage +10%, down_damage +10% | Asura (2109): all_ap +20, accuracy +80 |
| nova-awakening | En Garde (5908) | all_ap +40, casting_speed +15% |  |
| nova-succession | Prime: Distorted Guard (5940) | casting_speed +20% |  |
| ranger-awakening | Guardian (1856) | attack_speed +30%, crit_rate +20% |  |
| ranger-succession | Prime: Feathers of the Spirits (4114) | all_ap +20, attack_speed +30%, crit_rate +20%, accuracy +60 | Guardian (1856): attack_speed +30%, crit_rate +20% |
| sage-awakening | Electrify (6273) | all_ap +30, accuracy +60, crit_rate +50% |  |
| sage-succession | Prime: Optimization (6154) | magic_ap +30, crit_rate +50%, crit_damage +20% | Electrify (6273): all_ap +30, accuracy +60, crit_rate +50% |
| scholar-ascension | Particle Acceleration (8060) | all_ap +30, accuracy +80 |  |
| seraph-ascension | Sacra: Proclamatio (9847) | back_damage +10%, down_damage +10%, air_damage +10% |  |
| shai-talent | Do it Better! (4097) | all_ap +40, special_damage +2% |  |
| sorceress-awakening | Grim Reaper (1792) | all_ap +45, accuracy +48, crit_rate +100% |  |
| sorceress-succession | Prime: Abyssal Vanguard (4564) | all_ap +45, accuracy +48, crit_rate +100%, casting_speed +20% | Grim Reaper (1792): all_ap +45, accuracy +48, crit_rate +100% |
| striker-awakening | Descent of Fury (2559) | all_ap +35, attack_speed +30% |  |
| striker-succession | Prime: Unleashing Potential (5329) | all_ap +32, attack_speed +30% | Descent of Fury (2559): all_ap +35, attack_speed +30% |
| tamer-awakening | Absorb Heuklang VI (231) | all_ap +10, attack_speed +20%, crit_rate +60% |  |
| tamer-succession | Absorb Heuklang VI (231) | all_ap +10, attack_speed +20%, crit_rate +60% |  |
| valkyrie-awakening | Noble Spirit (1944) | casting_speed +10% | Breath of Elion III (764): crit_rate +20%; Celestial Cry (2747): accuracy +20 |
| valkyrie-succession | Prime: Glory of Enslar (4142) | casting_speed +10% | Breath of Elion III (764): crit_rate +20%; Noble Spirit (1944): casting_speed +10%; Celestial Cry (2747): accuracy +20 |
| warrior-awakening | Executioner (1764) | all_ap +45, attack_speed +30% |  |
| warrior-succession | Prime: Enhanced Spirit (4066) | accuracy +80 | Executioner (1764): all_ap +45, attack_speed +30% |
| witch-awakening | Psyche of Aad Sphera (2165) | casting_speed +20%, crit_rate +20%, all_ap +20, accuracy +60 |  |
| witch-succession | Prime: Elemental Palace (4934) | casting_speed +20%, crit_rate +30%, all_ap +20, accuracy +60 | Psyche of Aad Sphera (2165): casting_speed +20%, crit_rate +20%, all_ap +20, accuracy +60 |
| wizard-awakening | Controlled Madness (2211) | casting_speed +20%, crit_rate +30%, accuracy +60, all_ap +20 |  |
| wizard-succession | Prime: Elemental Palace (4934) | casting_speed +20%, crit_rate +30%, all_ap +20, accuracy +60 | Controlled Madness (2211): casting_speed +20%, crit_rate +30%, accuracy +60, all_ap +20 |
| woosa-awakening | Lunar Serenade (7717) | all_ap +25, crit_rate +50% |  |
| woosa-succession | Prime: Butterfly Dream (7634) | all_ap +32, crit_rate +30% |  |
| wukong-ascension | none found |  |  |

A skill is a candidate when its cooldown is 100 s or more.

## Do they add up?

Every buff in `buff.dbss` has a stacking `group` and a `level`. Buffs of one
group share one place, and the higher level stays: the program's reading of the
fields, not tested in the game ([`effects.md`](../game-files/effects.md)).
Client 3554; Ninja and Kunoichi from [`ninja.json`](../game-files/ninja.json) and
[`kunoichi.json`](../game-files/kunoichi.json).

| Buff | From a skill of the combo | Class buff | BSR 100% | Read as |
|---|---|---|---|---|
| AP | 2001, level 66 (Fatal Blow, Moon Dive: melee AP +20) | 2066, level 86 (Malicious Cut, Ninjutsu Commence: All AP +20) | 2154, level 12 | all add up |
| Critical rate | none | 2031 (Malicious Cut 148, Ninjutsu Commence 125) | 2162, level 2 | add up |
| Attack speed | **2027**, level 21 (Shadow Slash, Ghost Claw: +15%) | **2027**, level 36 (Ninjutsu Commence: +20%) | **2027**, level 53 | only the highest counts |

- Fatal Blow and Moon Dive share a group, and so do Shadow Slash and Ghost Claw.
  That agrees with what the owner knows: the same buff from two skills does not
  add up.
- **For attack speed the files disagree with the owner's experience**, that BSR
  adds to everything. By the files Ninja has +65% with BSR, not +80%.
- No web page was found that says whether BSR adds to a skill's attack speed
  (searched 2026-12-23). S42 was not read again for this.

**To settle it:** one skill with a known time, such as Red Rain into Ninja Step,
with Shadow Slash's buff up, without and with BSR. From 80.2 frames without it,
68.9 are expected if they add up (+53% to +78%) and 75.3 if not (+63%). These
use the recording of 2026-12-23, made with no crystals.

| Combo C1, `computed` | They add up | BSR replaces |
|---|---|---|
| attack speed after Shadow Slash | +80% | +65% |
| C1 with BSR | breaks at step 20: Shuriken Malice is ready in 0.33 s | 21 of 21 skills, 9.037 s, 118335 `%/s` |

By `python scripts/research/dps_method.py C1 --rage`, and with `--replace`.

## Unknown

- Whether the buffs of the add-ons and of Vell's Heart share group 2027. The
  recordings say that Fatal Blow's add-on (+10%) adds to Shadow Slash's buff.
- Shai's BSR values from an official page.
