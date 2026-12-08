#!/usr/bin/env python3
"""Build references/palettes.json from a raw palette list.

Usage: build_palettes.py [RAW_JSON [OUT_JSON]]
Defaults: references/palettes.raw.json in, references/palettes.json out.
Adds mode, contrast and accentUse to each palette. Standard library only.
After it, run pick_palette.py --write-index, then check_palette_design.py.
"""
import json
import os
import sys


def lum(h):
    h = h.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def ratio(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return round((x + 0.05) / (y + 0.05), 2)


def build(p):
    q = dict(p)
    q.setdefault("fields", [])
    q["mode"] = "dark" if lum(q["bg"]) < 0.18 else "light"
    q["contrast"] = {
        "ink_bg": ratio(q["ink"], q["bg"]),
        "muted_bg": ratio(q["muted"], q["bg"]),
        "ink_surface": ratio(q["ink"], q["surface"]),
        "accentInk_accent": ratio(q["accentInk"], q["accent"]),
        "accent_bg": ratio(q["accent"], q["bg"]),
        "fields": [ratio(f["ink"], f["bg"]) for f in q["fields"]],
    }
    a = q["contrast"]["accent_bg"]
    q["accentUse"] = "text" if a >= 4.5 else "large-and-ui" if a >= 3 else "fill-only"
    return q


if __name__ == "__main__":
    refs = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "references")
    src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(refs, "palettes.raw.json")
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(refs, "palettes.json")
    with open(src) as f:
        raw = json.load(f)
    with open(out, "w") as f:
        json.dump([build(p) for p in raw], f, indent=1)
        f.write("\n")
    print("wrote", len(raw), "palettes to", out)
