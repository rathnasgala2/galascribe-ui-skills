"""Tests for skills/showpiece-effects/scripts/find_effect.py and effects.json.

Run: python3 -m unittest discover -s tests -p 'test_*.py'
Search cases state the answer first, read from the catalogue, then check the ranking.
"""
import json
import os
import subprocess
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT_DIR = os.path.join(ROOT, "skills", "showpiece-effects", "scripts")
SCRIPT = os.path.join(SCRIPT_DIR, "find_effect.py")
sys.path.insert(0, SCRIPT_DIR)
import find_effect as fe  # noqa: E402

ENTRIES = fe.load()
BY_ID = {e["id"]: e for e in ENTRIES}


def run(*args):
    p = subprocess.run([sys.executable, SCRIPT] + list(args), capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


def ranked(query, *extra, count=10):
    """Ids in the order the CLI prints them."""
    code, out, err = run("--query", query, "--count", str(count), *extra)
    assert code == 0, err
    return [ln.split(" | ")[0] for ln in out.splitlines()
            if ln and not ln.startswith((" ", "(", "no "))]


# (query, ids; the first must be ranked within top N)
FIRST = [
    ("rotate a product", ["turntable-viewer"]),
    ("text scramble", ["text-scramble"]),
    ("typewriter", ["typewriter-reveal"]),
    ("before after", ["before-after-slider"]),
    ("magnetic button", ["magnetic-button"]),
    ("infinite marquee", ["infinite-marquee"]),
    ("film grain", ["film-grain"]),
    ("scroll progress bar", ["scroll-progress-indicator"]),
    ("mouse trail", ["cursor-trail"]),
    ("video scrub", ["video-scrub"]),
    ("split flap board", ["split-flap-board"]),
    ("sound toggle", ["sound-toggle"]),
    ("ink smoke transition", ["ink-bleed-reveal"]),
]
TOP3 = [
    ("cursor follow", ["blob-cursor", "lag-ring-cursor", "cursor-trail"]),
    ("tilt card pointer", ["pointer-tilt-card"]),
    ("count up number", ["count-up-ring", "count-odometer"]),
    ("parallax", ["parallax-layers", "parallax-image-window"]),
    ("glitch text", ["glitch-text-flash"]),
    ("cursor spotlight", ["reveal-spotlight-mask"]),
    ("flip card", ["card-flip"]),
    ("page peel", ["corner-peel"]),
    ("map pan zoom", ["explorable-canvas"]),
    ("loading spinner", ["wireframe-orbit-loader"]),
    ("magnify photo", ["magnifier-loupe"]),
    ("sticky navigation dock", ["floating-dock"]),
    ("dots connect lines", ["constellation-lines"]),
    ("3d device mockup", ["floating-device-mockup"]),
    ("heading stretch", ["type-tilt-stretch"]),
    ("hover video preview", ["hover-video-preview"]),
    ("liquid image distortion", ["liquid-distortion"]),
]


class SearchCases(unittest.TestCase):
    def test_first_place(self):
        for q, ids in FIRST:
            with self.subTest(query=q):
                self.assertIn(ranked(q)[0], ids)

    def test_top_three(self):
        for q, ids in TOP3:
            with self.subTest(query=q):
                self.assertTrue(set(ranked(q)[:3]) & set(ids), (q, ranked(q)[:3]))

    def test_case_count(self):
        self.assertGreaterEqual(len(FIRST) + len(TOP3), 20)

    def test_last_word_names_the_kind_of_effect(self):
        # "image reveal" asks for a reveal of an image, not any effect with "image" in its name
        first = ranked("image reveal")[0]
        self.assertIn(first, ["slatted-blind-reveal", "pixel-hover-reveal"])
        self.assertIn("reveal", BY_ID[first]["name"].lower())

    def test_product_rotate_not_colour_morph(self):
        top = ranked("product rotate")
        self.assertEqual(top[0], "turntable-viewer")
        self.assertNotEqual(top[0], "product-color-morph")


class Ranking(unittest.TestCase):
    def test_word_forms_match(self):
        s = fe.stem
        for group in (["rotate", "rotates", "rotating", "rotated", "rotation"],
                      ["reveal", "reveals", "revealing", "revealed"],
                      ["blur", "blurred", "blurring"],
                      ["scroll", "scrolling", "scrolls"]):
            self.assertEqual(len({s(w) for w in group}), 1, group)
        self.assertNotEqual(s("text"), s("texture"))
        self.assertNotEqual(s("spin"), s("spine"))

    def test_word_form_queries_agree(self):
        self.assertEqual(ranked("rotating product")[:3], ranked("rotate product")[:3])
        self.assertEqual(ranked("blurred")[0:1], ranked("blur")[0:1])
        self.assertIn("rack-focus-scroll", ranked("blurred", count=5))

    def test_synonyms(self):
        self.assertGreaterEqual(
            len(set(ranked("mouse follow")[:5]) & set(ranked("cursor follow")[:5])), 3)
        self.assertEqual(ranked("pointer trail")[0], "cursor-trail")
        self.assertEqual(ranked("spin product")[0], "turntable-viewer")
        self.assertIn("wireframe-xray", ranked("picture wireframe", count=3))
        self.assertIn("morphing-blob", ranked("background blob", count=3))

    def test_all_words_beat_some(self):
        q = "product rotate"
        ws, terms = fe.query_terms(q)
        both = {e["id"] for e in ENTRIES if fe.score_query(e, ws, terms)[0] == 2}
        some = {e["id"] for e in ENTRIES if fe.score_query(e, ws, terms)[0] == 1}
        self.assertTrue(both and some)
        order = ranked(q, count=200)
        last_both = max(order.index(i) for i in both)
        first_some = min(order.index(i) for i in some)
        self.assertLess(last_both, first_some)

    def test_strong_field_beats_weak(self):
        # "marquee" is in the name of two entries; they must come before summary-only mentions.
        top2 = set(ranked("marquee")[:2])
        self.assertEqual(top2, {"infinite-marquee", "scroll-speed-marquee"})

    def test_phrase_in_name_beats_scattered(self):
        order = ranked("scroll progress", count=5)
        self.assertEqual(order[0], "scroll-progress-indicator")

    def test_partial_fallback_says_so(self):
        code, out, _ = run("--query", "zzzunknown rotate")
        self.assertEqual(code, 0)
        self.assertIn("no effect matches every word", out.splitlines()[0])
        code, out, _ = run("--query", "zzzunknown qqqnothing")
        self.assertIn("no matches", out)

    def test_no_fallback_note_when_all_match(self):
        _, out, _ = run("--query", "product rotate")
        self.assertNotIn("no effect matches every word", out)

    def test_query_with_filters(self):
        _, out, _ = run("--query", "image", "--group", "typography", "--count", "50")
        self.assertNotIn("no matches", out)
        for e in ranked("cursor", "--max-cost", "css", "--exclude-risk", "performance", count=50):
            x = BY_ID[e]
            self.assertEqual(x["cost"], "css")
            self.assertNotIn("performance", x["risk"])
        ids = ranked("rotate", "--fit", "ecommerce", "--role", "signature", count=50)
        self.assertIn("turntable-viewer", ids)
        for i in ids:
            self.assertIn("ecommerce", BY_ID[i]["fits"])
            self.assertEqual(BY_ID[i]["role"], "signature")
        self.assertEqual(ranked("product rotate", "--fit", "ecommerce")[0], "turntable-viewer")

    def test_deterministic(self):
        for args in (["--query", "text reveal"], ["--query", "zzz rotate"],
                     ["--fit", "portfolio", "--count", "8"]):
            self.assertEqual(run(*args), run(*args))


class FitTargets(unittest.TestCase):
    def test_one_to_four_fits(self):
        for e in ENTRIES:
            self.assertTrue(1 <= len(e["fits"]) <= 4, e["id"])
            self.assertEqual(len(e["fits"]), len(set(e["fits"])), e["id"])

    def test_no_fit_on_more_than_40_percent(self):
        for f in fe.FITS:
            n = sum(1 for e in ENTRIES if f in e["fits"])
            self.assertLessEqual(n, 0.4 * len(ENTRIES), f)

    def test_every_fit_has_12_entries(self):
        for f in fe.FITS:
            self.assertGreaterEqual(sum(1 for e in ENTRIES if f in e["fits"]), 12, f)

    def test_every_fit_has_signature_and_cheap(self):
        for f in fe.FITS:
            es = [e for e in ENTRIES if f in e["fits"]]
            self.assertGreaterEqual(sum(e["role"] == "signature" for e in es), 2, f)
            self.assertGreaterEqual(sum(e["cost"] in ("css", "js") for e in es), 5, f)


class Cli(unittest.TestCase):
    def test_check_passes(self):
        code, out, _ = run("--check")
        self.assertEqual(code, 0)
        self.assertTrue(out.startswith("OK"))

    def test_every_option_runs(self):
        cases = [
            ["--list"], ["--id", "before-after-slider"], ["--fit", "portfolio"],
            ["--group", "scroll"], ["--cost", "css"], ["--max-cost", "js"],
            ["--role", "signature"], ["--max-weight", "2"],
            ["--exclude-risk", "performance"], ["--touch-safe"],
            ["--query", "scroll text", "--count", "3"], ["--count", "2"],
            ["--fit", "game", "--group", "cursor-hover", "--max-cost", "canvas",
             "--touch-safe", "--query", "particles"],
        ]
        for args in cases:
            with self.subTest(args=args):
                code, out, err = run(*args)
                self.assertEqual(code, 0, err)
                self.assertTrue(out.strip())

    def test_bad_values_rejected(self):
        self.assertEqual(run("--fit", "nope")[0], 2)
        self.assertEqual(run("--id", "nope")[0], 1)

    def test_output_format(self):
        _, out, _ = run("--query", "marquee", "--count", "2")
        lines = out.splitlines()
        self.assertRegex(lines[0], r"^[a-z0-9-]+ \| [a-z-]+ \| \w+ \| \w+ \| w\d \| ")
        self.assertTrue(lines[1].startswith("    ") and lines[2].startswith("    touch: "))
        self.assertRegex(lines[-1], r"^\(2 shown of \d+ matches\)$")


if __name__ == "__main__":
    unittest.main()
