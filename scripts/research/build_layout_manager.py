"""Build scripts/research/bdo-layout-manager.html from bdo-layout-manager.src.html.

What it is for: research. The page must be one self-contained file (it is also
published as a claude.ai artifact, which loads no files from the repo), so this
embeds the skill icons (docs/research/ui-layout/icons/*.webp) and the default
Ninja screenshot as data URIs.

The screenshot is docs/research/ui-layout/backdrop.jpg: the user's full-size
backdrop.png (3439 x 1439) saved as JPEG quality 90 with Windows' built-in
System.Drawing (PowerShell: Image.FromFile, then Save with the JPEG encoder and
an EncoderParameter Quality = 90), 1.4 MB instead of 9.5 MB.

How to run (standard library only), from the repository root:
    python scripts/research/build_layout_manager.py
"""
import base64
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, "scripts", "research", "bdo-layout-manager.src.html")
OUT = os.path.join(ROOT, "scripts", "research", "bdo-layout-manager.html")
ICONS = os.path.join(ROOT, "docs", "research", "ui-layout", "icons")
BG = os.path.join(ROOT, "docs", "research", "ui-layout", "backdrop.jpg")


def data_uri(path):
    mime = "image/jpeg" if path.endswith(".jpg") else "image/webp"
    with open(path, "rb") as fh:
        return f"data:{mime};base64," + base64.b64encode(fh.read()).decode("ascii")


def main():
    with open(SRC, encoding="utf-8") as fh:
        page = fh.read()
    icons = {f[:-5]: data_uri(os.path.join(ICONS, f)) for f in sorted(os.listdir(ICONS)) if f.endswith(".webp")}
    for marker in ("__ICONS__", "'__BG__'"):
        if page.count(marker) != 1:
            raise SystemExit(f"{marker} must appear once in the source")
    page = page.replace("__ICONS__", json.dumps(icons, separators=(",", ":")))
    page = page.replace("'__BG__'", "'" + data_uri(BG) + "'")
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(page)
    print(f"{OUT}: {len(page)} characters, {len(icons)} icons")


if __name__ == "__main__":
    main()
