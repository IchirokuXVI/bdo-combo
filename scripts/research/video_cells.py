"""Mean colour of small screen patches in every frame of a local recording (research only).

What it is for: timing skills in the owner's practice recordings without a browser. ffmpeg
crops a square patch around each named point (key overlay keys, skill tracker icons, a buff
icon), averages it to one pixel, and this script writes one CSV row per frame:
frame, time_s, then <name>_r, <name>_g, <name>_b for every point. A held key turns yellow on
the key overlay; a tracker icon goes dark on the frame its skill starts.

Needs ffmpeg on PATH (installed with `winget install Gyan.FFmpeg`, agreed by the owner
2026-12-18). Otherwise standard library only.

Run:  python scripts/research/video_cells.py VIDEO POINTS.json OUT.csv [--half 8] [--fps 60]
POINTS.json: {"name": [x, y] or [x, y, half], ...} in source pixels. The points used for the recording of
2026-12-18 20-14-14 (3440x1440) are in POINTS_2026_12_18 below; pass "builtin" to use them.
Used for docs/research/ninja-succession/practice-dark-frenzy-2026-12-18.md.
"""
import csv, json, subprocess, sys

POINTS_2026_12_18 = {
    # key overlay
    'TAB': [915, 190], 'Q': [998, 190], 'W': [1088, 190], 'E': [1228, 190], 'A': [1023, 255],
    'S': [1088, 255], 'D': [1153, 255], 'F': [1228, 255], 'SHIFT': [900, 330], 'Z': [1007, 330],
    'X': [1073, 330], 'C': [1138, 330], 'SPACE': [1250, 330], 'L': [1365, 220], 'R': [1432, 220],
    # cooldown slots (freestyle layout) and quick slots
    'BH': [1187, 478], 'M': [1249, 478], 'FB': [1311, 478], 'SS': [1373, 478],
    'BS': [1187, 568], 'FC': [1249, 568], 'BM': [1311, 568], 'GC': [1373, 568], 'BHc': [1311, 628],
    'HA': [1187, 688], 'EM': [1249, 688], 'SF': [1373, 688],
    'Mc': [1063, 777], 'CT': [1187, 777], 'RR': [1310, 777], 'DF': [1373, 777],
    'CTc': [1063, 837], 'DC': [1125, 837], 'MD': [1187, 837], 'SM': [1249, 837], 'CS': [1373, 837],
    'MC': [1993, 478], 'TC': [2054, 478], 'NS': [2054, 597], 'SC': [2147, 597], 'GG': [2054, 657],
    'DD': [2147, 687], 'BO': [2054, 718], 'TK': [2147, 777], 'CC': [2054, 777], 'BJ': [2054, 837],
    # Throwing Kick's gold frame (left edge): the icon's centre is black whether ready or not
    'TKf': [2129, 777, 2],
    # top icon of the buff column (Shadow Slash buff when it is up)
    'BUFF': [700, 800],
}


def main():
    a = sys.argv[1:]
    if len(a) < 3:
        sys.exit(__doc__)
    video, pts, out = a[:3]
    half = int(a[a.index('--half') + 1]) if '--half' in a else 8
    fps = float(a[a.index('--fps') + 1]) if '--fps' in a else 60.0
    points = POINTS_2026_12_18 if pts == 'builtin' else json.load(open(pts))
    names = list(points)
    n = len(names)
    chains = [f'[0:v]split={n}' + ''.join(f'[s{i}]' for i in range(n))]
    for i, k in enumerate(names):
        x, y, h = (points[k] + [half])[:3]
        chains.append(f'[s{i}]crop={2 * h}:{2 * h}:{x - h}:{y - h},scale=1:1:flags=area[p{i}]')
    chains.append(''.join(f'[p{i}]' for i in range(n)) + f'hstack=inputs={n},format=rgb24[o]')
    cmd = ['ffmpeg', '-v', 'error', '-i', video, '-filter_complex', ';'.join(chains),
           '-map', '[o]', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    size = 3 * n
    with open(out, 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['frame', 'time_s'] + [f'{k}_{c}' for k in names for c in 'rgb'])
        i = 0
        while True:
            b = p.stdout.read(size)
            if len(b) < size:
                break
            w.writerow([i, f'{i / fps:.4f}'] + list(b))
            i += 1
    p.wait()
    print(f'{i} frames, {n} points -> {out}')


if __name__ == '__main__':
    main()
