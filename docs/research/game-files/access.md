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
| Are start, end and speed found? | yes, see [`timing.md`](timing.md) |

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
| `skilltype.dbss`, `skillsimply.dbss` | name, icon path, learning rules, the stances a skill is allowed in ([`skilltype.md`](skilltype.md)) |
| `skillcommand.dbss`, `commandtooltip.dbss` | keys |
| `buff.dbss` | value, length and stacking of each buff |
| `skillawakeningability.dbss` | add-ons |
| `skillcomboguide.bss`, `kunoichi_auto.cl`, `ninjaman_auto.cl` | the game's own combos |
| `pc_actionchartpackagepcraw.paac` (135 MB) | pieces, events and conditions shared by all classes |
| `<name>action_noweapon<...>.paac`, one per class | that class's actions; which is whose: [`classes.md`](classes.md) |
| `pc_summon/*.paac` (156 files) | what players summon, such as `kunoichicut_normal`. 154 can be read; `wblanket_normal` and `m0075_shaitreedummer_f_normal` cannot |
| `characterstatic.dbss`, `*.ai` | which action file and AI script a summoned character has |
| `ads/languagedata_en.loc`, a plain file of the install | English names and tooltips |

**From client 3569 on, the tables end in `.bss`** (`skill.bss`), with the same
rows. Up to client 3561 they ended in `.dbss`, and an offset file, such as
`skilloffset.dbss`, said where each row starts. Our notes keep the old names.
[`game_files_rows.py`](../../../scripts/research/game_files_rows.py) reads the
skill, skill type, buff and character tables of both from the first row to the
last, without the offset file. For client 3561 the offset files it works out
are the real ones, byte for byte. Keep the files of each client in a folder of
their own: a folder with both endings is an error.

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
  python bdo_app.py --paz-folder /paz --file "skill*.bss" --output /files
docker run --rm --network none -v "$WORK/tool:/tool:ro" -v "$WORK/files:/files:ro" \
  -v "<repository>:/repo:ro" bdo-paz \
  python /repo/scripts/research/game_files_check.py /tool/PAZ-Parser /files /repo
```

The check needs `skill*.bss`, `ninjawomenaction_noweaponmain_*.paac` and
`pc_actionchartpackagepcraw.paac`: one `--file` each. The first run lists
every archive, about a minute; the list is kept in `data/`. Keep the mount
paths the same, or it is made again. After that all files take under a
minute. Two extractions gave the same bytes for the 18 files compared (the
skill tables and both class files).

The program prints a warning that it cannot delete `paz_browser_icons.cache`
in the game folder. It looks for an old file of its own there; harmless.

## What a patch changed

[`game_files_diff.py`](../../../scripts/research/game_files_diff.py) saves each
version of the game and compares two saved versions. A patch overwrites the old
files, so **save the new version after each patch, before the next one**, with
the game closed. It only reads the game folder. It runs without the container:
it needs Python with numpy, and the program's `PAZ-Parser` folder.

```sh
python scripts/research/game_files_diff.py <PAZ-Parser> <store> save C:/Pearlabyss/BlackDesert
python scripts/research/game_files_diff.py <PAZ-Parser> <store> compare 3561 3569
```

`<store>` is a folder outside the repository; the owner's is
`D:/Projects/bdo-game-versions`. The report goes to
`<store>/<old>-<new>/report.md`, with every file in `files.tsv` beside it.

| Question | Answer |
|---|---|
| How is a changed file found? | by a fingerprint of its bytes, kept for every file of every saved version |
| Why not by the sizes in the index? | from client 3554 to 3561, 97 of 198 changed files kept their size (a one-off check of the 860 files we had from both) |
| What is compared inside a file? | the rows of the skill, skill type and buff tables, and the English texts. Action files only as changed or not |
| How long, how large? | the first save reads 93 GB in about a minute, a later one only the archives that changed; about 250 MB for each version |
| `unknown` in a report? | only when the older version was made with `adopt`, from files saved before this script: it has no fingerprints |

What changed in client 3569: [`client-3569.md`](client-3569.md).

A saved version also gives the files that the other scripts read, without the
container, and after the game has moved on:

```sh
python scripts/research/game_files_diff.py <PAZ-Parser> <store> unpack 3569 <empty folder>
```

## The rest of the setup

`game_files_read.py` reads the shared action file and the class files once
and keeps the parsed result in a cache folder;
`game_files_tables.py` does the same for skills, buffs, keys and names. The
other `game_files_*.py` scripts work from those caches. Each file starts with
its command. Run them in the same container, with the cache mounted.

What was found is in [`timing.md`](timing.md), [`cancels.md`](cancels.md),
[`effects.md`](effects.md) and [`check-ninja.md`](check-ninja.md).
