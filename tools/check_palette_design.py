#!/usr/bin/env python3
"""Hard design checks for the visual-polish palette library.

Run: python3 tools/check_palette_design.py
Reads palettes.raw.json from tools/, and palettes.json and palette-index.md from
galascribe-visual-design/skills/visual-polish/references/. Prints one FAIL line per broken rule and exits 1, or exits 0.
Standard library only, Python 3.8 or later.
"""
import colorsys
import json
import math
import os
import re
import sys
from collections import Counter

HERE = os.path.dirname(os.path.realpath(__file__))
REF = os.path.join(HERE, "..", "galascribe-visual-design", "skills", "visual-polish", "references")
RAW = os.path.join(HERE, "palettes.raw.json")
HEX = re.compile(r"^#[0-9a-f]{6}$")
KEYS = ["bg", "surface", "ink", "muted", "accent", "accentInk"]
NEUTRALS = ["bg", "surface", "ink", "muted"]
TAGS = ["quiet", "warm", "cool", "bold", "earthy", "inky", "soft", "sharp"]
TRADES = ["saas", "devtool", "ai", "fintech", "law", "clinic", "wellness", "retail",
          "consumer-product", "hardware", "restaurant", "cafe", "bakery", "hotel",
          "wedding", "agency", "studio", "workshop", "game"]

DIRECTIONS = ["off-white-ground", "stone-oat", "celery", "pale-sage", "heritage-green",
              "deep-teal", "clay", "rose-plum", "powder-blue", "one-loud-accent", "brights",
              "designed-dark", "pastel-blend"]

# Thresholds
COUNT, LIGHT, DARK = 40, 26, 14
INK_MIN, MUTED_MIN, ACCENT_INK_MIN, FIELD_INK_MIN = 7.0, 4.5, 4.5, 4.5
ACCENT_TEXT, ACCENT_TEXT_MIN_COUNT, ACCENT_FLOOR = 4.5, 34, 3.0
SURFACE_MIN, SURFACE_MAX = 1.04, 1.25
MIN_CHROMA = 3          # max minus min channel (0 to 255) for each neutral
HUE_TOLERANCE = 35      # degrees from the accent hue or its complement
MAX_WHITE = 2
SECTOR_MIN = 2          # accents per 30 degree sector
TAG_MIN, TRADE_MIN = 5, 5
DUP_HUE, DUP_DELTA_E = 20, 5.0
DIRECTION_MIN = 2       # palettes per direction
# Gap rules (each counts palettes that satisfy the stated test)
HERITAGE_DARK_HUE, HERITAGE_ACCENT_HUE = (130, 160), (15, 50)   # dark green page, copper or tan accent
HERITAGE_LIGHT_ACCENT, TAN_BAND = (120, 160), (25, 50)          # deep green accent (L <= 32), tan band
BRIGHTS_MIN, BRIGHT_SAT, BRIGHT_HUE_GAP = 2, 70, 45            # two fields, sat >= 70, hues 45+ apart
PASTEL_MIN, PASTEL_L, PASTEL_C, PASTEL_HUE_GAP = 2, 86, 6, 45   # two pale fields, Lab L>=86, C>=6
CELERY_MIN, CELERY_HUE, CELERY_SAT, CELERY_L = 2, (75, 100), (35, 80), (25, 85)
STONE_MIN, STONE_HUE, STONE_C, STONE_L = 3, (28, 52), (2.5, 6.5), (84, 97)
FAR_DARK_MIN, FAR_HUE = 6, 60       # dark accents 60+ degrees from the page tint
DARK_BAND_MIN = 4


def rgb(h):
    return [int(h[i:i + 2], 16) for i in (1, 3, 5)]


