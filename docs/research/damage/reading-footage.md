# Reading monster HP and DPS from a video

Checked: 2026-12-25; "One monster at a time" and "A recording of the owner" 2026-12-27. For whoever reads the next video, a person or an AI agent. The steps
are those used for the videos in [`zone-monsters.md`](zone-monsters.md), "From the
analyzer".

**Goal:** from a grind video that shows Marni's Combat Analyzer (the DPS meter), get the
HP of the monsters, the player's DPS, and how both compare with our formula.

**Why it works:** the analyzer shows the average damage a second and the seconds since it
started. One times the other is all the damage so far. That total stands still between
packs, so each step up is the damage of one pack. The loot log gives one line for each
kill. Damage of the pack / kills = HP of one monster.

## Before you start

- Read the video only if the owner asked for that. If not, add it to
  [`../videos.md`](../videos.md), "To analyze", and stop.
- You need a browser tool that can open a page, run JavaScript in it and take
  screenshots, and Node and Python for the scripts. Nothing is downloaded: the video is
  read frame by frame on its own page.
- Names in the chat or over other players are never written down. No screenshot goes in
  the repository.

| script in `scripts/research/` | does |
|---|---|
| [`find_meter_videos.py`](../../../scripts/research/find_meter_videos.py) | finds videos to read, with stills to see whether the meter is on screen |
| [`footage_meter.js`](../../../scripts/research/footage_meter.js) | draws many moments of one part of the video on one sheet, to read from a screenshot |
| [`footage_auto.js`](../../../scripts/research/footage_auto.js) | reads the meter by itself, every second, and draws the new lines of the loot log |
| [`footage_save.py`](../../../scripts/research/footage_save.py) | saves what it read as a readings file, without the readings that cannot be right |
| [`footage_packs.py`](../../../scripts/research/footage_packs.py) | turns the readings into the damage of each pack, and finds misread digits |
| [`footage_formula.mjs`](../../../scripts/research/footage_formula.mjs) | what the app's method gives for that class, AP and spot |
| [`game_files_buff_search.py`](../../../scripts/research/game_files_buff_search.py) | finds the buffs of a spot in the game's files |

## Find a video

1. Start with the creators in [`../videos.md`](../videos.md) who show the meter:
   `python scripts/research/find_meter_videos.py channel @KSLPX --key <file>`. It costs no
   searches and can find far more than searching: 51 of 54 videos, 50 of them of one
   creator, against 5 of 245 for the same spots (2026-12-25).
   `--title "orbita|tenebraum"` keeps only some spots.
2. For a spot or class nobody there plays, search: `search --query "BDO Orbita Castle
   awakening"`, one query for each spot and language, with `--title` for the spot's name.
   Take the name in another language from titles or the game, not from a guess: Aetherion
   is 아에테리온, Sycraia 시크라이아.
3. The key is the owner's YouTube API key: ask where the file is, and never open or print it.
4. Serve the folder the script names (its header says how) and open `sheet.html` 1920 x 1080
   in the browser tool. It looks for the meter's icon in all the stills, some 18 a second,
   and then shows only the videos that have it. Reload the page after another run.
5. Look at those. The meter is either a whole window with four figures, or a small widget: a
   number, a time under it, and two round buttons. At 0 with a red `00:00` it was never
   started: such a video is of little use.
6. At Event Horizon a still is often a loading screen: open the video itself.
7. Add those that show it to [`../videos.md`](../videos.md), "Found by scanning", and the ids
   of the others to [`videos-without-meter.txt`](videos-without-meter.txt).

Without the meter in its stills a video may still show it at another moment. Do not run
searches by script on YouTube's own page: it stopped answering after five (2026-12-25).

## Steps

### 1. Note what the video is

Title, creator, channel link and date of publishing. The page's source has
`"publishDate"`; the description often has the combo. Then find the changes to the spot
between that date and today: the tables under "Official changes of HP" in `zone-monsters.md`, and the
newest patch notes. HP read before a change is not the HP of today.

### 2. Open it and find the parts

1. Open the video and set the browser window to **1920 x 1080**.
2. Run the whole of `footage_meter.js` in the page.
3. `await footage.start(90)`: pauses, asks for the best quality, goes to 1:30. It returns
   the size of the video. Below 1920 wide the digits can hardly be read: wait and call it
   again.
4. `await footage.sheet([10, 60, 120, 300, 600, 1200], footage.WHOLE, { cols: 3 })`, then
   take a screenshot.
5. Find these parts, and write each as [x, y, width, height] in a picture of 1280 x 720:

