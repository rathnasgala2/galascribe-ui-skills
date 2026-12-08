"""Portability tests for the two data-backed skills.

Run: python3 -m unittest discover -s tests -p 'test_*.py'
"""
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILLS = os.path.join(ROOT, "skills")

SPECS = {
    "visual-polish": {
        "script": "pick_palette.py", "data": "palettes.json", "index": "palette-index.md",
        "args": ["--trade", "bakery", "--mode", "light"], "id_args": ["--id"],
        "module": "pick_palette",
    },
    "showpiece-effects": {
        "script": "find_effect.py", "data": "effects.json", "index": "effects-index.md",
        "args": ["--fit", "portfolio", "--count", "2"], "id_args": ["--id"],
        "module": "find_effect",
    },
}


def skill_dir(name):
    return os.path.join(SKILLS, name)


def run(script, args, cwd):
    p = subprocess.run([sys.executable, script] + args, cwd=cwd,
                       stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True)
    return p.returncode, p.stdout, p.stderr


def load_module(name):
    import importlib.util
    spec = SPECS[name]
    path = os.path.join(skill_dir(name), "scripts", spec["script"])
    m = importlib.util.spec_from_file_location(spec["module"], path)
    mod = importlib.util.module_from_spec(m)
    m.loader.exec_module(mod)
    return mod


def json_ids(name):
    spec = SPECS[name]
    with open(os.path.join(skill_dir(name), "references", spec["data"]), encoding="utf-8") as f:
        return [e["id"] for e in json.load(f)]


def index_lines(name):
    spec = SPECS[name]
    path = os.path.join(skill_dir(name), "references", spec["index"])
    with open(path, encoding="utf-8") as f:
        return f.read().split("\n")


def index_ids(name):
    ids = []
    for line in index_lines(name):
        if " | " in line and not line.startswith(("#", "One line", "accentUse", "touch-safe")):
            ids.append(line.split(" | ")[0])
    return ids