def lum(h):
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (f(v / 255) for v in rgb(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


def hue(h):
    r, g, b = (v / 255 for v in rgb(h))
    return colorsys.rgb_to_hls(r, g, b)[0] * 360


def hue_gap(a, b):
    d = abs(a - b) % 360
    return min(d, 360 - d)


def chroma(h):
    v = rgb(h)
    return max(v) - min(v)


def hsl(h):
    r, g, b = (v / 255 for v in rgb(h))
    hh, ll, ss = colorsys.rgb_to_hls(r, g, b)
    return hh * 360, ss * 100, ll * 100


def in_range(v, lo_hi):
    return lo_hi[0] <= v <= lo_hi[1]


def lab(h):
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (f(v / 255) for v in rgb(h))
    x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047
    y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883
    t = lambda v: v ** (1 / 3) if v > 0.008856 else 7.787 * v + 16 / 116
    fx, fy, fz = t(x), t(y), t(z)
    return 116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)


def delta_e(a, b):
    return math.dist(lab(a), lab(b))


def read(name):
    with open(os.path.join(REF, name), encoding="utf-8") as f:
        return f.read()


def check():
    errs = []
    fail = errs.append
    try:
        with open(RAW, encoding="utf-8") as fh:
            raw = json.loads(fh.read())
    except (OSError, ValueError) as ex:
        return ["cannot read palettes.raw.json: %s" % ex], []
    if len(raw) != COUNT:
        fail("expected %d palettes, found %d" % (COUNT, len(raw)))
    ids = Counter(p.get("id") for p in raw)
    for k, n in ids.items():
        if n > 1:
            fail("duplicate id %s" % k)
    good = []
    for p in raw:
        pid = p.get("id", "?")
        if not re.match(r"^[a-z0-9]+(-[a-z0-9]+)*$", str(pid)):
            fail("%s: id is not kebab-case" % pid)
        bad = [k for k in KEYS if not HEX.match(str(p.get(k, "")))]
        flds = p.get("fields", [])
        bad += ["field%d.%s" % (i, k) for i, f in enumerate(flds) for k in ("bg", "ink")
                if not HEX.match(str(f.get(k, "")))]
        if bad:
            fail("%s: invalid 6-digit lower-case hex in %s" % (pid, ", ".join(bad)))
            continue
        if len(flds) > 2:
            fail("%s: more than 2 fields" % pid)
        if not 1 <= len(p.get("tags", [])) <= 2:
            fail("%s: needs 1 to 2 tags" % pid)
        if not 3 <= len(p.get("trades", [])) <= 6:
            fail("%s: needs 3 to 6 trades" % pid)
        for t in p.get("tags", []):
            if t not in TAGS:
                fail("%s: unknown tag %s" % (pid, t))
        for t in p.get("trades", []):
            if t not in TRADES:
                fail("%s: unknown trade %s" % (pid, t))
        if len(re.findall(r"[.!?](\s|$)", p.get("note", ""))) != 2:
            fail("%s: note must be two sentences" % pid)
        if not 2 <= len(p.get("name", "").split()) <= 3 and " and " not in p.get("name", ""):
            fail("%s: name must be two or three words" % pid)
        good.append(p)

    light = [p for p in good if lum(p["bg"]) >= 0.18]
    dark = [p for p in good if lum(p["bg"]) < 0.18]
    if len(light) != LIGHT or len(dark) != DARK:
        fail("expected %d light and %d dark, found %d and %d" % (LIGHT, DARK, len(light), len(dark)))
    for p in good:
        pid = p["id"]
        floors = [("ink on bg", p["ink"], p["bg"], INK_MIN),
                  ("ink on surface", p["ink"], p["surface"], INK_MIN),
                  ("muted on bg", p["muted"], p["bg"], MUTED_MIN),
                  ("accentInk on accent", p["accentInk"], p["accent"], ACCENT_INK_MIN)]
        floors += [("field %d ink on bg" % i, f["ink"], f["bg"], FIELD_INK_MIN)
                   for i, f in enumerate(p["fields"])]
        for name, a, b, lo in floors:
            r = ratio(a, b)
            if r < lo:
                fail("%s: %s is %.2f, below %s" % (pid, name, r, lo))
        r = ratio(p["accent"], p["bg"])
        if r < ACCENT_FLOOR:
            fail("%s: accent on bg is %.2f, below %s" % (pid, r, ACCENT_FLOOR))
        s = ratio(p["surface"], p["bg"])
        if not SURFACE_MIN <= s <= SURFACE_MAX:
            fail("%s: surface step is %.2f, outside %s to %s" % (pid, s, SURFACE_MIN, SURFACE_MAX))
        allc = [p[k] for k in KEYS] + [f[k] for f in p["fields"] for k in ("bg", "ink")]
        if "#000000" in allc:
            fail("%s: uses pure black" % pid)
        ah = hue(p["accent"])
        ok = False
        for target in (ah, (ah + 180) % 360):
            if all(chroma(p[k]) >= MIN_CHROMA and hue_gap(hue(p[k]), target) <= HUE_TOLERANCE
                   for k in NEUTRALS):
                ok = True
        if not ok:
            # Stone, heritage-green and dark palettes may take a free tint hue (a stone page
            # beside any accent, green-black beside copper). The four neutrals must still
            # share one hue: every one within HUE_TOLERANCE of the page hue.
            free = lum(p["bg"]) < 0.18 or any(d in ("stone-oat", "heritage-green")
                                              for d in p.get("directions", []))
            shared = all(chroma(p[k]) >= MIN_CHROMA and hue_gap(hue(p[k]), hue(p["bg"])) <= HUE_TOLERANCE
                         for k in NEUTRALS)
            ok = free and shared
        if not ok:
            fail("%s: neutrals need chroma >= %d and one hue within %d degrees of the accent "
                 "hue or its complement (dark, stone-oat and heritage-green palettes: any one shared hue)"
                 % (pid, MIN_CHROMA, HUE_TOLERANCE))
        if ("inky" in p["tags"]) != (p in dark):
            fail("%s: tag inky must be on dark palettes only, and on all of them" % pid)
    n_ok = sum(1 for p in good if ratio(p["accent"], p["bg"]) >= ACCENT_TEXT)
    if n_ok < ACCENT_TEXT_MIN_COUNT:
        fail("only %d accents reach %s on bg, need %d" % (n_ok, ACCENT_TEXT, ACCENT_TEXT_MIN_COUNT))
    whites = sum(1 for p in good if "#ffffff" in
                 [p[k] for k in KEYS] + [f[k] for f in p["fields"] for k in ("bg", "ink")])
    if whites > MAX_WHITE:
        fail("%d palettes use #ffffff, at most %d allowed" % (whites, MAX_WHITE))
    sectors = Counter(int(hue(p["accent"]) // 30) for p in good)
    for i in range(12):
        if sectors[i] < SECTOR_MIN:
            fail("hue sector %d to %d has %d accents, need %d" % (i * 30, i * 30 + 30, sectors[i], SECTOR_MIN))
    tags = Counter(t for p in good for t in p["tags"])
    for t in TAGS:
        if tags[t] < TAG_MIN:
            fail("tag %s is on %d palettes, need %d" % (t, tags[t], TAG_MIN))
    trades = Counter(t for p in good for t in p["trades"])
    for t in TRADES:
        if trades[t] < TRADE_MIN:
            fail("trade %s is on %d palettes, need %d" % (t, trades[t], TRADE_MIN))
    for i, a in enumerate(good):
        for b in good[i + 1:]:
            if hue_gap(hue(a["accent"]), hue(b["accent"])) < DUP_HUE \
                    and delta_e(a["bg"], b["bg"]) < DUP_DELTA_E:
                fail("%s and %s are near-duplicates (accents within %d degrees, backgrounds "
                     "within delta E %.0f)" % (a["id"], b["id"], DUP_HUE, DUP_DELTA_E))


    # directions: each slug must be true of the palette
    def lc(h):
        L_, a_, b_ = lab(h)
        return L_, math.hypot(a_, b_)

    def colours(p):
        return [p["accent"]] + [f["bg"] for f in p["fields"]]

    def is_dark(p):
        return lum(p["bg"]) < 0.18

    def tests(p):
        bgL, bgC = lc(p["bg"])
        bh, bs, bl = hsl(p["bg"])
        ah, as_, al = hsl(p["accent"])
        fl = [(hsl(f["bg"]), lc(f["bg"])) for f in p["fields"]]
        t = {}
        t["off-white-ground"] = not is_dark(p) and bgL >= 95.5 and bgC <= 4.5
        t["stone-oat"] = (not is_dark(p) and in_range(bh, STONE_HUE) and in_range(bgC, STONE_C)
                          and in_range(bgL, STONE_L))
        t["celery"] = any(in_range(h_, CELERY_HUE) and in_range(s_, CELERY_SAT) and in_range(l_, CELERY_L)
                          for h_, s_, l_ in [hsl(c) for c in colours(p)])
        t["pale-sage"] = any(in_range(h_, (100, 150)) and s_ <= 40 and l_ >= 85
                             for h_, s_, l_ in [hsl(p["bg"])] + [f[0] for f in fl])
        t["heritage-green"] = (
            (is_dark(p) and in_range(bh, HERITAGE_DARK_HUE) and in_range(ah, HERITAGE_ACCENT_HUE))
            or (not is_dark(p) and in_range(ah, HERITAGE_LIGHT_ACCENT) and al <= 32
                and any(in_range(f[0][0], TAN_BAND) and 60 <= f[0][2] <= 85 for f in fl)))
        t["deep-teal"] = (in_range(bh, (170, 200)) and is_dark(p)) or \
            (in_range(ah, (170, 200)) and al <= 40) or \
            any(in_range(f[0][0], (170, 200)) and f[0][2] <= 40 for f in fl)
        t["clay"] = in_range(ah, (10, 30)) and in_range(as_, (35, 80)) and in_range(al, (30, 70))
        t["rose-plum"] = (in_range(ah, (300, 360)) and as_ <= 80 and al <= 60) or \
            (is_dark(p) and in_range(bh, (300, 360)))
        t["powder-blue"] = (in_range(ah, (205, 230)) and as_ >= 65) or \
            any(in_range(h_, (205, 230)) and l_ >= 88 for h_, s_, l_ in [hsl(p["bg"])] + [f[0] for f in fl])
        t["one-loud-accent"] = as_ >= 78 and bgC <= 12
        t["brights"] = (not is_dark(p) and len(p["fields"]) == 2 and
                        all(f[0][1] >= BRIGHT_SAT for f in fl) and
                        hue_gap(fl[0][0][0], fl[1][0][0]) >= BRIGHT_HUE_GAP and
                        all(hue_gap(f[0][0], ah) >= BRIGHT_HUE_GAP for f in fl))
        t["designed-dark"] = is_dark(p) and 2.5 <= bgL <= 14
        t["pastel-blend"] = (not is_dark(p) and bgL >= 95 and bgC <= 6.5 and len(p["fields"]) == 2 and
                             all(f[1][0] >= PASTEL_L and f[1][1] >= PASTEL_C for f in fl) and
                             hue_gap(fl[0][0][0], fl[1][0][0]) >= PASTEL_HUE_GAP)
        return t

    dircount = Counter()
    for p in good:
        pid = p["id"]
        d = p.get("directions")
        if not isinstance(d, list) or not 1 <= len(d) <= 2 or len(set(d)) != len(d):
            fail("%s: directions must be a list of 1 or 2 different slugs" % pid)
            continue
        t = tests(p)
        for slug in d:
            if slug not in DIRECTIONS:
                fail("%s: unknown direction %s" % (pid, slug))
            elif not t[slug]:
                fail("%s: does not actually follow direction %s" % (pid, slug))
            dircount[slug] += 1
    for slug in DIRECTIONS:
        if dircount[slug] < DIRECTION_MIN:
            fail("direction %s is on %d palettes, need %d" % (slug, dircount[slug], DIRECTION_MIN))

    # gap rules, counted from the colours themselves (not from the tags)
    allt = [(p, tests(p)) for p in good]
    n = sum(1 for p, t in allt if is_dark(p) and in_range(hsl(p["bg"])[0], HERITAGE_DARK_HUE)
            and in_range(hsl(p["accent"])[0], HERITAGE_ACCENT_HUE))
    if n < 1:
        fail("need a dark deep-green page (hue %d to %d) with a copper or tan accent" % HERITAGE_DARK_HUE)
    if not any(not is_dark(p) and t["heritage-green"] for p, t in allt):
        fail("need a light palette with deep green accent beside a tan band")
    for name, mn in (("brights", BRIGHTS_MIN), ("pastel-blend", PASTEL_MIN), ("celery", CELERY_MIN),
                     ("stone-oat", STONE_MIN)):
        n = sum(1 for p, t in allt if t[name])
        if n < mn:
            fail("only %d palettes pass the %s test, need %d" % (n, name, mn))
    for p, t in allt:
        if t["brights"]:
            for f in p["fields"]:
                if ratio(f["ink"], f["bg"]) < 4.5:
                    fail("%s: bright field ink is below 4.5" % p["id"])
    darks = [p for p in good if is_dark(p)]
    far = sum(1 for p in darks if hue_gap(hue(p["accent"]), hue(p["bg"])) >= FAR_HUE)
    bands = sum(1 for p in darks if p["fields"])
    if far < FAR_DARK_MIN:
        fail("only %d dark palettes have an accent %d+ degrees from the page tint, need %d"
             % (far, FAR_HUE, FAR_DARK_MIN))
    if bands < DARK_BAND_MIN:
        fail("only %d dark palettes have a fields band, need %d" % (bands, DARK_BAND_MIN))
    for p in darks:
        if chroma(p["bg"]) < MIN_CHROMA:
            fail("%s: dark page is not tinted" % p["id"])
    last_far, last_bands = far, bands

    # sync with built files
    sys.path.insert(0, HERE)
    try:
        import build_palettes
        import pick_palette
        built = [build_palettes.build(p) for p in raw]
        have = json.loads(read("palettes.json"))
        if have != built:
            fail("palettes.json is out of sync with palettes.raw.json; run build_palettes.py")
        if read("palette-index.md") != pick_palette.build_index(have):
            fail("palette-index.md is out of sync; run pick_palette.py --write-index")
    except Exception as ex:  # noqa: BLE001
        fail("sync check could not run: %s" % ex)
    return errs, good


def main():
    errs, good = check()
    for e in errs:
        print("FAIL", e)
    if good:
        n = sum(1 for p in good if ratio(p["accent"], p["bg"]) >= ACCENT_TEXT)
        sec = Counter(int(hue(p["accent"]) // 30) for p in good)
        print("accent 4.5 or more: %d, between 3 and 4.5: %d" % (n, len(good) - n))
        dk = [p for p in good if lum(p["bg"]) < 0.18]
        print("dark far-hue accents: %d, dark with band: %d" % (
            sum(1 for p in dk if hue_gap(hue(p["accent"]), hue(p["bg"])) >= FAR_HUE),
            sum(1 for p in dk if p["fields"])))
        dc = Counter(d for p in good for d in p.get("directions", []))
        print("directions:", " ".join("%s:%d" % (d, dc[d]) for d in DIRECTIONS))
        print("sectors:", " ".join("%d:%d" % (i * 30, sec[i]) for i in range(12)))
    print("%d problems" % len(errs))
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