| part | where it usually is | used for |
|---|---|---|
| meter | a small box with a large number and a time under it, near the minimap | damage |
| loot log | the chat window, bottom left | kills |
| target | name and health bar, top centre | flames, elites, which monster |
| AP and DP | top left | the formula |
| skill cooldowns and key overlay | centre or bottom | the combo |

The parts used so far. The same creator usually keeps the same layout:

| video | meter | loot log | target | AP |
|---|---|---|---|---|
| oWfP--8dw0c, RedCore - Archive, 1920 wide | [986, 492, 100, 42] | [16, 355, 250, 334] | [540, 4, 200, 44] | [60, 4, 100, 16] |
| Zfc_tN-xvy4, RedCore - Archive, 2560 wide | [995, 586, 95, 37] | [16, 358, 248, 327] | not kept | not kept |
| l0eYNTJnos4 and sZ3bdT8Fe-c, CooGe, 1920 wide | [980, 612, 79, 40]; another place in l0eYNTJnos4: [1044, 592, 82, 40] | [0, 360, 250, 340] | [545, 6, 190, 54] | [60, 4, 110, 18] |
| xSeT6RsqU4o and hrzd_27XzHg, Tarly, 1920 wide | [920, 225, 78, 40] | none; popups in [895, 555, 190, 85] | not kept | [20, 0, 160, 20] |
| VYzGr8lWcHM, nihesu | [1025, 315, 75, 40]; trash loot in [985, 270, 40, 45], skill names in [36, 335, 110, 46] | none | not kept | not kept |
| _BdXO7Ox6pQ, CaliGGtv, 1920 wide | [830, 484, 72, 30]; skill names in [352, 585, 115, 36] | none | not kept | [40, 0, 120, 18] |
| Dw_0HHrIbAw, Mitchell M, 2560 wide | NUM [47, 269.6, 70, 12], TIM [47, 285.4, 70, 12] | none | blurred | top left |
| Ip1Ok3EBEGg, Quendya, take 1080p | NUM [1048, 36.2, 72, 12], TIM [1048, 48.8, 72, 12] | none | popups [925, 505, 150, 85] | top left |
| Zfc_tN-xvy4, RedCore, for the script | NUM [997, 593, 80, 11.5], TIM [1006, 610, 60, 12.5] | as above | as above | as above |
| MYfUPkUKUIE and DhbYqZECbvw, Kslpx, 1920 wide | NUM [1019, 168.7, 63, 12], TIM [1019, 182.6, 63, 12] | [0, 500, 250, 112] | [560, 5, 170, 45] | [0, 0, 170, 30] |
| zvdtyaExasA, Netherax, 2560 wide | NUM [947.5, 206, 64, 13], TIM [955, 221.5, 50, 12]; skill names in [845, 285, 140, 60] | none | not kept | not kept |
| eL08l_8HCjc, RedCore, 2560 wide | as Zfc_tN-xvy4 | [16, 358, 248, 327] | not kept | [0, 0, 170, 30] |
| lw3OejEx9kw, RedCore, 2560 wide | NUM [1041, 591, 80, 11.5], TIM [1050, 608, 60, 12.5]; counter of kills in [440, 95, 400, 60] | [16, 358, 248, 327] | not kept | [0, 0, 170, 30] |
| BqxeGlQDDMA, CooGe, 1920 wide | NUM [971, 610, 78, 16.5], TIM [971, 628.5, 78, 17] | [0, 360, 250, 340] | not kept | [0, 0, 170, 30] |
| Jl3OV2hyMRM, ryouomoi, 1920 wide | NUM [1116.5, 597.5, 83, 12.5]; the time by eye: video minus 44 | none | [560, 5, 170, 45] | [0, 0, 170, 30] |
| exy6ZnVpvwE, Kslpx, 1920 wide, whole window | NUM [921, 191, 70, 13], TIM [1060, 191, 46, 13] | none | [560, 5, 170, 45] | not readable |
| BHOVpDbw2pI, Kslpx, 1920 wide, whole window, after 2:18 | NUM [837, 128, 68, 13], TIM [977, 128, 46, 13] | none | not kept | not readable |
| lQA3Iw0xqiM, Kslpx, 1920 wide, whole window | NUM [970.5, 180, 68, 13], TIM [1112, 180, 46, 13] | [0, 490, 250, 112] | [560, 5, 170, 45] | [0, 0, 170, 30] |
| 9Gi9Lu3P4vw, 1920 wide, whole window | NUM [993.5, 633.5, 60, 13] under a million, [994.5, 633.5, 67, 13] over it; counter of kills in [605, 96, 60, 18] | [0, 415, 230, 110] | [470, 0, 330, 60] | not kept |
| WdxEEIB3U4I, 2560 wide, whole window | NUM [993, 624, 60, 13] under a million, [993.5, 624, 71, 13] over it, TIM [1136, 624, 37, 13]; counter of kills in [600, 85, 120, 30] | not kept | not kept | not kept |
| OEOwpvKOtko, Netherax, 2560 wide | NUM [949.5, 200.5, 63, 12], TIM [961, 215.5, 40, 12]; skill names in [820, 280, 190, 110] | none | not kept | not kept |
| qsOjN0xHTys, UBack, 1920 wide, whole window | NUM [969, 126.5, 54, 12.5], TIM [1113, 126.5, 35, 12.5] | [228, 603, 50, 94]: the amount of each line, 7 lines | target names at the top centre | not on screen |
| g3AHLZSKpWY, Netherax, 2560 wide | NUM [948.5, 206.5, 63, 12], TIM [960, 221.5, 40, 12]; skill names in [845, 303, 125, 45] | loot counter [985, 300, 40, 18]; kill counter [615, 98, 50, 14] | not kept | not kept |
| mWN7A3fPuRM, Cm3q9ECm7jA, HTi9XnqVcwI, yiw0z__bjkA, fwengli, 1920 wide | NUM [361, 430, 78, 12.5], TIM [380, 450, 38, 11.5]; skill names in [485, 385, 150, 60]; messages of the spot in [420, 478, 440, 40] | [965, 530, 170, 145]; counter of kills in [1070, 372, 175, 30] when the quest is on | [560, 0, 170, 32] | [60, 2, 260, 26] |
| kEHqich_aNc, JoeNightlight, 2560 wide | NUM [1041.5, 126, 63, 12], TIM [1053, 141.5, 40, 12]; counter of kills in [995, 85, 125, 95] | [830, 520, 270, 145] | [560, 0, 170, 45] | [40, 0, 260, 26] |
| 55oMy_LWl34, Velybear, 2560 wide, whole window | by hand, DMG dealt and DPS in [980, 572, 185, 60] | [0, 350, 340, 170], with the count of kills | [540, 0, 200, 40] | [40, 0, 240, 24] |
| FVfFcyr4Qzg, bottom right clip, 2560 wide | [1224, 443, 39, 18] | [747, 663, 100, 54] | [895, 361, 130, 22] | not kept |
| FVfFcyr4Qzg, top left clip | [582, 84, 39, 18] | [122, 303, 100, 56] | not kept | [0, 0, 320, 115], a wide view |

