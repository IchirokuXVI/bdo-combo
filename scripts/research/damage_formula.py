"""PvE damage formula: test it against published measurements, print buff tables.

What it is for: docs/research/damage/damage-formula.md. It holds the formula
the community agrees on, checks it against damage measured in the game by
Project Ynix (docs/research/damage/measurements.json), compares two public
calculators, and prints how much each buff adds.

How to run it (standard library only, from the repository's root):

    python scripts/research/damage_formula.py check    # test the formula
    python scripts/research/damage_formula.py tables   # value of each buff
    python scripts/research/damage_formula.py inputs   # which inputs matter
    python scripts/research/damage_formula.py example  # several buffs at once
"""
import json
import math
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parents[2] / "docs/research/damage/measurements.json"

# name: (monster damage reduction, AP cap, share of AP counted over the cap).
# Garmoth's PvE calculator, read 2026-12-23. The caps match the official table.
ZONES = {
    "Orbita": (1560, 1800, 0.05),
    "Zephyros": (1770, 2010, 0.05),
    "Hermesia": (1975, 2250, 0.05),
    "Event Horizon": (2325, 2600, 0.05),
}
# Displayed AP -> total AP against monsters, from the official recommended AP.
PLAYERS = {"low (380)": 1770, "median (405)": 2220, "high (420)": 2570}
FLOOR = 0.05  # least damage, as a share of AP: tested before July 2025

# Assumptions where no median is published (see the research file).
CRIT_RATE = 0.63
CRIT_DAMAGE = 2.795
BACK_OWN = 0.10
BACK_SHARE = 0.75


def net_ap(ap, dr, cap, over, shred=0, floor=FLOOR):
    """AP left after the zone's cap and the monster's damage reduction."""
    if ap - (dr - shred) < floor * ap:
        return floor * ap
    return min(ap, cap) + over * max(0, ap - cap) - (dr - shred)


def crit_factor(rate=CRIT_RATE, damage=CRIT_DAMAGE, own=0.0):
    return 1 + min(1, rate + own) * (damage - 1)


def special_factor(share=BACK_SHARE, extra=BACK_OWN, base=1.5):
    return 1 + share * (base + extra - 1)


# --- check -----------------------------------------------------------------

def measured_range(ap, dr, cap, over, pct, shred=0, dice=4, lost=2):
    """Lowest and highest hit: dice around the AP, less what a sub-weapon loses."""
    return [math.floor(net_ap(ap - lost + d, dr, cap, over, shred) * pct / 100 + 1e-9)
            for d in (-dice, dice)]


def misses(rows, dr, cap, over, pct, shred=0, **setup):
    out = []
    for ap, low, high in rows:
        got = measured_range(ap, dr, cap, over, pct, shred, **setup)
        out += [(ap, g, m) for g, m in zip(got, (low, high))]
    return out


def fit(rows, pct, dice=4, lost=2):
    """Damage reduction, cap and over-cap share that explain the rows best."""
    drs, best = set(), None
    for ap, low, _ in rows:
        guess = round(ap - lost - dice - low * 100 / pct)
        drs.update(range(guess - 1, guess + 2))
    for dr in sorted(d for d in drs if d >= 0):
        for over in (0, 0.05, 0.3, 0.5, 0.6, 0.7):
            caps = {9999}
            for ap, low, _ in rows:
                guess = (low * 100 / pct + dr - over * (ap - lost - dice)) / (1 - over)
                caps.update(round(guess) + k for k in range(-3, 4))
            for cap in caps:
                if cap <= dr:
                    continue
                cost = 0
                for row in rows:
                    cost += sum(min(abs(g - m) / m, 0.2) for _, g, m in misses(
                        [row], dr, cap, over, pct, dice=dice, lost=lost))
                    if best and cost >= best[0]:
                        break
                if best is None or cost < best[0] - 1e-9:
                    best = (cost, dr, cap, over)
    return best[1:]


