"""Fit skill frames against attack speed (research only).

Used for docs/research/ninja-succession/practice-attack-speed-2026-12-16.md. Fits
frames = fixed + scaled / (1 + attack speed) by ordinary least squares on x = 1 / (1 + attack
speed), and compares it with frames = base / (1 + attack speed). The data are the median frame
counts in that file (S22, S23).

Run:  python scripts/research/attack_speed_fit.py [EXTRA]
EXTRA (default 0) is added to every attack speed, e.g. 0.12 for Ninja's innate +10% and +2% crystals.
Standard library only.
"""
DATA = {  # skill: [(total attack speed, median frames), ...]
    'Decapitation': [(.15, 79.7), (.20, 76.9), (.35, 70.3), (.45, 66.9)],
    'Moon Dive': [(.15, 65.3), (.20, 63.2), (.35, 56.9), (.45, 54.9)],
}
import sys
EXTRA = float(sys.argv[1]) if len(sys.argv) > 1 else 0.0
for skill, pts in DATA.items():
    pts = [(a + EXTRA, f) for a, f in pts]
    xs = [1 / (1 + a) for a, _ in pts]; ys = [f for _, f in pts]; n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    scaled = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
    fixed = my - scaled * mx
    fit = [fixed + scaled * x for x in xs]
    base = sum(y / x for x, y in zip(xs, ys)) / n
    div = [base * x for x in xs]
    print(f'{skill}: fixed {fixed:.1f}, scaled {scaled:.1f}, at 0% {fixed + scaled:.1f}, '
          f'largest miss {max(abs(a - b) for a, b in zip(fit, ys)):.1f}; '
          f'base/(1+as) base {base:.1f}, largest miss {max(abs(a - b) for a, b in zip(div, ys)):.1f}; '
          f'at level 4 + Shadow Slash {fixed + scaled / (1.30 + EXTRA):.1f}')