### 3. Read the meter by itself

This replaces typing the values by hand, which is step 3b.

1. Run the whole of `footage_auto.js` in the page, after `footage_meter.js`.
2. Draw a sheet of the meter, one cell every 3 seconds, and read 20 to 25 values from the
   screenshot. They must hold all ten digits, in the number and in the timer.
3. `await auto.train(NUMBER, TIMER, '62 1,267,587.6 00:02; 65 ...')`. NUMBER and TIMER are
   tight parts around each number, with the digits in the middle and nothing cut off. It
   gives back the values it still reads wrong. More than two or three: the part is off.
4. `auto.scan(60, 900)`: 3 or 4 seconds of video a second, in the background. Do not wait
   for it with a long call: do something else and look at `auto.at`.
5. `auto.timers()`, `auto.check()`, `auto.packs()`.
6. `auto.keep('<video id>')`, then the next video: `await footage.open('<id>', 90)`. The
   helpers stay in the page. `auto.dump()` for all of them at the end; over about 50,000
   signs the browser tool saves it as a file, which `footage_save.py` can read.
7. Write in the readings file, in lines that start with `#`: the AP shown, the averages
   later in the video, what was not read, and the loot as `# loot 47-63: 6 6 8 4 6 8`. Then
   `footage_packs.py <file> --notes` prints the time between packs, the DPS at the start
   and end of each, and the damage of each second.

### 3b. Read the meter by hand, once a second

1. `await footage.sheet(footage.every(62, 162), METER, { cols: 10 })`, then a screenshot at
   full size. That is 100 seconds. With `{ cols: 12 }` a sheet holds more.
2. When the result has `next`, it stopped early: go on from that second.
3. Type every value in a file in [`meter-readings/`](meter-readings/), named
   `<spot>-<video id>.txt`: `<seconds on the analyzer> <DPS> <second of the video>`. Copy
   the header of a file that is there.