def report(name, triples, tolerance=0.01):
    errors = [abs(g - m) / m for _, g, m in triples]
    exact = sum(abs(g - m) <= 1 for _, g, m in triples)
    close = sum(e <= tolerance for e in errors)
    errors.sort()
    print(f"{name:34} {len(errors):4} values | within 1 point {exact:4}"
          f" | within 1% {close:4} | median miss {errors[len(errors)//2]:.2%}"
          f" | worst {errors[-1]:.1%}")
    return [t for t in triples if abs(t[1] - t[2]) / t[2] > tolerance]


def check():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    pct = data["skill_percent"]
    print("A. Turos. Damage reduction 380 from the game's data; cap 490 and"
          " 70% found by the testers in the first set.")
    report("no debuff", misses(data["turos"], 380, 490, 0.7, pct))
    bad = report("monster DP -35, nothing refitted",
                 misses(data["turos_shred_35"], 380, 490, 0.7, pct, 35))
    print("   misses over 1% (AP, formula, measured):", bad)

    print("B. Each value predicted from the zone's other rows only.")
    total, wrong = [], {}
    for name, rows in data["zones"].items():
        setup = data["setups"].get(name, {"pct": pct})
        for i, row in enumerate(rows):
            found = fit(rows[:i] + rows[i + 1:], **setup)
            got = misses([row], *found, **setup)
            total += got
            wrong.setdefault(name, []).extend(
                t for t in got if abs(t[1] - t[2]) / t[2] > 0.01)
    report("all zones", total)
    for name, bad in wrong.items():
        if bad:
            print(f"   {name}: {bad}")

    print("C. Critical hits: damage x (2 + bonus), rounded down.")
    crit = data["crit"]
    triples = []
    for base, values in crit["rows"].items():
        # The real hit has decimals the screen drops: search the AP roll.
        fits = []
        for k in range(100):
            hit = int(base) + k / 100
            fits.append([(m, math.floor(hit * m), v)
                         for m, v in zip(crit["mult"], values)])
        triples += min(fits, key=lambda f: sum(abs(g - v) for _, g, v in f))
    report("critical damage", triples)

    print("D. Is the monster's DP subtracted? Turos, average damage gained.")
    mean = {ap: (low + high) / 2 for ap, low, high in data["turos"]}
    for a, b in ((422, 453), (453, 486)):
        ours = net_ap(b - 2, 380, 490, 0.7) / net_ap(a - 2, 380, 490, 0.7)
        print(f"   AP {a} to {b}: measured {mean[b] / mean[a] - 1:+.0%},"
              f" subtracted {ours - 1:+.0%}, not subtracted {b / a - 1:+.0%}")

    print("E. Two calculators, damage gained from +20 AP and from monster"
          " DP -20, median player.")
    for zone, (dr, cap, over) in ZONES.items():
        ours = [net_ap(2240, dr, cap, over, floor=0.02),
                net_ap(2220, dr, cap, over, 20, floor=0.02)]
        base = net_ap(2220, dr, cap, over, floor=0.02)
        hub = [2240 if 2240 <= cap else cap + (2240 - cap) * over,
               2220 if 2220 <= cap else cap + (2220 - cap) * over]
        hub = "below its minimum" if 2220 < dr else f"{hub[0] / hub[1] - 1:+.1%}"
        print(f"   {zone:14} Garmoth {ours[0] / base - 1:+.1%} and"
              f" {ours[1] / base - 1:+.1%} | bdocombohub AP {hub}, no DP input")


# --- tables ----------------------------------------------------------------

def gain(ap, zone, more_ap=0, shred=0):
    dr, cap, over = ZONES[zone]
    if ap - dr < FLOOR * ap:
        return None
    return net_ap(ap + more_ap, dr, cap, over, shred) / net_ap(ap, dr, cap, over) - 1


def show(value):
    return "too weak" if value is None else f"{value:+.1%}"


