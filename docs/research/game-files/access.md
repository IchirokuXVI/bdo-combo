# Opening the game's files

Checked: 2026-12-23. Region: EU install, client 3554. Every count is
`computed` by
[`game_files_check.py`](../../../scripts/research/game_files_check.py),
unless a row says otherwise. Allowed by
[decision 0047](../../../specs/decisions/0047-reading-the-game-files.md).

## Result

| Question | Answer |
|---|---|
| Can the archives be opened? | yes: 881,361 files listed (printed by the program) |
| Are the skill tables read right? | yes, for cooldowns: 238 compared with BDO Codex and our own Ninja data, none differs |
| Can the action files be read? | yes, to the last byte, after one correction (below) |
| Are Ninja's and Kunoichi's actions there? | yes: 23,849 and 23,740, all with a name |
| Are start, end and speed found? | **no**, see "Not found yet" |

## Program

[BDO PAZ Browser](https://github.com/iSayZes/BDO-PAZ-Browser), MIT, branch
`staging`, commit `7b48d92b85337a17fae682dd5ba38ac90bbe3468`. The branch reads
conditions and transitions of actions, which the release of 2026-12-09 does
not. It runs in a container with no network and the game folder mounted read
only, so it can neither change the game nor send anything.

| Other program | Why not |
|---|---|
| PAZ-Unpacker, UnPAZ, White Desert | open archives, do not read skill tables or action files |
| bdo-data-extractor | tables only; non-commercial licence |
| the `.exe` of BDO PAZ Browser | works on the release only, unsigned |

**Correction for client 3554.** The program stops in the shared action file:
in the "order" events (types `0x14` to `0x16`) the listed values now take 4
bytes, not 2. With that one change the whole file reads. The change is in our
script, not in the program.

## Files

| File | Holds |
|---|---|
| `skill.dbss` | cooldown, cost, buffs, linked cooldowns of each skill rank |
| `skilltype.dbss`, `skillsimply.dbss` | name, icon path, learning rules |
| `skillcommand.dbss`, `commandtooltip.dbss` | keys |
| `buff.dbss` | value, length and stacking of each buff |
| `skillawakeningability.dbss` | add-ons |
| `skillcomboguide.bss`, `kunoichi_auto.cl`, `ninjaman_auto.cl` | the game's own combos |
| `pc_actionchartpackagepcraw.paac` (135 MB) | pieces, events and conditions shared by all classes |
| `ninjawomenaction_noweaponmain_m.paac` | Ninja's actions |
| `ninjawomenaction_noweaponmain_w.paac` | Kunoichi's actions |
| `kunoichialter_normal.paac`, `kunoichicut_normal.paac` | things Kunoichi summons |
| `ads/languagedata_en.loc`, a plain file of the install | English names and tooltips |

An offset file (`skilloffset.dbss`) goes with each `.dbss`.

## How to repeat it

Close the game and its launcher. `$WORK` is a folder outside the repository
with the program in `tool/`, and empty `data/`, `files/` and `stub/`. In Git
Bash, first `export MSYS_NO_PATHCONV=1`, so that it leaves container paths
alone.

```sh
printf 'FROM python:3.14-slim\nRUN pip install -q "numpy>=2.0" "aiohttp>=3.9"\n' | docker build -t bdo-paz -
echo "# window library, not needed here" > "$WORK/stub/webview.py"
docker run --rm --network none -e HOME=/data -e PYTHONPATH=/stub \
  -v "$WORK/tool:/tool" -v "$WORK/data:/data" -v "$WORK/files:/files" -v "$WORK/stub:/stub:ro" \
  -v "C:/Pearlabyss/BlackDesert/Paz:/paz:ro" -w /tool/PAZ-Parser bdo-paz \
  python bdo_app.py --paz-folder /paz --file "skill*.dbss" --output /files
docker run --rm --network none -v "$WORK/tool:/tool:ro" -v "$WORK/files:/files:ro" \
  -v "<repository>:/repo:ro" bdo-paz \
  python /repo/scripts/research/game_files_check.py /tool/PAZ-Parser /files /repo
```

The check needs `skill*.dbss`, `ninjawomenaction_noweaponmain_*.paac` and
`pc_actionchartpackagepcraw.paac`: one `--file` each. The first run lists
every archive, about a minute; the list is kept in `data/`. Keep the mount
paths the same, or it is made again. After that all files take under a
minute. Two extractions gave the same bytes for the 18 files compared (the
skill tables and both class files).

The program prints a warning that it cannot delete `paz_browser_icons.cache`
in the game folder. It looks for an old file of its own there; harmless.

## Not found yet: start, end and speed

One quick look, 2026-12-23, with a throwaway script. All 636 different action
names of Frame Atlas's Ninja file (S28) exist in the shared file, 492 of them
once. So known answers exist for every piece.

| Tried | Best match |
|---|---|
| every position of an Element's 247-byte parameter block as a plain decimal number, also divided by 30 or 60 or inverted, and the first two values of its float item lists | start 19 of 319, end 8 of 273, speed 19 of 514: chance level |

So they are not plain numbers there. Not tried: values that are coded, the
Action rows of the class files, and positions that depend on another field.

A lead for hits: the 7-byte base of each event starts with a number such as
1.0, 12.0 or 20.0, which looks like the frame it happens at. `unverified`.