4. Read at least 2 to 3 minutes, or one whole round of a spot that has phases. Then read
   the meter every 30 to 60 s to the end, for the long average and to see when the player
   starts it again.

### 4. Get the packs

`python scripts/research/footage_packs.py <file>`

- `CHECK: the total goes down` is a misread digit or a restart of the analyzer. Look at
  that second again, larger. The total cannot go down.
- A pack is right when the next ones of the same size agree within about 1%.
- `--least` sets the smallest pack in millions. Raise it when a flame or a pause cuts a
  pack in two. Packs that run into each other come out as one: count them together.

### 5. Count the kills

`await footage.sheet([...seconds], LOG, { cols: 5, height: 510 })`: a sheet at the end of
each pack, and one or two in the middle, because the log scrolls.

- Count only the lines of the spot's **trash loot**: one line is one kill. The number in
  the line is how much dropped, not how many died.
- Not kills: rare drops, Caphras Stones, dust, announcements, items used by the helper.
- To match lines with a pack, follow a line you can recognise from one cell to the next.
- Count three packs or more. Then add `--kills 9,9,9` to the command of step 4.

The game's own report at the end of an hour in Marni's Realm says how many monsters were
defeated. The DPS x the seconds, by that number, is the average HP of everything. Use it as a
check only, and first look for a phase where allies do the killing (Magaia Temple).

### 6. Split a pack that is not all the same

- **Elites:** use packs with none for the normal HP, then take normals x HP from a pack
  with elites. Elites usually drop several times the loot.
- **Something to break first** (the flame of Aresion): while only it is hit, HP = damage
  dealt / the share its bar lost. Do it on three or more, then use `--other <millions>`.
- **A boss:** wait until it is the only target, then compare its health bar with the damage at four
  or more moments, 2 seconds apart. HP = damage dealt / the share the bar lost. Do not take what is
  left over from the packs: at Gavinya that gave 15 million for a boss with 35.
- **Damage the analyzer does not count:** monsters that explode or walk into a hazard. The
  pack comes out low. Write that HP as "at least".
- When you cannot split it, write the average and say so.

**One monster at a time**, the best way when the player can do it (the owner at Nymphamaré
Castle, 2026-12-27): reset the analyzer, kill one pack, then choose one monster in the list of
its whole window. It numbers them ("Coral Naga Trickster 1") and shows the damage dealt to that
one, hit by hit.

- The last hit is counted whole. HP is between the damage dealt without the last hit and the
  damage dealt.
- The highest number of each kind says how many of it a pack has.

### 6b. A recording of the owner

It is a file, so no browser: `ffmpeg` cuts the parts out. What helped with the one of
2026-12-27 (3440 x 1440, S272):

- The analyzer's whole window was open, at x 30 to 660, y 440 to 1380. Read DMG dealt, not DPS x
  seconds.
- Check a blurred total: DMG dealt / DPS must give the seconds on the clock.
- The picture is blurred while the camera moves. Take several frames of a second and keep the
  sharpest.
- The large quest counter that shows up at the top centre (x 1665, y 200, 125 x 28) can be read;
  the small ones at the side cannot be read reliably.
- Where monsters can die by themselves, compare kills and damage wave by wave, and leave out the
  waves with kills and no damage.

### 7. Work out the DPS of the player

| figure | how |
|---|---|
| average DPS | what the meter shows at the end of the reading, and much later |
| DPS on a pack | damage of the pack / seconds from the first hit to the last (`footage_packs.py` prints it) |
| DPS on one monster | HP of one / the same seconds. This is the one to compare with the app |

Add a row to [`dps-from-footage.md`](dps-from-footage.md) with class, spec, AP and spot.

### 8. Read the combo

Not done yet for any analyzer video, so this is a proposal. Try in this order:

1. The description, and the captions: `await footage.captions(50, 90)`.
2. The cooldown slots or a key overlay: a slot goes dark on the frame its skill starts.
   How: [`../ninja-succession/frame-measurements.md`](../ninja-succession/frame-measurements.md).
3. Write the skills in order with their second, for two or three packs. Say what could
   not be read. Then build the same combo in the app, with the AP and the spot of the
   video, and compare its damage with "DPS on one monster".

### 9. Look for a buff of the spot

A spot can multiply the damage, as three do. Look in the guides (Migdelta,
RaiseYourChicken), the official notes, and the game's files:

`python -I scripts/research/game_files_buff_search.py FILES LANGUAGE "<spot> monsters" --near 6`