def tables():
    for title, args in (("AP +10", (10, 0)), ("AP +20", (20, 0)),
                        ("AP +30", (30, 0)), ("Monster DP -15", (0, 15)),
                        ("Monster DP -20", (0, 20)),
                        ("AP +20 and monster DP -20", (20, 20))):
        print(f"\n{title}\n| Player | " + " | ".join(
            f"{z} ({c})" for z, (_, c, _) in ZONES.items()) + " |")
        print("|---|" + "---|" * len(ZONES))
        for who, ap in PLAYERS.items():
            print(f"| {who}, {ap} | "
                  + " | ".join(show(gain(ap, z, *args)) for z in ZONES) + " |")

    print("\n| Buff | Skill's own crit +0% | +25% | +50% or more |\n|---|---|---|---|")
    owns = (0, 0.25, 0.5)
    for label, rate, dmg in (("Crit rate +10%", .1, 0), ("Crit rate +20%", .2, 0),
                             ("Crit rate +30%", .3, 0), ("Crit damage +5%", 0, .05),
                             ("Crit damage +10%", 0, .1), ("Crit damage +20%", 0, .2)):
        cells = [crit_factor(CRIT_RATE + rate, CRIT_DAMAGE + dmg, o)
                 / crit_factor(own=o) - 1 for o in owns]
        print(f"| {label} | " + " | ".join(show(c) for c in cells) + " |")

    print("\n| Buff | on every such hit | on 75% of the hits |\n|---|---|---|")
    for label, base in (("Back", 1.5), ("Down", 1.5), ("Air", 2.0)):
        for extra in (0.05, 0.10, 0.15):
            cells = [special_factor(s, BACK_OWN + extra, base)
                     / special_factor(s, BACK_OWN, base) - 1 for s in (1, BACK_SHARE)]
            print(f"| {label} +{extra:.0%} | " + " | ".join(
                [show(cells[0]), show(cells[1]) if label == "Back" else "-"]) + " |")
    both = (crit_factor(1, CRIT_DAMAGE + .02) / crit_factor(1)
            * special_factor(extra=BACK_OWN + .02) / special_factor() - 1)
    print(f"| All special attack +2%, every hit critical | | {show(both)} |")


def inputs():
    print("Value of a buff when one input moves over its range, others typical.")
    print("Total AP 1990 to 2400, Hermesia: AP +20",
          [show(gain(a, "Hermesia", 20)) for a in (2100, 2150, 2220, 2250, 2400)],
          "\n  monster DP -20",
          [show(gain(a, "Hermesia", 0, 20)) for a in (2100, 2150, 2220, 2250, 2400)])
    print("Zone, at the official recommended AP (cap - 30): AP +20 and DP -20",
          {z: show(gain(c - 30, z, 20)) for z, (_, c, _) in ZONES.items()})
    print("Crit rate 40% to 100%: crit rate +30%",
          [show(crit_factor(r + .3) / crit_factor(r) - 1) for r in (.4, .63, .8, 1)],
          "| crit damage +10%",
          [show(crit_factor(r, CRIT_DAMAGE + .1) / crit_factor(r) - 1)
           for r in (.4, .63, .8, 1)])
    print("Crit damage 2.3 to 3.3, always critical: crit damage +10%",
          [show(.1 / d) for d in (2.3, 2.795, 3.3)])
    print("Share of back hits 0 to 100%: back +10%",
          [show(special_factor(s, BACK_OWN + .1) / special_factor(s) - 1)
           for s in (0, .25, .5, .75, 1)])
    print("Own back damage +0% to +40%, every hit from behind: back +10%",
          [show(.1 / (1.5 + b)) for b in (0, .1, .2, .4)])


def example():
    dr, cap, over = ZONES["Hermesia"]
    ap = PLAYERS["median (405)"]
    parts = [("AP +20 and monster DP -20 together",
              net_ap(ap + 20, dr, cap, over, 20) / net_ap(ap, dr, cap, over)),
             ("critical damage +20%, always critical",
              crit_factor(1, CRIT_DAMAGE + .2) / crit_factor(1)),
             ("back attack +10%, 75% of hits from behind",
              special_factor(extra=BACK_OWN + .1) / special_factor())]
    total = 1
    for label, factor in parts:
        total *= factor
        print(f"{label:42} x{factor:.4f}")
    print(f"{'all of them':42} x{total:.4f}")


if __name__ == "__main__":
    commands = {"check": check, "tables": tables, "inputs": inputs, "example": example}
    if len(sys.argv) != 2 or sys.argv[1] not in commands:
        sys.exit(__doc__)
    commands[sys.argv[1]]()
