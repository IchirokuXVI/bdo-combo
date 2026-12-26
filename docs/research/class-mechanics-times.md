# Class mechanics: times of steps

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
A part of [class-mechanics.md](class-mechanics.md). Steps of the combos of the class sheets (S71) whose time in the app is more than 10% apart from the row of the sheet, `computed` by [`combo_compare.mjs`](../../scripts/research/combo_compare.mjs). The sheet's row is for one named cancel, at 37% attack or casting speed for most classes; ours runs until the next skill may begin, and depends on which that is. So a row here is a question, not an error.

| spec | skill | row of the sheet | sheet, s | ours, s | ours / sheet |
|---|---|---|---|---|---|
| Agent Awakening | 9150 Violation III | Violation pre- & postcancelled (fast) | 0.83 | 1.05 | 1.26 |
| Agent Awakening | 9150 Violation III | Violation pre- & postcancelled (fast) | 0.83 | 2.69 | 3.23 |
| Agent Awakening | 9906 Absolute: Last Words | Last Words (precancelled) | 0.75 | 1.20 | 1.60 |
| Agent Awakening | 9928 Absolute: Death Ring | Death Ring (precancelled) | 0.75 | 0.92 | 1.23 |
| Agent Awakening | 9924 Absolute: Mayhem | Mayhem into Ashen Execution | 0.73 | 0.92 | 1.25 |
| Agent Awakening | 9150 Violation III | Violation pre- & postcancelled (fast) | 0.83 | 1.05 | 1.26 |
| Agent Awakening | 9167 Wraithfire | Aw: Wraithfire | 1.12 | 3.20 | 2.87 |
| Agent Succession | 7967 Prime: Last Words IV | Last Words (precancelled) | 0.75 | 0.92 | 1.23 |
| Agent Succession | 7987 Prime: Run 'N Gun | Dash N Fire (fast) | 0.42 | 0.48 | 1.15 |
| Agent Succession | 7978 Prime: Scatterin' Hell III | Scatterin' Hell | 0.92 | 1.06 | 1.16 |
| Agent Succession | 9970 Sin | Sin (fastest) | 0.97 | 1.12 | 1.16 |
| Agent Succession | 7967 Prime: Last Words IV | Last Words (precancelled) | 0.75 | 2.24 | 2.99 |
| Agent Succession | 9967 Prime: Hexround: Engage | Hexround: Engage (fast) | 0.33 | 0.38 | 1.14 |
| Agent Succession | 7975 Prime: Death Ring IV | Death Ring (precancelled) | 0.75 | 0.95 | 1.27 |
| Agent Succession | 7978 Prime: Scatterin' Hell III | Scatterin' Hell | 0.92 | 1.11 | 1.21 |
| Agent Succession | 9970 Sin | Sin (fastest) | 0.97 | 1.17 | 1.21 |
| Agent Succession | 7987 Prime: Run 'N Gun | Dash N Fire | 0.57 | 0.50 | 0.88 |
| Agent Succession | 7967 Prime: Last Words IV | Last Words (precancelled, fast) | 0.67 | 0.95 | 1.43 |
| Agent Succession | 7990 Prime: Obsidian Powder | Obsidian Powder (precancelled, skip last hit) | 1.33 | 1.56 | 1.17 |
| Agent Succession | 7987 Prime: Run 'N Gun | Run N Gun | 0.45 | 0.50 | 1.11 |
| Agent Succession | 7988 Prime: Mozambique Drill | Mozambique Drill (fast) | 0.87 | 0.99 | 1.14 |
| Agent Succession | 7985 Prime: Suppressive Shot | Suppressive Shot | 1.00 | 3.92 | 3.92 |
| Berserker Succession | 2808 Axe of Destruction | Axe Of Destruction | 0.62 | 1.50 | 2.43 |
| Berserker Succession | 5421 Prime: Frenzied Destroyer IV | Ultimate: Frenzied Destroyer | 1.18 | 0.48 | 0.41 |
| Berserker Succession | 5438 Prime: Tackling Rock III | Prime: Tackling Rock | 0.52 | 0.18 | 0.35 |
| Berserker Succession | 5435 Prime: Fearsome Tyrant III | Prime: Fearsome Tyrant | 1.45 | 2.12 | 1.46 |
| Berserker Succession | 5443 Prime: Ancient Wave | Prime: Ancient Wave | 0.63 | 0.84 | 1.33 |
| Berserker Succession | 5425 Prime: Fierce Strike IV | Prime: Fierce Strike | 1.35 | 0.61 | 0.45 |
| Berserker Succession | 5421 Prime: Frenzied Destroyer IV | Ultimate: Frenzied Destroyer | 1.18 | 0.85 | 0.72 |
| Berserker Succession | 5438 Prime: Tackling Rock III | Prime: Tackling Rock | 0.52 | 0.73 | 1.41 |
| Berserker Succession | 5435 Prime: Fearsome Tyrant III | Prime: Fearsome Tyrant | 1.45 | 1.66 | 1.14 |
| Berserker Succession | 2808 Axe of Destruction | Axe Of Destruction | 0.62 | 1.18 | 1.91 |
| Berserker Succession | 5432 Prime: Raging Thunder III | Prime: Raging Thunder | 4.35 | 0.61 | 0.14 |
| Berserker Succession | 5440 Prime: Predatory Hunt | Prime: Predatory Hunt | 1.72 | 1.15 | 0.67 |
| Berserker Succession | 2808 Axe of Destruction | Axe Of Destruction | 0.62 | 1.18 | 1.91 |
| Berserker Succession | 5432 Prime: Raging Thunder III | Prime: Raging Thunder | 4.35 | 0.61 | 0.14 |
| Corsair Awakening | 6706 Close Quarters: Charge | Closer Quarter: charge | 0.67 | 0.50 | 0.75 |
| Corsair Awakening | 6704 Pirate's Life For Me | pirate's life standing cast | 0.62 | 0.71 | 1.15 |
| Corsair Awakening | 6702 Ocean's Allure | Ocean's Allure  ( after F ) | 0.53 | 0.64 | 1.20 |
| Corsair Awakening | 6736 Vigor Rush | Vigor Rush ( after wave blast swap ) | 0.50 | 2.19 | 4.38 |
| Corsair Awakening | 6695 Cap'n's Orders: Open Fire! III | Cap's Orders with follow up | 1.72 | 1.04 | 0.61 |
| Corsair Awakening | 6704 Pirate's Life For Me | pirate's life crouching 2 | 0.70 | 1.96 | 2.80 |
| Corsair Awakening | 6706 Close Quarters: Charge | Closer Quarter: charge | 0.67 | 0.46 | 0.69 |
| Corsair Awakening | 6678 Close Quarters: Suppress IV | Closer Quarter Supress ( First part only ) | 0.50 | 0.65 | 1.30 |
| Corsair Awakening | 6695 Cap'n's Orders: Open Fire! III | Cap's Orders with follow up | 1.72 | 1.38 | 0.80 |
| Corsair Awakening | 6692 Crow's Mark III | Crows's Mark Standing | 0.70 | 1.50 | 2.14 |
| Corsair Awakening | 6698 Flow: Earth-render Patraca | Flow: Earth Render | 0.67 | 0.82 | 1.23 |
| Corsair Awakening | 6704 Pirate's Life For Me | pirate's life standing cast | 0.62 | 0.71 | 1.15 |
| Corsair Awakening | 6702 Ocean's Allure | Ocean's Allure  ( after F ) | 0.53 | 0.64 | 1.20 |
| Corsair Awakening | 6736 Vigor Rush | Vigor Rush ( after wave blast swap ) | 0.50 | 2.19 | 4.38 |
| Corsair Awakening | 6701 Light 'Em Up | Light them Up ( no canon dmg ) | 0.50 | 1.07 | 2.14 |
| Corsair Succession | 6731 Prime: Cap'n's Orders: Open Fire! | Prime cap'n orders | 0.50 | 0.57 | 1.14 |
| Corsair Succession | 6629 Prime: Wave Lash IV | wave lash | 0.73 | 0.44 | 0.60 |
| Corsair Succession | 6731 Prime: Cap'n's Orders: Open Fire! | Prime cap'n orders | 0.50 | 0.57 | 1.14 |
| Corsair Succession | 6629 Prime: Wave Lash IV | wave lash | 0.73 | 2.17 | 2.96 |
| Dark Knight Succession | 2415 Blooming Black Rose | Blooming Black Rose | 0.38 | 0.64 | 1.67 |
| Dark Knight Succession | 4798 Prime: Wheel of Fortune IV | Wheel of Fortune fast | 0.72 | 0.83 | 1.16 |
| Dark Knight Succession | 4810 Prime: Pervasive Darkness | Pervasive Darkness 1hit faster | 0.23 | 0.17 | 0.73 |
| Dark Knight Succession | 4794 Prime: Enforcement III | Enforcement fast | 0.35 | 0.73 | 2.09 |
| Dark Knight Succession | 4791 Prime: Ravage Rake IV | Ravage Rake last 2 hits | 0.82 | 0.63 | 0.77 |
| Dark Knight Succession | 2758 Wrath of Vedir | Wrath of Vedir | 0.67 | 0.76 | 1.14 |
| Dark Knight Succession | 4801 Prime: Kamasylvia Slash III | Kamasylvia Slash Charged | 1.27 | 1.66 | 1.31 |
| Dark Knight Succession | 3075 Absolute: Unveiled Dagger | Ultimate Unveiled Dagger | 0.25 | 0.60 | 2.40 |
| Dark Knight Succession | 4821 Prime: Spirit Legacy | Spirit Legacy | 0.72 | 2.57 | 3.59 |
| Deadeye Ascension | 8941 Absolute: Hell's Spread | Hell's Spread (Melee Bonus) | 0.40 | 0.68 | 1.70 |
| Deadeye Ascension | 8953 Absolute: Bulletstorm | Bulletstorm | 1.78 | 4.37 | 2.45 |
| Deadeye Ascension | 8941 Absolute: Hell's Spread | Hell's Spread (Melee Bonus) | 0.40 | 0.68 | 1.70 |
| Deadeye Ascension | 9054 Perfect Storm | Perfect Storm | 2.53 | 4.60 | 1.82 |
| Dosa Awakening | 8806 Fire: Spread | Fire: Spread | 0.55 | 0.65 | 1.18 |
| Dosa Awakening | 8793 Earth: Till IV | Earth: Till into Nail Down | 1.23 | 1.54 | 1.25 |
| Dosa Awakening | 8805 Wood: Stake | Wood: Stake - 2 Hit | 1.80 | 3.37 | 1.87 |
| Dosa Awakening | 8805 Wood: Stake | Wood: Stake - 1 Hit | 1.15 | 1.00 | 0.87 |
| Dosa Awakening | 8789 Fire: Blaze IV | Fire: Blaze | 0.98 | 0.87 | 0.88 |
| Dosa Awakening | 8808 Earth: Reap | Earth: Reap | 1.78 | 4.10 | 2.30 |
| Dosa Awakening | 8806 Fire: Spread | Fire: Spread | 0.55 | 0.65 | 1.18 |
| Dosa Awakening | 8793 Earth: Till IV | Earth: Till into Nail Down | 1.23 | 1.54 | 1.25 |
| Dosa Awakening | 8805 Wood: Stake | Wood: Stake - Full Cast | 2.55 | 3.37 | 1.32 |
| Dosa Awakening | 8805 Wood: Stake | Wood: Stake - Full Cast | 2.55 | 1.00 | 0.39 |
| Dosa Awakening | 8808 Earth: Reap | Earth: Reap | 1.78 | 4.10 | 2.30 |
| Drakania Awakening | 7024 Tip of the Scale IV | Tip of the Scale after Refraction (Dragon) | 0.57 | 1.02 | 1.80 |
| Drakania Awakening | 7036 Tectonic Slam | Tectonic Slam (Dragon) | 0.58 | 0.68 | 1.17 |
| Drakania Awakening | 7040 Sundering Roar IV | Sundering Roar (Dragon) | 1.33 | 0.96 | 0.72 |
| Drakania Awakening | 7024 Tip of the Scale IV | Tip of the Scale after Refraction (Dragon) | 0.57 | 1.02 | 1.80 |
| Guardian Succession | 5197 Prime: Mountain Slam IV | Mountain Slam fast | 0.80 | 1.32 | 1.65 |
| Guardian Succession | 5124 Gate Crasher | Gate Crasher fast with post cancel | 0.93 | 1.14 | 1.22 |
| Guardian Succession | 5204 Prime: Black Blood Circle IV | Black Blood Circle (Instant LMB) into Eruption | 1.42 | 0.99 | 0.70 |
| Guardian Succession | 5212 Prime: Claw Reveal | Claw Reveal faster | 0.47 | 0.60 | 1.29 |
| Guardian Succession | 5197 Prime: Mountain Slam IV | Mountain Slam fast | 0.80 | 1.79 | 2.24 |
| Guardian Succession | 5190 Prime: Avalanche Strike III | Avalanche Strike | 0.85 | 1.24 | 1.46 |
| Guardian Succession | 5212 Prime: Claw Reveal | Claw Reveal faster | 0.47 | 0.81 | 1.74 |
| Guardian Succession | 5208 Prime: Boulder Crush IV | Boulder Crush 1 hit | 0.62 | 0.93 | 1.51 |
| Guardian Succession | 5210 Prime: Black Blood Slaughter | Black Blood Slaughter fast | 0.43 | 0.64 | 1.48 |
| Guardian Succession | 5124 Gate Crasher | Gate Crasher fast with post cancel | 0.93 | 1.55 | 1.66 |
| Guardian Succession | 5190 Prime: Avalanche Strike III | Avalanche Strike | 0.85 | 1.24 | 1.46 |
| Guardian Succession | 5210 Prime: Black Blood Slaughter | Black Blood Slaughter fast | 0.43 | 0.64 | 1.48 |
| Guardian Succession | 5197 Prime: Mountain Slam IV | Mountain Slam fast | 0.80 | 3.65 | 4.56 |
| Hashashin Awakening | 5640 Dune Slash III | Dune Slash Fastest | 0.70 | 0.79 | 1.13 |
| Hashashin Awakening | 5644 Collapse III | Collapse Best | 0.52 | 0.80 | 1.54 |
| Hashashin Awakening | 5647 Serpent's Coil III | Serpent's Coil Fast | 2.30 | 0.44 | 0.19 |
| Hashashin Awakening | 5637 Flow: Condemnation | Flow: Condemnation Fast | 0.99 | 1.11 | 1.13 |
| Hashashin Awakening | 5710 Prophecy Blade | Prophecy Blade Cancel | 0.36 | 1.70 | 4.75 |
| Hashashin Awakening | 5487 Aal's Command | Aal's Command Short | 0.46 | 1.61 | 3.51 |
| Hashashin Awakening | 6470 Silent Breach | Silent Breach Slower | 0.39 | 0.34 | 0.88 |
| Hashashin Awakening | 5641 Flow: Dune Strike | Flow: Dune Strike Fast | 0.38 | 2.27 | 5.94 |
| Hashashin Awakening | 5649 Crown Kick | Crown Kick | 0.69 | 0.61 | 0.88 |
| Hashashin Awakening | 5640 Dune Slash III | Dune Slash Fastest | 0.70 | 0.79 | 1.13 |
| Hashashin Awakening | 5644 Collapse III | Collapse Best | 0.52 | 0.89 | 1.71 |
| Hashashin Awakening | 5650 Piercing Fang | Piercing Fang | 0.30 | 0.23 | 0.75 |
| Hashashin Awakening | 5647 Serpent's Coil III | Serpent's Coil Fast | 2.30 | 0.44 | 0.19 |
| Hashashin Awakening | 5636 Ensnaring Sands IV | Ensnaring Sands Short Fastest | 1.35 | 1.98 | 1.46 |
| Hashashin Awakening | 5710 Prophecy Blade | Prophecy Blade Cancel | 0.36 | 1.70 | 4.75 |
| Hashashin Awakening | 5487 Aal's Command | Aal's Command Short | 0.46 | 2.69 | 5.86 |
| Hashashin Succession | 5493 Absolute: Hourglass of Death | Hourglass of Death (Attack) | 0.20 | 2.05 | 10.25 |
| Hashashin Succession | 5673 Prime: Purge III | Purge (Fast Cast) | 0.38 | 0.49 | 1.28 |
| Hashashin Succession | 5669 Prime: Dune Slash | Duneslash (Cancelled) | 0.50 | 0.38 | 0.76 |
| Hashashin Succession | 5691 Prime: Descent IV | Descent | 1.37 | 1.65 | 1.21 |
| Hashashin Succession | 5665 Prime: Piercing Tornado | Piercing Tornado | 0.78 | 3.29 | 4.20 |
| Hashashin Succession | 5673 Prime: Purge III | Purge (Fast Cast) | 0.38 | 0.84 | 2.19 |
| Hashashin Succession | 5669 Prime: Dune Slash | Duneslash (Cancelled) | 0.50 | 0.38 | 0.76 |
| Hashashin Succession | 5666 Prime: Aal's Dominion | Aal's Dominion | 0.37 | 0.60 | 1.64 |
| Hashashin Succession | 5691 Prime: Descent IV | Descent | 1.37 | 1.65 | 1.21 |
| Hashashin Succession | 5710 Prophecy Blade | Prophecy Blade (1st Hit) | 0.42 | 1.70 | 4.08 |
| Hashashin Succession | 5487 Aal's Command | Aal's Command (Last Hit) | 0.43 | 2.69 | 6.21 |
| Kunoichi Awakening | 2157 Half Moon Slash IV | Half Moon Slash into Halo but more realistic | 0.08 | 0.47 | 5.64 |
| Kunoichi Awakening | 2128 Halo | Halo | 0.35 | 0.21 | 0.60 |
| Kunoichi Awakening | 6453 Moon Storm | Moon Storm | 0.40 | 0.50 | 1.25 |
| Kunoichi Awakening | 2127 Wheel of Wrath III | Wheel of Wrath | 0.60 | 0.25 | 0.42 |
| Kunoichi Awakening | 2124 Sah Spree of Sonan IV | Sah Spree of Sonan | 1.00 | 0.72 | 0.72 |
| Kunoichi Awakening | 4031 Ninjutsu: Ankle Splitter | Ankle Splitter | 0.43 | 0.49 | 1.13 |
| Kunoichi Awakening | 2151 Chain Crash: Sah Chakram | Chain Crash | 1.07 | 1.87 | 1.75 |
| Kunoichi Awakening | 2157 Half Moon Slash IV | Half Moon Slash into Halo but more realistic | 0.08 | 0.47 | 5.64 |
| Kunoichi Awakening | 2128 Halo | Halo | 0.35 | 0.21 | 0.60 |
| Kunoichi Awakening | 6453 Moon Storm | Moon Storm | 0.40 | 0.50 | 1.25 |
| Kunoichi Awakening | 2127 Wheel of Wrath III | Wheel of Wrath | 0.60 | 0.25 | 0.42 |
| Kunoichi Awakening | 2148 Lethal Spin Spree IV | Lethal Spin Spree | 1.23 | 3.61 | 2.93 |
| Lahn Succession | 4914 Prime: Salp'uri Purge | Prime Salp'uri (canceled into f) | 0.28 | 0.35 | 1.24 |
| Lahn Succession | 4913 Prime: Pendulum Kick IV | Prime: Pendulum Kick (cancel 1hit into sf) | 0.35 | 0.30 | 0.86 |
| Lahn Succession | 4905 Prime: Cymbidium IV | Prime Cymbidium (canceled from f) | 1.98 | 0.83 | 0.42 |
| Lahn Succession | 4909 Prime: Blooming Nether Flower IV | Prime: Blooming Nether Flower (w. Airborne spin) | 1.87 | 0.78 | 0.42 |
| Lahn Succession | 4917 Prime: Blade Dance | Prime Blade Dance | 2.25 | 0.49 | 0.22 |
| Lahn Succession | 4898 Prime: Crescent Barrage III | Prime: Crescent Barrage | 1.87 | 0.76 | 0.41 |
| Lahn Succession | 7154 Fatal Attraction | Fatal Attraction (canceled from s+lmb) | 0.75 | 1.74 | 2.32 |
| Maegu Awakening | 7365 Foxflare Ambush | Foxflare Ambush [Spiritforged] (cancelled) | 0.62 | 0.76 | 1.23 |
| Maegu Awakening | 7363 Foxflare Stroke | Foxflare Stroke (1) [Spiritforged] | 0.30 | 0.37 | 1.23 |
| Maegu Awakening | 7352 Foxflare Cleave | Foxflare Cleave [Spiritforged] | 0.40 | 0.46 | 1.15 |
| Maegu Awakening | 7365 Foxflare Ambush | Foxflare Ambush [Spiritforged] (cancelled) | 0.62 | 1.95 | 3.16 |
| Maegu Awakening | 7353 Foxflare Fleche | Foxflare Fleche [Spiritforged] | 0.27 | 0.35 | 1.31 |
| Maegu Awakening | 7363 Foxflare Stroke | Foxflare Stroke [Spiritforged] | 0.55 | 0.37 | 0.67 |
| Maegu Awakening | 7347 Twirling Rhapsody III | Twirling Rhapsody [Spiritforged] | 0.47 | 0.61 | 1.31 |
| Maegu Awakening | 7352 Foxflare Cleave | Foxflare Cleave [Spiritforged] | 0.40 | 0.62 | 1.55 |
| Maegu Awakening | 7365 Foxflare Ambush | Foxflare Ambush [Spiritforged] (cancelled) | 0.62 | 0.71 | 1.15 |
| Maegu Awakening | 7353 Foxflare Fleche | Foxflare Fleche [Spiritforged] | 0.27 | 0.23 | 0.86 |
| Maegu Awakening | 7344 Emberclaw Crush III | Emberclaw Crush | 0.92 | 3.08 | 3.36 |
| Maegu Awakening | 7365 Foxflare Ambush | Foxflare Ambush [Spiritforged] (cancelled) | 0.62 | 0.76 | 1.23 |
| Maegu Awakening | 7363 Foxflare Stroke | Foxflare Stroke (1) [Spiritforged] | 0.30 | 0.37 | 1.23 |
| Maegu Awakening | 7352 Foxflare Cleave | Foxflare Cleave [Spiritforged] | 0.40 | 0.46 | 1.15 |
| Maegu Awakening | 7352 Foxflare Cleave | Foxflare Cleave [Spiritforged] | 0.40 | 1.80 | 4.50 |
| Maegu Succession | 7297 Prime: Flower Shroud IV | Flower Shroud (1) Forward | 0.45 | 1.07 | 2.38 |
| Maegu Succession | 7284 Prime: Foxspirit: Tag | Foxspirit Tag (Cancelled) | 0.50 | 0.73 | 1.46 |
| Maegu Succession | 7306 Prime: Spirit Swirl III | Spirit Swirl | 2.15 | 1.08 | 0.50 |
| Maegu Succession | 7293 Prime: Foxflare IV | Foxflare | 0.92 | 1.17 | 1.28 |
| Maegu Succession | 7297 Prime: Flower Shroud IV | Flower Shroud (1) Forward | 0.45 | 1.07 | 2.38 |
| Maegu Succession | 7284 Prime: Foxspirit: Tag | Foxspirit Tag (Cancelled) | 0.50 | 0.73 | 1.46 |
| Maegu Succession | 7289 Prime: Bristling Sparks IV | Bristling Sparks | 2.33 | 5.91 | 2.53 |
| Maegu Succession | 7297 Prime: Flower Shroud IV | Flower Shroud (1) Forward | 0.45 | 1.07 | 2.38 |
| Maegu Succession | 7284 Prime: Foxspirit: Tag | Foxspirit Tag (Cancelled) | 0.50 | 0.78 | 1.56 |
| Maegu Succession | 7306 Prime: Spirit Swirl III | Spirit Swirl | 2.15 | 1.08 | 0.50 |
| Maegu Succession | 7293 Prime: Foxflare IV | Foxflare | 0.92 | 2.35 | 2.56 |
| Maehwa Awakening | 2060 Petal Drill III | Petal Drill (from range) after forward chase | 0.53 | 1.37 | 2.57 |
| Maehwa Awakening | 2047 Moonrise IV | Moonrise | 0.53 | 0.61 | 1.14 |
| Maehwa Awakening | 2057 Flow: Tip of an Iceberg | Flow: Tip of the Iceberg (full) | 1.07 | 0.80 | 0.75 |
| Maehwa Awakening | 2063 Petal Bloom III | Petal Bloom (charged) | 1.18 | 2.13 | 1.80 |
| Maehwa Awakening | 2043 Tenacious Edge IV | Tenacious Edge (low stab) | 0.80 | 0.52 | 0.65 |
| Maehwa Awakening | 1545 Razorblade Corolla | Razorblade Corolla | 1.08 | 0.96 | 0.89 |
| Maehwa Awakening | 2031 Chain: Moonrise | Chain: Moonrise (full) | 1.30 | 3.46 | 2.66 |
| Maehwa Awakening | 2060 Petal Drill III | Petal Drill (from range) after forward chase | 0.53 | 1.37 | 2.57 |
| Maehwa Awakening | 2047 Moonrise IV | Moonrise | 0.53 | 0.61 | 1.14 |
| Maehwa Awakening | 2057 Flow: Tip of an Iceberg | Flow: Tip of the Iceberg (full) | 1.07 | 0.80 | 0.75 |
| Maehwa Awakening | 2063 Petal Bloom III | Petal Bloom (charged) | 1.18 | 2.13 | 1.80 |
| Maehwa Awakening | 1545 Razorblade Corolla | Razorblade Corolla | 1.08 | 2.56 | 2.36 |
| Maehwa Succession | 4677 Prime: Carver IV | Red: Carver + Extra (fast) | 0.75 | 0.21 | 0.28 |
| Maehwa Succession | 4680 Prime: Blind Thrust IV | Blind Thrust + Backstab | 0.33 | 1.78 | 5.34 |
| Maehwa Succession | 4181 Prime: Blind Slash | Blind Slash | 0.22 | 0.32 | 1.48 |
| Maehwa Succession | 4684 Prime: Red Moon III | Red: Red Moon | 0.72 | 1.47 | 2.05 |
| Maehwa Succession | 2746 Chaos: Crimson Gust | Chaos: Crimson Gust | 0.57 | 0.63 | 1.11 |
| Maehwa Succession | 4674 Prime: Blooming III | Red: Blooming | 0.67 | 1.26 | 1.89 |
| Maehwa Succession | 4177 Prime: Dragon Bite | Dragon Bite | 0.13 | 0.17 | 1.28 |
| Maehwa Succession | 4687 Prime: Decapitation IV | Red: Decapitation (2) | 0.37 | 0.76 | 2.07 |
| Maehwa Succession | 1545 Razorblade Corolla | Razorblade Corolla (skip 1) | 0.85 | 0.75 | 0.88 |
| Maehwa Succession | 4185 Prime: Whirlwind Cut | Whirlwind Cut (1+2+3+Ultimate) | 1.12 | 0.38 | 0.34 |
| Maehwa Succession | 4682 Prime: Divider III | Red: Divider (7) | 1.50 | 2.42 | 1.61 |
| Maehwa Succession | 4684 Prime: Red Moon III | Red: Red Moon | 0.72 | 1.52 | 2.12 |
| Maehwa Succession | 2746 Chaos: Crimson Gust | Chaos: Crimson Gust | 0.57 | 0.65 | 1.15 |
| Maehwa Succession | 4674 Prime: Blooming III | Red: Blooming (no postcancel) | 0.77 | 0.53 | 0.69 |
| Maehwa Succession | 4687 Prime: Decapitation IV | Red: Decapitation (2) | 0.37 | 0.42 | 1.15 |
| Maehwa Succession | 4689 Prime: Petal Swirl | Petal Swirl | 0.47 | 4.56 | 9.77 |
| Musa Awakening | 2014 Searing Slam III | Searing Slam | 0.47 | 0.62 | 1.33 |
| Musa Awakening | 2025 Flow: Backflow | Flow: Backflow | 0.43 | 0.52 | 1.20 |
| Musa Awakening | 2020 Pyrostorm III | Pyrostorm | 0.68 | 0.77 | 1.13 |
| Musa Awakening | 2011 Crust Crusher IV | Crust Crusher | 0.83 | 3.00 | 3.60 |
| Musa Awakening | 424 Mountain Divide | Mountain Divide | 0.38 | 0.51 | 1.33 |
| Musa Awakening | 2014 Searing Slam III | Searing Slam | 0.47 | 0.62 | 1.33 |
| Musa Awakening | 2025 Flow: Backflow | Flow: Backflow | 0.43 | 0.84 | 1.94 |
| Musa Awakening | 2011 Crust Crusher IV | Crust Crusher | 0.83 | 3.00 | 3.60 |
| Musa Awakening | 424 Mountain Divide | Mountain Divide | 0.38 | 2.03 | 5.30 |
| Mystic Awakening | 2802 Rising Dragon IV | Rising Dragon Cancel | 0.67 | 0.75 | 1.12 |
| Mystic Awakening | 6455 Gushing Waters | Gushing Waters Cancel | 0.62 | 0.70 | 1.14 |
| Mystic Awakening | 2786 Wave Orb III | Wave Orb -> Earthsplitter Cancel | 0.42 | 0.53 | 1.27 |
| Mystic Awakening | 6794 Earth Splitter | Earthsplitter Cancel | 0.62 | 1.16 | 1.88 |
| Mystic Awakening | 3063 Absolute: Death Clout | Absolute: Death Clout | 0.37 | 0.60 | 1.64 |
| Mystic Awakening | 2787 Hurricane Kick | Hurricane Kick Cancel | 0.83 | 0.99 | 1.19 |
| Mystic Awakening | 2790 Sea Burial III | Sea Burial | 0.95 | 1.26 | 1.33 |
| Mystic Awakening | 6765 Raging Wind | Raging Wind | 0.38 | 3.96 | 10.33 |
| Mystic Awakening | 3063 Absolute: Death Clout | Death Clout -> Splinter Thud | 0.72 | 0.60 | 0.84 |
| Mystic Awakening | 2795 Spiral Torpedo III | Spiral Torpedo -> Gushing Cancel | 0.52 | 0.76 | 1.47 |
| Mystic Awakening | 2802 Rising Dragon IV | Rising Dragon | 0.73 | 3.48 | 4.75 |
| Mystic Succession | 3064 Absolute: Elbow Edge | Elbow Edge | 0.63 | 0.46 | 0.73 |
| Mystic Succession | 5408 Prime: Wave Orb | Wave Orb Cancel | 0.48 | 1.64 | 3.39 |
| Mystic Succession | 2787 Hurricane Kick | Hurricane Kick | 0.75 | 0.97 | 1.29 |
| Mystic Succession | 5384 Prime: Tornado Kick III | Tornado Kick | 0.52 | 0.63 | 1.22 |
| Mystic Succession | 5404 Prime: Roaring Tiger | Roaring Tiger Cancel | 0.35 | 0.39 | 1.11 |
| Mystic Succession | 5398 Prime: Fist Fury IV | Fist Fury Last 2 hits | 0.75 | 0.37 | 0.49 |
| Mystic Succession | 5402 Prime: Thunder Pound IV | Thunderpound Short | 0.70 | 1.35 | 1.93 |
| Mystic Succession | 3063 Absolute: Death Clout | Death Clout Flow Full | 1.10 | 0.60 | 0.55 |
| Mystic Succession | 5406 Prime: Rage Hammer | Rage Hammer Cancel | 0.65 | 2.85 | 4.38 |
| Mystic Succession | 3064 Absolute: Elbow Edge | Elbow Edge | 0.63 | 0.47 | 0.74 |
| Mystic Succession | 5408 Prime: Wave Orb | Wave Orb Cancel | 0.48 | 1.66 | 3.43 |
| Mystic Succession | 2787 Hurricane Kick | Hurricane Kick | 0.75 | 0.99 | 1.32 |
| Mystic Succession | 3063 Absolute: Death Clout | Death Clout Flow Full | 1.10 | 0.60 | 0.55 |
| Mystic Succession | 5404 Prime: Roaring Tiger | Roaring Tiger Postcancel only | 0.52 | 0.66 | 1.28 |
| Mystic Succession | 5398 Prime: Fist Fury IV | Fist Fury Last 2 hits | 0.75 | 0.38 | 0.51 |
| Mystic Succession | 5402 Prime: Thunder Pound IV | Thunderpound Short | 0.70 | 1.37 | 1.96 |
| Mystic Succession | 3063 Absolute: Death Clout | Death Clout Flow Full | 1.10 | 0.60 | 0.55 |
| Mystic Succession | 5406 Prime: Rage Hammer | Rage Hammer Cancel | 0.65 | 0.96 | 1.48 |
| Mystic Succession | 5403 Prime: Somersault | Somersault | 0.60 | 0.43 | 0.72 |
| Mystic Succession | 5384 Prime: Tornado Kick III | Tornado Kick | 0.52 | 0.70 | 1.35 |
| Mystic Succession | 5394 Prime: Hidden Claw IV | Hidden Claw Short | 0.75 | 0.86 | 1.15 |
| Mystic Succession | 5404 Prime: Roaring Tiger | Roaring Tiger Cancel | 0.35 | 4.02 | 11.49 |
| Ninja Awakening | 2119 Serpent Ascension III | Serpent Ascension | 0.47 | 0.62 | 1.33 |
| Ninja Awakening | 6795 Shadow Slash | Shadow Slash (precancel) | 0.30 | 0.48 | 1.60 |
| Ninja Awakening | 2107 Corrupt Sword Dance IV | Corrupt Sword Dance (seamless cancel) | 1.03 | 0.52 | 0.50 |
| Ninja Awakening | 2115 Vacuum Slash | Vacuum Slash (Slash) | 0.35 | 0.96 | 2.74 |
| Ninja Awakening | 6467 Flashing Light | Flashing Light | 0.57 | 0.72 | 1.27 |
| Ninja Awakening | 2094 Drastic Measure III | Drastic Measure (not charged) | 0.53 | 0.46 | 0.86 |
| Ninja Awakening | 2113 Bloodthirst: Katana Shower IV | Bloodthirst: Katana Shower | 1.08 | 1.37 | 1.26 |
| Ninja Awakening | 2091 Sudden Decapitation IV | Sudden Decapitation (Waki Stance) | 1.32 | 3.77 | 2.86 |
| Ninja Awakening | 2103 Flow: Execution | Flow: Execution | 0.38 | 0.27 | 0.70 |
| Ninja Awakening | 2101 Seamless | Seamless (1st hit) | 0.27 | 2.23 | 8.36 |
| Nova Awakening | 5914 Accel: Star's Call | Accel: Star's Call | 0.77 | 0.86 | 1.12 |
| Nova Awakening | 7401 Accel: Frozen Ring | Accel: Frozen Ring | 1.15 | 1.27 | 1.10 |
| Nova Awakening | 5912 Accel: Swooping Ring | Accel: Swooping Ring | 0.33 | 0.37 | 1.11 |
| Nova Awakening | 5907 Starfall III | Starfall (Fast) | 0.38 | 0.32 | 0.83 |
| Nova Awakening | 5911 Accel: Royal Fencing: Remise | Accel: Remise | 1.12 | 0.66 | 0.59 |
| Nova Awakening | 5921 Royal Fencing: Riposte | Riposte (Cancel) | 0.32 | 1.10 | 3.47 |
| Nova Awakening | 5914 Accel: Star's Call | Accel: Star's Call | 0.77 | 0.86 | 1.12 |
| Nova Awakening | 7401 Accel: Frozen Ring | Accel: Frozen Ring | 1.15 | 1.27 | 1.10 |
| Nova Awakening | 5912 Accel: Swooping Ring | Accel: Swooping Ring | 0.33 | 0.37 | 1.11 |
| Nova Awakening | 5913 Royal Fencing: Lunge | Lunge | 0.25 | 1.64 | 6.56 |
| Nova Awakening | 5907 Starfall III | Starfall (Fast) | 0.38 | 0.32 | 0.83 |
| Nova Awakening | 5911 Accel: Royal Fencing: Remise | Accel: Remise | 1.12 | 0.66 | 0.59 |
| Nova Awakening | 5921 Royal Fencing: Riposte | Riposte (Cancel) | 0.32 | 0.39 | 1.23 |
| Nova Awakening | 5910 Accel: Royal Fencing: Fleche | Accel: Fleche | 1.53 | 3.21 | 2.09 |
| Nova Succession | 5954 Prime: Icy Thorns IV | Icy Thorns after Rime Ice | 0.50 | 2.00 | 4.00 |
| Nova Succession | 5758 Absolute: Face the Darkness | Face the Darkness | 0.42 | 0.64 | 1.54 |
| Nova Succession | 5967 Prime: Entangling Icy Thorns III | Entangling Icy Thorns (24) | 0.40 | 0.48 | 1.20 |
| Nova Succession | 5964 Prime: Fianchetto III | Fianchetto after Frozen Darkness | 0.58 | 0.65 | 1.11 |
| Nova Succession | 5999 Prime: Storming Star | Storming Star End Cancel | 1.62 | 1.44 | 0.89 |
| Nova Succession | 5961 Prime: Quoratum's Ascension III | Quoratum's Ascension 1st hit | 0.75 | 0.56 | 0.75 |
| Nova Succession | 5859 Queen's Gambit | Queens Gambit | 2.17 | 2.93 | 1.35 |
| Ranger Awakening | 1885 Breezy Blade III | Breezy Blade (postcancelled) | 0.43 | 0.51 | 1.18 |
| Ranger Awakening | 1896 Flow: Disillusion | Disillusion | 0.42 | 0.47 | 1.13 |
| Ranger Awakening | 1895 Binding Arrow | Binding Arrow into Quickslot | 0.53 | 1.87 | 3.51 |
| Ranger Awakening | 1885 Breezy Blade III | Breezy Blade (postcancelled) | 0.43 | 0.51 | 1.18 |
| Ranger Awakening | 1895 Binding Arrow | Binding Arrow into Quickslot | 0.53 | 0.60 | 1.12 |
| Ranger Awakening | 1896 Flow: Disillusion | Disillusion | 0.42 | 0.47 | 1.13 |
| Ranger Awakening | 1878 Cold Blade IV | Cold Blade (postcancelled) | 0.67 | 0.25 | 0.38 |
| Ranger Awakening | 1885 Breezy Blade III | Breezy Blade (postcancelled) | 0.43 | 0.48 | 1.11 |
| Ranger Awakening | 1888 Waltz of Wind III | Waltz of Wind (postcancelled) from Vine Knot | 0.35 | 1.85 | 5.29 |
| Ranger Succession | 4236 Prime: Regeneration | Regeneration | 0.62 | 0.96 | 1.56 |
| Ranger Succession | 2857 Absolute: Will of the Wind | Will of the Wind (side, into shotgun) | 0.25 | 0.80 | 3.20 |
| Ranger Succession | 1895 Binding Arrow | Binding Arrow into Penetrating Wind | 0.42 | 0.47 | 1.13 |
| Ranger Succession | 4199 Prime: Penetrating Wind IV | Penetrating Wind (with spirit arrows) -> Bypassing Wind | 0.48 | 0.31 | 0.64 |
| Ranger Succession | 4196 Prime: Tearing Arrow IV | Tearing Arrow (with spirit arrows) | 1.12 | 1.32 | 1.18 |
| Ranger Succession | 4193 Prime: Razor Wind IV | Razor Wind (with spirit arrows) | 1.98 | 0.63 | 0.32 |
| Ranger Succession | 4188 Prime: Ultimate: Blasting Gust | Ultimate Blasting Gust (full, with spirit arrows) | 1.63 | 0.75 | 0.46 |
| Ranger Succession | 4236 Prime: Regeneration | Regeneration | 0.62 | 0.96 | 1.56 |
| Ranger Succession | 2857 Absolute: Will of the Wind | Will of the Wind (side, into shotgun) | 0.25 | 0.80 | 3.20 |
| Ranger Succession | 1895 Binding Arrow | Binding Arrow into Penetrating Wind | 0.42 | 0.47 | 1.13 |
| Ranger Succession | 4199 Prime: Penetrating Wind IV | Penetrating Wind (no spirit arrows) -> Bypassing Wind | 0.48 | 0.31 | 0.64 |
| Ranger Succession | 4196 Prime: Tearing Arrow IV | Tearing Arrow (no spirit arrows) | 1.12 | 1.32 | 1.18 |
| Ranger Succession | 4193 Prime: Razor Wind IV | Razor Wind (no spirit arrows) | 1.98 | 0.63 | 0.32 |
| Ranger Succession | 4188 Prime: Ultimate: Blasting Gust | Ultimate Blasting Gust (full, no spirit arrows) | 1.63 | 0.75 | 0.46 |
| Scholar Ascension | 8040 Absolute: Gravity Field | Gravity Field | 1.03 | 0.56 | 0.54 |
| Scholar Ascension | 8023 Absolute: Hammer Punch | Hammer Punch | 0.35 | 0.39 | 1.11 |
| Scholar Ascension | 8154 Hammer Smash IV | Hammer Smash | 1.72 | 1.53 | 0.89 |
| Scholar Ascension | 8162 Hammer Spin IV | Hammer Spin | 1.48 | 3.41 | 2.30 |
| Scholar Ascension | 8027 Absolute: One Small Step | One Small Step | 0.73 | 1.12 | 1.53 |
| Scholar Ascension | 8154 Hammer Smash IV | Hammer Smash | 1.72 | 1.50 | 0.87 |
| Scholar Ascension | 8162 Hammer Spin IV | Hammer Spin | 1.48 | 1.74 | 1.17 |
| Shai Talent | 3869 Hop-Three III | Hop-Three | 0.77 | 0.96 | 1.25 |
| Shai Talent | 3874 Kwik-Two V | Kwik-Two | 0.78 | 1.09 | 1.39 |
| Shai Talent | 3869 Hop-Three III | Hop-Three | 0.77 | 0.96 | 1.25 |
| Shai Talent | 3874 Kwik-Two V | Kwik-Two | 0.78 | 1.09 | 1.39 |
| Shai Talent | 4616 Twirl-Boom! | Twirl-Boom! | 0.43 | 0.56 | 1.29 |
| Shai Talent | 3884 Eat This! VI | Eat This! | 0.43 | 2.97 | 6.85 |
| Sorceress Succession | 4593 Prime: Bloody Calamity | Bloody Calamity faster | 0.50 | 0.18 | 0.36 |
| Sorceress Succession | 4592 Prime: Midnight Stinger | Midnight Stinger postcancelled | 0.18 | 0.44 | 2.40 |
| Sorceress Succession | 4596 Prime: Turn-back Slash | Turn Back Slash Last Hit faster | 0.20 | 0.16 | 0.80 |
| Sorceress Succession | 4582 Prime: Black Wave III | Black Wave fast | 1.63 | 0.28 | 0.17 |
| Sorceress Succession | 2735 Shadow Ignition | Shadow Ignition 1 Hit base | 0.15 | 0.44 | 2.93 |
| Sorceress Succession | 4592 Prime: Midnight Stinger | Midnight Stinger postcancelled | 0.18 | 0.44 | 2.40 |
| Sorceress Succession | 4035 Shadow Hellfire | Shadow Hellfire | 0.57 | 0.96 | 1.69 |
| Sorceress Succession | 4597 Prime: Violation | Violation pre/post cancelled (fast) | 0.60 | 1.06 | 1.77 |
| Sorceress Succession | 4593 Prime: Bloody Calamity | Bloody Calamity faster | 0.50 | 0.26 | 0.52 |
| Sorceress Succession | 4592 Prime: Midnight Stinger | Midnight Stinger postcancelled | 0.18 | 0.51 | 2.78 |
| Sorceress Succession | 4568 Prime: Shadow Eruption IV | Shadow Eruption precancelled | 0.35 | 0.22 | 0.63 |
| Sorceress Succession | 2735 Shadow Ignition | Shadow Ignition 1 Hit base | 0.15 | 0.63 | 4.20 |
| Sorceress Succession | 4579 Prime: Abyssal Flame III | Abyssal Flame fast | 0.32 | 0.57 | 1.80 |
| Sorceress Succession | 200 Prime: Darkness Released | Darkness Released faster | 0.22 | 0.28 | 1.29 |
| Sorceress Succession | 4585 Prime: Crow Flare III | Crow Flare fast | 0.42 | 0.34 | 0.82 |
| Sorceress Succession | 2813 Engulfing Shadow | Engulfing Shadow faster | 0.28 | 0.46 | 1.62 |
| Sorceress Succession | 4592 Prime: Midnight Stinger | Midnight Stinger postcancelled | 0.18 | 0.48 | 2.62 |
| Sorceress Succession | 4585 Prime: Crow Flare III | Crow Flare faster | 0.18 | 1.55 | 8.45 |
| Sorceress Succession | 4592 Prime: Midnight Stinger | Midnight Stinger postcancelled | 0.18 | 0.48 | 2.62 |
| Sorceress Succession | 4035 Shadow Hellfire | Shadow Hellfire | 0.57 | 0.69 | 1.22 |
| Sorceress Succession | 4582 Prime: Black Wave III | Black Wave faster | 1.53 | 0.34 | 0.22 |
| Sorceress Succession | 4585 Prime: Crow Flare III | Crow Flare faster | 0.18 | 1.55 | 8.45 |
| Sorceress Succession | 4592 Prime: Midnight Stinger | Midnight Stinger postcancelled | 0.18 | 0.94 | 5.13 |
| Striker Succession | 5362 Prime: Skull Crusher | Skull Crusher | 0.83 | 0.96 | 1.15 |
| Striker Succession | 5348 Prime: Crimson Fang IV | Crimson Fang fast | 0.37 | 0.54 | 1.47 |
| Striker Succession | 5357 Prime: Roaring Tiger | Roaring Tiger fast | 0.53 | 0.84 | 1.57 |
| Striker Succession | 5358 Prime: Wolf's Fang | Wolf Fang fast | 0.37 | 1.45 | 3.95 |
| Striker Succession | 4042 Wolf's Explosive Fangs | Wolf Explosive Fangs faster | 0.32 | 1.11 | 3.51 |
| Striker Succession | 5372 Heart and Soul | Heart N Soul Precanceled | 0.73 | 0.65 | 0.89 |
| Striker Succession | 5359 Prime: Rage Hammer | Rage Hammer | 0.93 | 1.04 | 1.11 |
| Striker Succession | 5356 Prime: Adamantine IV | Adamantine | 0.30 | 0.60 | 2.00 |
| Striker Succession | 5341 Prime: Somersault III | Somersault+Rising | 0.80 | 0.65 | 0.81 |
| Striker Succession | 5357 Prime: Roaring Tiger | Roaring Tiger fast | 0.53 | 3.96 | 7.42 |
| Striker Succession | 5356 Prime: Adamantine IV | Adamantine | 0.30 | 0.36 | 1.20 |
| Striker Succession | 5348 Prime: Crimson Fang IV | Crimson Fang fast | 0.37 | 0.54 | 1.47 |
| Striker Succession | 5357 Prime: Roaring Tiger | Roaring Tiger fast | 0.53 | 0.84 | 1.57 |
| Striker Succession | 5358 Prime: Wolf's Fang | Wolf Fang fast | 0.37 | 1.45 | 3.95 |
| Striker Succession | 4042 Wolf's Explosive Fangs | Wolf Explosive Fangs fast | 0.38 | 1.11 | 2.90 |
| Striker Succession | 5372 Heart and Soul | Heart N Soul Precanceled | 0.73 | 0.65 | 0.89 |
| Striker Succession | 5348 Prime: Crimson Fang IV | Crimson Fang fast | 0.37 | 0.54 | 1.47 |
| Striker Succession | 5357 Prime: Roaring Tiger | Roaring Tiger fast | 0.53 | 3.96 | 7.42 |
| Warrior Succession | 4084 Prime: Spinning Slash IV | P: Spinning Slash+Jump Slash | 1.27 | 0.85 | 0.67 |
| Warrior Succession | 4088 Prime: Ground Slash IV | P: Ground Slash | 0.77 | 0.98 | 1.28 |
| Warrior Succession | 4069 Prime: Counter | P: Counter | 0.35 | 0.77 | 2.20 |
| Warrior Succession | 4126 Prime: Forward Slash III | P: Forward Slash | 1.07 | 0.43 | 0.40 |
| Warrior Succession | 4084 Prime: Spinning Slash IV | P: Spinning Slash+Jump Slash | 1.27 | 0.85 | 0.67 |
| Warrior Succession | 4088 Prime: Ground Slash IV | P: Ground Slash | 0.77 | 0.98 | 1.28 |
| Warrior Succession | 4128 Prime: Heavy Strike III | P: Heavy Strike | 1.35 | 0.69 | 0.51 |
| Warrior Succession | 4091 Prime: Ground Smash IV | P: Ground Smash | 0.68 | 2.36 | 3.45 |
| Warrior Succession | 4084 Prime: Spinning Slash IV | P: Spinning Slash+Jump Slash | 1.27 | 0.73 | 0.58 |
| Warrior Succession | 388 Severing Thrust | Severing Thrust | 0.82 | 0.71 | 0.87 |
| Warrior Succession | 4069 Prime: Counter | P: Counter | 0.35 | 0.71 | 2.03 |
| Warrior Succession | 4093 Prime: Scars of Dusk III | P: Scars of Dusk | 1.08 | 1.78 | 1.64 |
| Witch Awakening | 6462 Lightning Blast | Lightning Blast | 0.65 | 0.75 | 1.15 |
| Witch Awakening | 2196 Voltaic Pulse IV | Voltaic Pulse (before S+F/Sh+Q/W+RMB) | 0.92 | 1.05 | 1.15 |
| Witch Awakening | 2189 Fissure Wave IV | Fissure Wave (Full) | 1.20 | 1.06 | 0.88 |
| Witch Awakening | 2182 Equilibrium Break IV | Equilibrium Break | 1.57 | 3.46 | 2.21 |
| Witch Awakening | 6462 Lightning Blast | Lightning Blast | 0.65 | 0.75 | 1.15 |
| Witch Awakening | 2196 Voltaic Pulse IV | Voltaic Pulse (before S+F/Sh+Q/W+RMB) | 0.92 | 1.05 | 1.15 |
| Witch Awakening | 2189 Fissure Wave IV | Fissure Wave (Full) | 1.20 | 1.06 | 0.88 |
| Witch Awakening | 2182 Equilibrium Break IV | Equilibrium Break (before movement skills) | 1.22 | 1.82 | 1.50 |
| Witch Awakening | 2196 Voltaic Pulse IV | Voltaic Pulse | 0.98 | 2.90 | 2.95 |
| Witch Succession | 5314 Prime: Earth Arrow III | Earth Arrow | 0.49 | 1.43 | 2.91 |
| Witch Succession | 5306 Prime: Frigid Fog: Control III | Frigid Fog: Control (before MMA) | 0.31 | 0.36 | 1.17 |
| Witch Succession | 4978 Prime: Multiple Magic Arrows | MMA (Elemental) | 0.38 | 0.42 | 1.12 |
| Witch Succession | 4999 Prime: Voltaic Discharge: Diffuse | Voltaic Discharge: Diffuse | 1.17 | 1.33 | 1.14 |
| Witch Succession | 5461 Prime: Residual Lightning: High Voltage III | Residual Lightning: High Voltage | 0.50 | 0.61 | 1.22 |
| Witch Succession | 4995 Prime: Fireball Explosion: Spread III | Fireball Explosion: Spread | 0.57 | 0.64 | 1.13 |
| Witch Succession | 4978 Prime: Multiple Magic Arrows | MMA (Elemental) | 0.38 | 0.42 | 1.12 |
| Witch Succession | 4962 Prime: Equilibrium Break | Equilibrium Break | 0.88 | 0.99 | 1.13 |
| Witch Succession | 4991 Prime: Fireball III | Fireball | 0.45 | 0.50 | 1.11 |
| Witch Succession | 4989 Prime: Meteor Shower: Focus | Meteor Shower: Focus (before MMA) | 0.97 | 4.91 | 5.08 |
| Witch Succession | 5316 Prime: Earthquake: Destruction | Earthquake: Destruction | 1.05 | 1.83 | 1.74 |
| Witch Succession | 4978 Prime: Multiple Magic Arrows | MMA (Elemental) | 0.38 | 2.45 | 6.53 |
| Witch Succession | 4978 Prime: Multiple Magic Arrows | MMA (Elemental) | 0.38 | 0.62 | 1.65 |
| Witch Succession | 4991 Prime: Fireball III | Fireball | 0.45 | 0.50 | 1.11 |
| Witch Succession | 4962 Prime: Equilibrium Break | Equilibrium Break | 0.88 | 0.99 | 1.13 |
| Witch Succession | 5461 Prime: Residual Lightning: High Voltage III | Residual Lightning: High Voltage | 0.50 | 0.61 | 1.22 |
| Witch Succession | 4997 Prime: Lightning Storm: Strike | Lightning Storm: Strike | 0.67 | 0.76 | 1.14 |
| Witch Succession | 5306 Prime: Frigid Fog: Control III | Frigid Fog: Control (before MMA) | 0.31 | 0.36 | 1.17 |
| Witch Succession | 4978 Prime: Multiple Magic Arrows | MMA (Elemental) | 0.38 | 0.42 | 1.12 |
| Witch Succession | 4991 Prime: Fireball III | Fireball | 0.45 | 0.50 | 1.11 |
| Witch Succession | 4995 Prime: Fireball Explosion: Spread III | Fireball Explosion: Spread | 0.57 | 0.64 | 1.13 |
| Witch Succession | 4999 Prime: Voltaic Discharge: Diffuse | Voltaic Discharge: Diffuse | 1.17 | 2.50 | 2.14 |
| Wizard Awakening | 2231 Chilling Wave III | Chilling Wave | 1.40 | 1.68 | 1.20 |
| Wizard Awakening | 2212 Lava Field | Lava Field | 0.48 | 0.27 | 0.56 |
| Wizard Awakening | 4047 Lightning Spear | Lightning Spear | 0.63 | 0.70 | 1.11 |
| Wizard Awakening | 2242 Hellfire IV | Hellfire (fast) into bolide/magma | 0.80 | 0.04 | 0.05 |
| Wizard Awakening | 2245 Bolide of Destruction III | Bolide of Destruction (fast) into magma | 0.60 | 1.20 | 2.00 |
| Wizard Awakening | 6464 Magma Bomb | Magma Bomb (fast) | 0.42 | 0.49 | 1.18 |
| Wizard Awakening | 6770 Barrage of Water | Barrage of Water | 0.88 | 1.03 | 1.17 |
| Wizard Awakening | 2235 Cataclysm IV | Cataclysm | 0.93 | 1.04 | 1.11 |
| Wizard Awakening | 2228 Aqua Jail Explosion IV | Aqua Jail | 1.63 | 2.19 | 1.34 |
| Wizard Awakening | 2231 Chilling Wave III | Chilling Wave | 1.40 | 1.68 | 1.20 |
| Wizard Awakening | 2242 Hellfire IV | Hellfire | 1.07 | 2.62 | 2.46 |
| Wizard Awakening | 2245 Bolide of Destruction III | Bolide of Destruction (fast) into magma | 0.60 | 1.20 | 2.00 |
| Wizard Awakening | 6464 Magma Bomb | Magma Bomb (fast) | 0.42 | 0.49 | 1.18 |
| Wizard Awakening | 6770 Barrage of Water | Barrage of Water | 0.88 | 1.40 | 1.58 |
| Wizard Succession | 4961 Prime: Equilibrium Break | Prime Equilibrium Break | 0.87 | 1.47 | 1.70 |
| Wizard Succession | 4960 Prime: Earthquake: Destruction | Prime Earthquake Destruction | 1.02 | 1.15 | 1.13 |
| Wizard Succession | 4999 Prime: Voltaic Discharge: Diffuse | Prime Voltaic Discharge Diffuse | 1.17 | 1.33 | 1.14 |
| Wizard Succession | 4945 Prime: Meteor Shower: Focus | Prime Meteor | 0.85 | 2.77 | 3.26 |
| Wizard Succession | 4963 Prime: Voltaic Pulse | Prime Voltaic Pulse | 0.72 | 1.37 | 1.91 |
| Wizard Succession | 5312 Prime: Residual Lightning: High Voltage III | Prime Residual high voltage | 0.50 | 0.56 | 1.12 |
| Wizard Succession | 2170 Rain of Fire | Rain of fire | 1.13 | 2.67 | 2.36 |
| Wizard Succession | 4999 Prime: Voltaic Discharge: Diffuse | Prime Voltaic Discharge Diffuse | 1.17 | 3.10 | 2.66 |
| Wizard Succession | 4963 Prime: Voltaic Pulse | Prime Voltaic Pulse | 0.72 | 1.37 | 1.91 |
| Wizard Succession | 4945 Prime: Meteor Shower: Focus | Prime Meteor | 0.85 | 2.44 | 2.87 |
| Wizard Succession | 5314 Prime: Earth Arrow III | Prime Earth Arrow | 0.47 | 1.26 | 2.70 |
| Wizard Succession | 5312 Prime: Residual Lightning: High Voltage III | Prime Residual High voltage | 0.50 | 0.63 | 1.26 |
| Wizard Succession | 5314 Prime: Earth Arrow III | Prime Earth Arrow | 0.47 | 0.54 | 1.16 |
| Wizard Succession | 4991 Prime: Fireball III | Prime Fireball | 0.43 | 0.50 | 1.15 |
| Wizard Succession | 2170 Rain of Fire | Rain of fire | 1.13 | 3.03 | 2.67 |
| Woosa Awakening | 7716 Sahee's Descent III | Sahee's Descent | 1.48 | 2.07 | 1.40 |
| Woosa Awakening | 7708 Soul Shower III | Soul Shower | 1.92 | 2.11 | 1.10 |
| Woosa Awakening | 7680 Inkstroke | Inkstroke | 0.47 | 0.59 | 1.26 |
| Woosa Awakening | 7597 Absolute: Sagoonja: Chrysanth | A: Sagoonja: Chyrsanth | 0.63 | 4.06 | 6.41 |
| Woosa Awakening | 7686 Life Lure | Life Lure (medium) | 0.93 | 1.48 | 1.59 |
| Woosa Awakening | 7689 Flow: Seocheon Field | Flow: Seocheon Field | 0.55 | 0.73 | 1.33 |
| Woosa Awakening | 7716 Sahee's Descent III | Sahee's Descent | 1.48 | 1.87 | 1.26 |
| Woosa Awakening | 7690 Bloom Deluge | Bloom Deluge | 0.47 | 0.60 | 1.29 |
| Woosa Awakening | 7696 Blooming Death IV | Blooming Death | 2.23 | 4.06 | 1.82 |
| Woosa Succession | 7633 Prime: Cloudrise III | Cloudrise instant Dash | 0.93 | 2.31 | 2.48 |
| Woosa Succession | 7624 Prime: Fan Kick IV | Fan Kick (Attack 2) | 0.40 | 0.36 | 0.90 |
| Woosa Succession | 7611 Prime: Kaleidoscope Swirl | Kaleidoscope Swirl | 0.97 | 1.53 | 1.58 |
| Woosa Succession | 7620 Prime: Flutter Kick IV | Flutter Kick (Full) | 0.80 | 1.31 | 1.64 |
| Woosa Succession | 7633 Prime: Cloudrise III | Cloudrise instant Dash | 0.93 | 2.31 | 2.48 |
| Woosa Succession | 7624 Prime: Fan Kick IV | Fan Kick (Attack 2) | 0.40 | 0.36 | 0.90 |
| Woosa Succession | 7684 Prime: Flurry | Flurry (Attack 3) | 0.38 | 0.45 | 1.17 |
| Woosa Succession | 7612 Prime: Wingbeat | Wingbeat | 1.70 | 0.98 | 0.58 |
| Woosa Succession | 7620 Prime: Flutter Kick IV | Flutter Kick (Attack 1) | 0.40 | 0.25 | 0.62 |
| Woosa Succession | 7611 Prime: Kaleidoscope Swirl | Kaleidoscope Swirl | 0.97 | 2.72 | 2.81 |