class RunsAnywhere(unittest.TestCase):
    def check_all(self, name, base, cwd):
        spec = SPECS[name]
        script = os.path.join(base, "scripts", spec["script"])
        code, out, err = run(script, spec["args"], cwd)
        self.assertEqual(code, 0, err)
        self.assertTrue(out.strip())
        code, out, err = run(script, ["--check"], cwd)
        self.assertEqual(code, 0, out + err)
        first = json_ids(name)[0]
        code, out, err = run(script, spec["id_args"] + [first], cwd)
        self.assertEqual(code, 0, err)
        self.assertIn(first, out)

    def test_other_working_directories(self):
        for name in SPECS:
            for cwd in (tempfile.gettempdir(), os.path.expanduser("~"), "/"):
                with self.subTest(skill=name, cwd=cwd):
                    self.check_all(name, skill_dir(name), cwd)

    def test_copy_under_path_with_space(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name in SPECS:
                dest = os.path.join(tmp, "my plugins", "skill " + name)
                shutil.copytree(skill_dir(name), dest, ignore=shutil.ignore_patterns("__pycache__"))
                with self.subTest(skill=name):
                    self.check_all(name, dest, tmp)

    def test_symlinked_path(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name in SPECS:
                link = os.path.join(tmp, "link to " + name)
                os.symlink(skill_dir(name), link)
                with self.subTest(skill=name, what="folder link"):
                    self.check_all(name, link, tmp)
                file_link = os.path.join(tmp, "file-link-" + SPECS[name]["script"])
                os.symlink(os.path.join(skill_dir(name), "scripts", SPECS[name]["script"]), file_link)
                with self.subTest(skill=name, what="script link"):
                    code, out, err = run(file_link, SPECS[name]["args"], tmp)
                    self.assertEqual(code, 0, err)

    def test_missing_data_file_exits_2_with_one_line(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name in SPECS:
                dest = os.path.join(tmp, name)
                shutil.copytree(skill_dir(name), dest, ignore=shutil.ignore_patterns("__pycache__"))
                os.remove(os.path.join(dest, "references", SPECS[name]["data"]))
                with self.subTest(skill=name):
                    code, out, err = run(os.path.join(dest, "scripts", SPECS[name]["script"]),
                                         SPECS[name]["args"], tmp)
                    self.assertEqual(code, 2)
                    self.assertEqual(len(err.strip().split("\n")), 1, err)
                    self.assertTrue(err.startswith("error:"), err)

    def test_unreadable_data_file_exits_2(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name in SPECS:
                dest = os.path.join(tmp, name)
                shutil.copytree(skill_dir(name), dest, ignore=shutil.ignore_patterns("__pycache__"))
                with open(os.path.join(dest, "references", SPECS[name]["data"]), "w") as f:
                    f.write("{not json")
                with self.subTest(skill=name):
                    code, out, err = run(os.path.join(dest, "scripts", SPECS[name]["script"]),
                                         ["--check"], tmp)
                    self.assertEqual(code, 2)
                    self.assertEqual(len(err.strip().split("\n")), 1, err)


class Indexes(unittest.TestCase):
    def test_in_sync_with_json(self):
        for name, spec in SPECS.items():
            with self.subTest(skill=name):
                mod = load_module(name)
                with open(os.path.join(skill_dir(name), "references", spec["data"]), encoding="utf-8") as f:
                    data = json.load(f)
                with open(os.path.join(skill_dir(name), "references", spec["index"]), encoding="utf-8") as f:
                    have = f.read()
                self.assertEqual(have, mod.build_index(data))

    def test_check_fails_when_index_is_stale(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name, spec in SPECS.items():
                dest = os.path.join(tmp, name)
                shutil.copytree(skill_dir(name), dest, ignore=shutil.ignore_patterns("__pycache__"))
                with open(os.path.join(dest, "references", spec["index"]), "a", encoding="utf-8") as f:
                    f.write("stale line\n")
                with self.subTest(skill=name):
                    code, out, err = run(os.path.join(dest, "scripts", spec["script"]), ["--check"], tmp)
                    self.assertEqual(code, 1, out + err)
                    self.assertIn("out of date", out)
                    code, out, err = run(os.path.join(dest, "scripts", spec["script"]), ["--write-index"], tmp)
                    self.assertEqual(code, 0, err)
                    code, out, err = run(os.path.join(dest, "scripts", spec["script"]), ["--check"], tmp)
                    self.assertEqual(code, 0, out + err)

    def test_ids_match_both_ways(self):
        for name in SPECS:
            with self.subTest(skill=name):
                j, i = json_ids(name), index_ids(name)
                self.assertEqual(len(i), len(set(i)), "duplicate id in index")
                self.assertEqual(set(j), set(i))
                self.assertEqual(len(j), len(i))

    def test_size_limits(self):
        for name, spec in SPECS.items():
            with self.subTest(skill=name):
                path = os.path.join(skill_dir(name), "references", spec["index"])
                self.assertLess(len(index_lines(name)), 200)
                self.assertLess(os.path.getsize(path), 20 * 1024)

    def test_effects_index_has_a_heading_per_group(self):
        mod = load_module("showpiece-effects")
        text = "\n".join(index_lines("showpiece-effects"))
        for g in mod.GROUPS:
            self.assertRegex(text, r"(?m)^## %s \(\d+\)$" % re.escape(g))


class Instructions(unittest.TestCase):
    def test_no_bare_relative_script_commands(self):
        files = glob.glob(os.path.join(SKILLS, "*", "**", "*.md"), recursive=True)
        self.assertTrue(files)
        bad = []
        for path in files:
            with open(path, encoding="utf-8") as f:
                for n, line in enumerate(f, 1):
                    if re.search(r"python3?\s+(\./)?scripts/", line):
                        bad.append("%s:%d" % (os.path.relpath(path, ROOT), n))
        self.assertEqual(bad, [])

    def test_instructions_carry_the_full_path_pattern(self):
        for name in SPECS:
            with open(os.path.join(skill_dir(name), "SKILL.md"), encoding="utf-8") as f:
                text = f.read()
            with self.subTest(skill=name):
                self.assertIn('SKILL_DIR="/absolute/path/to/this/skill"', text)
                self.assertIn('python3 "$SKILL_DIR/scripts/%s"' % SPECS[name]["script"], text)
                self.assertIn("Do not rely on the current directory", text)
                self.assertIn(SPECS[name]["index"], text)
                self.assertNotIn("CLAUDE_PLUGIN_ROOT", text)
                self.assertNotRegex(text, r"python3 [^\n]*<[a-z-]+>")

    def test_documented_fallback_reads_one_entry(self):
        """Search the JSON for the id line, read that object's lines, as the instructions say."""
        for name, spec in SPECS.items():
            with self.subTest(skill=name):
                ids = index_ids(name)
                target = ids[len(ids) // 2]
                with open(os.path.join(skill_dir(name), "references", spec["data"]), encoding="utf-8") as f:
                    lines = f.read().split("\n")
                needle = '"id": "%s"' % target
                hits = [n for n, l in enumerate(lines) if needle in l]
                self.assertEqual(len(hits), 1)
                start = hits[0]
                end = start
                while not lines[end].startswith(" }"):
                    end += 1
                entry = json.loads("{" + "\n".join(lines[start:end]).rstrip(",") + "\n}")
                self.assertEqual(entry["id"], target)
                self.assertLessEqual(end - start, 65)
                self.assertLess(end - start, len(lines) / 2)


class Python38Syntax(unittest.TestCase):
    def test_scripts_parse_as_python_38(self):
        import ast
        for name, spec in SPECS.items():
            path = os.path.join(skill_dir(name), "scripts", spec["script"])
            with open(path, encoding="utf-8") as f:
                src = f.read()
            with self.subTest(script=spec["script"]):
                try:
                    ast.parse(src, filename=path, feature_version=(3, 8))
                except TypeError:
                    self.skipTest("ast feature_version unsupported")
                self.assertNotRegex(src, r"(?m)^\s*match\s+\w+:")
                self.assertNotRegex(src, r"\b(str|int|list|dict)\s*\|\s*None")


if __name__ == "__main__":
    unittest.main()
