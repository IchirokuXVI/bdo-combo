"""Keyboard and mouse input log for timing skills in a recording (research only, Windows).

Two modes:

  record   Polls the state of a fixed list of keys and mouse buttons about every millisecond
           and writes one CSV row per press and per release, with the time since the start in
           milliseconds. Read-only: it uses GetAsyncKeyState, the same call keyboard overlay
           apps use, installs no hook and sends no input. Stop it with Ctrl+C in its window.
           Black Desert runs as administrator, so run this from an administrator terminal,
           or it sees no keys while the game has focus (checked 2026-12-16).

             python scripts/research/input_logger.py record inputs.csv [--seconds N]

  frames   Converts a log to video frames. At the start of the recording press the sync key
           (default R) three times; find the video time of the first press on the key overlay
           (the first frame R turns yellow) and pass it here. Every row gets the video time
           and the frame number at the given frame rate.

             python scripts/research/input_logger.py frames inputs.csv 12.350 [--key R] [--fps 60]
             -> inputs.frames.csv

Columns of the log: ms (since start, float), event (down/up), key, poll_gap_ms (time since the
previous poll; large values mean the logger was starved and the time can be late by that much).
Used for docs/research/ninja-succession/. Standard library only.
"""
import csv, ctypes, sys, time

# Key name -> Windows virtual-key code. Only these are polled.
KEYS = {'LMB': 0x01, 'RMB': 0x02, 'MMB': 0x04, 'MB4': 0x05, 'MB5': 0x06,
        'TAB': 0x09, 'ENTER': 0x0D, 'SHIFT': 0x10, 'CTRL': 0x11, 'ALT': 0x12,
        'ESC': 0x1B, 'SPACE': 0x20, 'CAPS': 0x14}
KEYS.update({c: ord(c) for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'})
KEYS.update({f'F{i}': 0x6F + i for i in range(1, 13)})
KEYS.update({'MINUS': 0xBD, 'EQUALS': 0xBB, 'TILDE': 0xC0})


def record(path, seconds=None):
    user32 = ctypes.windll.user32
    winmm = ctypes.windll.winmm
    get = user32.GetAsyncKeyState
    get.restype = ctypes.c_short
    names = list(KEYS)
    codes = [KEYS[n] for n in names]
    state = [False] * len(codes)
    winmm.timeBeginPeriod(1)  # 1 ms sleep resolution
    start = time.perf_counter()
    last = start
    worst = 0.0
    n = 0
    with open(path, 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['ms', 'event', 'key', 'poll_gap_ms'])
        w.writerow([0.0, 'start', time.strftime('%Y-%m-%dT%H:%M:%S'), 0.0])
        print(f'Recording to {path}. Press Ctrl+C here to stop.')
        try:
            while seconds is None or time.perf_counter() - start < seconds:
                now = time.perf_counter()
                gap = (now - last) * 1000
                worst = max(worst, gap)
                last = now
                ms = round((now - start) * 1000, 2)
                for i, c in enumerate(codes):
                    down = bool(get(c) & 0x8000)
                    if down != state[i]:
                        state[i] = down
                        w.writerow([ms, 'down' if down else 'up', names[i], round(gap, 2)])
                        n += 1
                        f.flush()
                time.sleep(0.001)
        except KeyboardInterrupt:
            pass
        finally:
            winmm.timeEndPeriod(1)
    print(f'Stopped. {n} events, longest gap between polls {worst:.1f} ms.')


def frames(path, sync_video_s, key='R', fps=60.0):
    rows = list(csv.DictReader(open(path, newline='')))
    downs = [r for r in rows if r['event'] == 'down' and r['key'] == key]
    if not downs:
        sys.exit(f'No press of the sync key {key} in {path}.')
    offset = sync_video_s - float(downs[0]['ms']) / 1000  # video time of log ms 0
    out = path.rsplit('.', 1)[0] + '.frames.csv'
    with open(out, 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['video_s', 'frame', 'event', 'key', 'poll_gap_ms'])
        for r in rows:
            if r['event'] not in ('down', 'up'):
                continue
            t = offset + float(r['ms']) / 1000
            w.writerow([f'{t:.4f}', round(t * fps), r['event'], r['key'], r['poll_gap_ms']])
    print(f'Wrote {out}. Sync: first {key} press = {sync_video_s} s in the video.')


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) >= 2 and a[0] == 'record':
        opt = dict(zip(a[2::2], a[3::2]))
        record(a[1], float(opt['--seconds']) if '--seconds' in opt else None)
    elif len(a) >= 3 and a[0] == 'frames':
        opt = dict(zip(a[3::2], a[4::2]))
        frames(a[1], float(a[2]), opt.get('--key', 'R'), float(opt.get('--fps', 60)))
    else:
        sys.exit(__doc__)
