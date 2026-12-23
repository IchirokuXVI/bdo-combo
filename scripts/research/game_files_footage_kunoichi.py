"""Compare Succession Kunoichi's times read from the game's files with footage.

    python game_files_footage_kunoichi.py <cache folder> [frames per piece, default 1]

The cache comes from game_files_read.py (class file ninjawomenaction_noweaponmain_w).
The run is 0:26 to 0:57 of the video by Merag (published 2026-04-13), measured
frame by frame by us; the start frames are those of kunoichi_combos.py. The
attack speed in the video is not known, so one total is fitted: on all links
but one kind, then tested on that kind. Links into Fox Claw on
cooldown are left out. Times are frames at 60 per second.
"""

import collections
import functools
import statistics
import sys

from game_files_lib import Chart, next_skill, route, time_at

KUNOICHI = 25
chart = Chart(sys.argv[1], "ninjawomenaction_noweaponmain_w")
SKILLS = {"CS": 4660, "FC": 4640, "FB": 4643, "WW": 4664, "AC": 4661, "SH": 4659, "SE": 4662, "TN": 4646, "SC": 4654, "ST": 4650,
          "HD": 2079, "SM": 984, "F1": 4658}
RUN = """CS 36 FC 64 FB 83 WW 119 AC 165 SH 188 SE 213 WW 288 TN 319 SC 374 ST 401 WW 444 HD 481 SM 500 F1 513
CS 601 FC 618 FB 638 WW 673 AC 721 SH 746 SE 770 WW 848 ? 883 TN 922 SC 977 ST 1006 WW 1046
CS 1092 FC 1119 FB 1138 WW 1175 AC 1222 SH 1248 SE 1273 WW 1351 ? 1380 HD 1421 SM 1441 F1 1454 ? 1533
CS 1568 FC 1594 FB 1614 WW 1650 TN 1686 SC 1742 ST 1771 WW 1810""".split()
RUN = [(RUN[i], int(RUN[i + 1])) for i in range(0, len(RUN), 2)]
links = collections.defaultdict(list)
for (a, i), (b, j) in zip(RUN, RUN[1:]):
    if b != "?":
        links[a, b].append(j - i)

PER_PIECE = float(sys.argv[2]) if len(sys.argv) > 2 else 1  # as for Ninja: a new piece starts on a game frame
FIRST = "BT_UP_Skill_UpperSwing_Lv1"  # the run starts with the slow Crescent Slash
ON_COOLDOWN = "BT_UP_Skill_XSwing_C_Cool_Lv3_W"  # Fox Claw on cooldown


@functools.cache
def way(piece, skill, after, wanted):
    """(pieces, index, frame, next piece): which way is taken does not depend on speed."""
    pieces = route(chart, piece)
    found = next_skill(chart, pieces, SKILLS[after], None, KUNOICHI, 0.4, PER_PIECE, wanted, SKILLS.get(skill))
    return found and (pieces, *found[1:4])


def play(wanted):
    """{link: the way each time it is played} along the run."""
    out, piece = collections.defaultdict(list), FIRST
    for (a, _), (b, _) in zip(RUN, RUN[1:]):
        if b == "?":
            piece = ON_COOLDOWN
            continue
        found = piece and way(piece, a, b, wanted)
        out[a, b].append(found)
        piece = found[3] if found else None
    return out


def good(m, t):
    return abs(t - m) <= max(2, 0.05 * m)


SPEEDS = range(0, 81, 2)
for label, wanted in (("all attacks land", None), ("as early as the files allow", 0)):
    ways = play(wanted)
    print(f"\n{label}; no way found: {sorted(k for k, v in ways.items() if None in v)}")
    keys = [k for k in links if ways[k] and None not in ways[k]]
    table = {p: {k: [time_at(w[0], w[1], w[2], p / 100, PER_PIECE, lands=True) for w in ways[k]] for k in keys} for p in SPEEDS}
    measured = {k: statistics.median(links[k]) for k in keys}
    cost = lambda ks, p: sum(abs(table[p][k][0] - measured[k]) for k in ks)  # noqa: E731
    best = min(SPEEDS, key=lambda p: cost(keys, p))
    held = {k: min(SPEEDS, key=lambda p: cost([x for x in keys if x != k], p)) for k in keys}
    hits = 0
    print(f"best total speed +{best}%")
    for k in keys:
        t = table[held[k]][k][0]
        ok = good(measured[k], t)
        hits += ok
        print(f"  {k[0]} into {k[1]}: measured {links[k]}, files {t:.1f} at +{held[k]}% (fitted without this link), leaves {ways[k][0][0][ways[k][0][1]].name} at {ways[k][0][2]:g}{'' if ok else '  DIFFERS'}")
    print(f"  {hits} of {len(keys)} within 2 frames or 5%")
