"""Build scripts/research/bdo-layout-manager.html from bdo-layout-manager.src.html.

What it is for: research. The page must be one self-contained file (it is also
published as a claude.ai artifact, which loads no files from the repo), so this
embeds the skill icons (docs/research/ui-layout/icons/*.webp) and the default
Ninja screenshot as data URIs, and the built-in layouts (BUILTIN): every layout of
docs/research/ui-layout/layouts.json with its first link, the linked combo from
footage-combos.json and its timeline computed by ui_layout_timeline.py at build time
(a layout with no link, such as the freestyle one, has no combo and no Play).

The screenshot is docs/research/ui-layout/screenshots/3440x1440.webp, the one
the app ships for that resolution (specs/app-screens.md, "Screenshots to take").
The first screenshot, backdrop.jpg, was removed on 2026-12-22: it showed the
chat and other players' names (decision 0045).

How to run (standard library only), from the repository root:
    python scripts/research/build_layout_manager.py
"""
import base64
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import research_data as D  # noqa: E402
import ui_layout_timeline as U  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, "scripts", "research", "bdo-layout-manager.src.html")
OUT = os.path.join(ROOT, "scripts", "research", "bdo-layout-manager.html")
ICONS = os.path.join(ROOT, "docs", "research", "ui-layout", "icons")
BG = os.path.join(ROOT, "docs", "research", "ui-layout", "screenshots", "3440x1440.webp")


def data_uri(path):
    mime = "image/jpeg" if path.endswith(".jpg") else "image/webp"
    with open(path, "rb") as fh:
        return f"data:{mime};base64," + base64.b64encode(fh.read()).decode("ascii")


def builtin():
    """BUILTIN for the page: one entry per layout, with its first link."""
    out = []
    for lay in D.layouts_file()['layouts']:
        links = D.links(layout_id=lay['id'])
        if len(links) > 1:
            print(f"{lay['id']}: {len(links)} links, the page shows the first ({links[0]['combo']})")
        k = links[0] if links else None
        steps = k.get('steps', {}) if k else {}
        slot = lambda kind: [[s['slot'], s['skill'], s['dx'], s['dy']] + ([steps[f"{kind}{s['slot']}"]] if f"{kind}{s['slot']}" in steps else [])
                             for s in lay[kind]]
        entry = {'id': lay['id'], 'name': lay['name'], 'combo': None, 'ctx': lay.get('inputs', {}), 'tl': None,
                 'cd': slot('cd'), 'qs': slot('qs')}
        if k:  # a layout with no link has no combo to play: the page shows it without Play
            cls, cid = D.split_ref(k['combo'])
            tl = U.timeline(cid)
            entry.update({'combo': cid, 'ctx': k.get('inputs', {}),
                          'tl': {'loop': D.combo(cid, cls)['kind'] == 'loop', 'loop_s': tl['loop_s'],
                                 'steps': [[D.slot_skill(st['skill'], cls), st['start_s']] for st in tl['steps']]}})
        out.append(entry)
    return out


def main():
    found = D.problems()
    if found:
        raise SystemExit("Data files have problems (python scripts/research/research_data.py):\n" + "\n".join(found))
    with open(SRC, encoding="utf-8") as fh:
        page = fh.read()
    icons = {f[:-5]: data_uri(os.path.join(ICONS, f)) for f in sorted(os.listdir(ICONS)) if f.endswith(".webp")}
    for marker in ("__ICONS__", "'__BG__'", "__BUILTIN__"):
        if page.count(marker) != 1:
            raise SystemExit(f"{marker} must appear once in the source")
    page = page.replace("__ICONS__", json.dumps(icons, separators=(",", ":")))
    page = page.replace("'__BG__'", "'" + data_uri(BG) + "'")
    bi = builtin()
    page = page.replace("__BUILTIN__", json.dumps(bi, separators=(",", ":")))
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(page)
    print(f"{OUT}: {len(page)} characters, {len(icons)} icons, {len(bi)} built-in layouts")


if __name__ == "__main__":
    main()