Its header says what the two paths are. The size of such a buff is not in the files:
estimate it in the next step.

### 10. Compare with the formula

`node scripts/research/footage_formula.mjs Lahn Succession "Aresion Temple" 2532`

- AP is the one shown at the top left: it already has the add-ons and skill buffs in it.
- Add-ons count as always up. Black Spirit's Rage and the class buff do **not** (owner,
  2026-12-25). The script prints both, so the second is an upper limit.
- The script uses the best combo it finds, so a player should be a little below it.
- Close to "DPS on one monster": the formula holds, with no buff. Several times below:
  there is a buff, and its size is about video / formula. Give a range.

### Is DPS x seconds right?

Checked 2026-12-25, because the damage seemed not exact enough. It is right: between packs
the product stands still to 5 or 6 digits, and packs of the same size agree within 1% in
different videos, classes and months. The DPS moves in steps of 0.5 (0.25 under 4 million),
which is far too little to matter.

The game says the same: with its whole window open the analyzer also shows the damage dealt.
In exy6ZnVpvwE, after 60:06, it shows 4,288,958,97x and DPS x seconds gives 4,288,958,731, the
same to 7 digits. When a video has that window open, prefer its damage to the product.

What does make a pack come out wrong:

| what | how much |
|---|---|
| Damage over time that goes on after the pack | +1 to 3% |
| Hits on the next pack before this one is dead | up to a whole monster: count both together |
| Monsters that explode, or that something else kills | the pack comes out low |
| Kills counted wrong | one monster in 6 to 10: the largest error of all |

### 11. Write it down

1. `zone-monsters.md`: a section for the spot like those there, and a row in the tables
   under "From the analyzer". Say `measured` or `computed`, the date, what was not read
   and how sure it is.
2. `dps-from-footage.md`: the row of step 7.
3. `../videos.md`: move the video to "Used".
4. `../sources.md`: a new source, tier E.
5. The table of parts in step 2, and anything new you learnt, in this file.
6. Run `python scripts/research/research_data.py`, and close the browser tab.

## Mistakes already made

| what happens | why | do this |
|---|---|---|
| The video does not move | it does not play while the browser pane is hidden | never play: jump to each second and draw it |
| The script times out | the tool stops at 45 s | the helpers stop at 38 s; go on from `next` |
| Black cells, or a cell with another moment | the frame was not loaded yet | `footage` waits for it; read a black cell again |
| The page covers the video in a screenshot | the player's own page draws over it | read from the sheet, never from the page |
| The first picture is wrong | the page was still loading | `footage.start` before anything else |
| The crop is off | videos are 1920 or 2560 wide | give parts in a 1280 x 720 picture; the helper scales them |
| 3 and 8, 5 and 6, 1 and 7 mixed up | small, blurred digits | trust the total that stands still, not one digit |
| Everything goes black or shows an advert | an advert started in the middle of the reading | `footage` waits for it and reads the moment again |
| A whole minute reads 60 seconds off | the timer's 7 and 2 look alike | `auto.timers()` lists it; `auto.timers(42)` puts it right |
| The boss or elite has too much HP | its pack had other monsters, or damage over time | use the lowest of several |
| Numbers over a million come out as `1.8` | the script only learnt shorter numbers | give `auto.train` some of both lengths |
| Many seconds missing from the saved file | the video is blurred, so the digits match less | compare the count it prints with the seconds read; `--match 0.7` when `auto.check()` finds nothing wrong |
| 2 and 7 mixed up in every reading | the font of the whole window at 2560 wide | read by hand; the whole window also shows DMG dealt, which is the total |
| Kills counted twice | the log scrolls between two cells | follow one line from cell to cell |
| "This spot has no buff" said too early | only the entry blessings were looked up | look for short buffs of the spot too |
| HP on an old site taken as today's | it changed many times since | compare the date with the official changes |

## Check that the tools still work

These give the numbers of `zone-monsters.md` again:

- `python scripts/research/footage_packs.py docs/research/damage/meter-readings/magaia-temple-Zfc_tN-xvy4.txt --kills 9,9,9`:
  packs of 22.2 to 22.5 million, 2.48 million each.
- `node scripts/research/footage_formula.mjs Lahn Succession "Magaia Temple" 2276`: 0.18
  with typical stats. It changes when the app's data does.
- `footage.sheet(footage.every(62, 162), [986, 492, 100, 42], { cols: 10 })` on
  oWfP--8dw0c: 171,770.6 at 67 s, on the analyzer 00:04.
