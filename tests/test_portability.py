"""Portability and plugin-shape tests for the tools and the plugin data.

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
PLUGINS = sorted(d for d in glob.glob(os.path.join(ROOT, "galascribe-*")) if os.path.isdir(d))
TEXT_LIMIT = 263000  # showpiece-effects (263 KB) passed the review; test_directory_policy holds the others to 255000
TOOLS = os.path.join(ROOT, "tools")

SPECS = {
    "visual-polish": {
        "script": "pick_palette.py", "data": "palettes.json", "index": "palette-index.md",
        "args": ["--trade", "bakery", "--mode", "light"], "module": "pick_palette",
        "max_entry_lines": 90,
    },
    "showpiece-effects": {
        "script": "find_effect.py", "data": "effects.json", "index": "effects-index.md",
        "args": ["--fit", "portfolio", "--count", "2"], "module": "find_effect",
        "max_entry_lines": 65,
    },
}
ALLOWED_EXT = {".md", ".json", ".png"}


def skill_dir(name, root=ROOT):
    found = glob.glob(os.path.join(root, "galascribe-*", "skills", name))
    assert len(found) == 1, (name, found)
    return found[0]


def refs(name, file, root=ROOT):
    return os.path.join(skill_dir(name, root), "references", file)


def run(script, args, cwd):
    p = subprocess.run([sys.executable, script] + args, cwd=cwd,
                       stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True)
    return p.returncode, p.stdout, p.stderr


def load_module(name):
    import importlib.util
    spec = SPECS[name]
    sys.path.insert(0, TOOLS)
    try:
        m = importlib.util.spec_from_file_location(spec["module"], os.path.join(TOOLS, spec["script"]))
        mod = importlib.util.module_from_spec(m)
        m.loader.exec_module(mod)
    finally:
        sys.path.remove(TOOLS)
    return mod


def json_entries(name):
    with open(refs(name, SPECS[name]["data"]), encoding="utf-8") as f:
        return json.load(f)


def json_ids(name):
    return [e["id"] for e in json_entries(name)]


def index_lines(name):
    with open(refs(name, SPECS[name]["index"]), encoding="utf-8") as f:
        return f.read().split("\n")


def index_ids(name):
    ids = []
    for line in index_lines(name):
        if " | " in line and not line.startswith(("#", "One line", "accentUse", "touch-safe")):
            ids.append(line.split(" | ")[0])
    return ids


def copy_repo(dest):
    """Copy tools and the plugin into dest, the layout the tools expect."""
    ig = shutil.ignore_patterns("__pycache__")
    shutil.copytree(TOOLS, os.path.join(dest, "tools"), ignore=ig)
    for plugin in PLUGINS:
        shutil.copytree(plugin, os.path.join(dest, os.path.basename(plugin)), ignore=ig)


def read_entry(name, target):
    """The documented method: find the id line, read that one object, parse it."""
    with open(refs(name, SPECS[name]["data"]), encoding="utf-8") as f:
        lines = f.read().split("\n")
    needle = '"id": "%s"' % target
    hits = [n for n, l in enumerate(lines) if needle in l]
    assert len(hits) == 1, hits
    start = hits[0]
    end = start
    while not lines[end].startswith(" }"):
        end += 1
    entry = json.loads("{" + "\n".join(lines[start:end]).rstrip(",") + "\n}")
    return entry, end - start, len(lines)


class RunsAnywhere(unittest.TestCase):
    def check_all(self, name, script, cwd):
        spec = SPECS[name]
        code, out, err = run(script, spec["args"], cwd)
        self.assertEqual(code, 0, err)
        self.assertTrue(out.strip())
        code, out, err = run(script, ["--check"], cwd)
        self.assertEqual(code, 0, out + err)
        first = json_ids(name)[0]
        code, out, err = run(script, ["--id", first], cwd)
        self.assertEqual(code, 0, err)
        self.assertIn(first, out)

    def test_other_working_directories(self):
        for name, spec in SPECS.items():
            for cwd in (tempfile.gettempdir(), os.path.expanduser("~"), "/"):
                with self.subTest(skill=name, cwd=cwd):
                    self.check_all(name, os.path.join(TOOLS, spec["script"]), cwd)

    def test_copy_under_path_with_space(self):
        with tempfile.TemporaryDirectory() as tmp:
            dest = os.path.join(tmp, "my plugins", "repo copy")
            os.makedirs(dest)
            copy_repo(dest)
            for name, spec in SPECS.items():
                with self.subTest(skill=name):
                    self.check_all(name, os.path.join(dest, "tools", spec["script"]), tmp)

    def test_symlinked_path(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder_link = os.path.join(tmp, "link to tools")
            os.symlink(TOOLS, folder_link)
            for name, spec in SPECS.items():
                with self.subTest(skill=name, what="folder link"):
                    self.check_all(name, os.path.join(folder_link, spec["script"]), tmp)
                file_link = os.path.join(tmp, "file-link-" + spec["script"])
                os.symlink(os.path.join(TOOLS, spec["script"]), file_link)
                with self.subTest(skill=name, what="file link"):
                    code, out, err = run(file_link, spec["args"], tmp)
                    self.assertEqual(code, 0, err)

    def test_missing_data_file_exits_2_with_one_line(self):
        with tempfile.TemporaryDirectory() as tmp:
            copy_repo(tmp)
            for name, spec in SPECS.items():
                path = refs(name, spec["data"], tmp)
                os.rename(path, path + ".gone")
                with self.subTest(skill=name):
                    code, out, err = run(os.path.join(tmp, "tools", spec["script"]), spec["args"], tmp)
                    self.assertEqual(code, 2)
                    self.assertEqual(len(err.strip().split("\n")), 1, err)
                    self.assertTrue(err.startswith("error:"), err)

    def test_unreadable_data_file_exits_2(self):
        with tempfile.TemporaryDirectory() as tmp:
            copy_repo(tmp)
            for name, spec in SPECS.items():
                with open(refs(name, spec["data"], tmp), "w") as f:
                    f.write("{not json")
                with self.subTest(skill=name):
                    code, out, err = run(os.path.join(tmp, "tools", spec["script"]), ["--check"], tmp)
                    self.assertEqual(code, 2)
                    self.assertEqual(len(err.strip().split("\n")), 1, err)


class Indexes(unittest.TestCase):
    def test_in_sync_with_json(self):
        for name, spec in SPECS.items():
            with self.subTest(skill=name):
                mod = load_module(name)
                with open(refs(name, spec["index"]), encoding="utf-8") as f:
                    have = f.read()
                self.assertEqual(have, mod.build_index(json_entries(name)))

    def test_check_fails_when_index_is_stale(self):
        with tempfile.TemporaryDirectory() as tmp:
            copy_repo(tmp)
            for name, spec in SPECS.items():
                script = os.path.join(tmp, "tools", spec["script"])
                with open(refs(name, spec["index"], tmp), "a", encoding="utf-8") as f:
                    f.write("stale line\n")
                with self.subTest(skill=name):
                    code, out, err = run(script, ["--check"], tmp)
                    self.assertEqual(code, 1, out + err)
                    self.assertIn("out of date", out)
                    self.assertEqual(run(script, ["--write-index"], tmp)[0], 0)
                    code, out, err = run(script, ["--check"], tmp)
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
                self.assertLess(len(index_lines(name)), 200)
                self.assertLess(os.path.getsize(refs(name, spec["index"])), 20 * 1024)

    def test_effects_index_has_a_heading_per_group(self):
        mod = load_module("showpiece-effects")
        text = "\n".join(index_lines("showpiece-effects"))
        for g in mod.GROUPS:
            self.assertRegex(text, r"(?m)^## %s \(\d+\)$" % re.escape(g))


class Css(unittest.TestCase):
    def test_every_palette_has_stored_css_matching_the_shared_function(self):
        mod = load_module("visual-polish")
        for p in json_entries("visual-polish"):
            with self.subTest(palette=p["id"]):
                self.assertTrue(p["css"])
                self.assertEqual(p["css"], mod.css_lines(p))
                self.assertLess(max(len(l) for l in p["css"]), 200)

    def test_css_flag_prints_the_stored_lines(self):
        pid = json_ids("visual-polish")[3]
        code, out, err = run(os.path.join(TOOLS, "pick_palette.py"), ["--id", pid, "--css"], "/")
        self.assertEqual(code, 0, err)
        entry = [p for p in json_entries("visual-polish") if p["id"] == pid][0]
        self.assertIn("\n".join(entry["css"]), out)

    def test_check_fails_when_stored_css_drifts(self):
        with tempfile.TemporaryDirectory() as tmp:
            copy_repo(tmp)
            path = refs("visual-polish", "palettes.json", tmp)
            with open(path, encoding="utf-8") as f:
                data = json.load(f)
            data[0]["css"][2] = "  --bg: #000000;"
            with open(path, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=1)
            code, out, err = run(os.path.join(tmp, "tools", "pick_palette.py"), ["--check"], tmp)
            self.assertEqual(code, 1, out + err)
            self.assertIn("css out of date", out)


class PluginShape(unittest.TestCase):
    def plugin_files(self):
        out = []
        for plugin in PLUGINS:
            for base, dirs, files in os.walk(plugin):
                dirs[:] = [d for d in dirs if d != "__pycache__"]
                out += [os.path.join(base, f) for f in files]
        return out

    def test_only_allowed_file_types(self):
        files = self.plugin_files()
        self.assertTrue(files)
        bad = []
        for path in files:
            name = os.path.basename(path)
            if name == "LICENSE" or os.path.splitext(name)[1] in ALLOWED_EXT:
                continue
            bad.append(os.path.relpath(path, ROOT))
        self.assertEqual(bad, [])

    def test_no_scripts_folder_or_shebang(self):
        for path in self.plugin_files():
            self.assertNotIn("scripts", os.path.relpath(path, ROOT).split(os.sep))
            with open(path, "rb") as f:
                self.assertNotEqual(f.read(2), b"#!", path)

    def test_no_script_instructions_in_markdown(self):
        files = [p for p in self.plugin_files() if p.endswith(".md")]
        self.assertTrue(files)
        pattern = re.compile(r"python3|scripts/|SKILL_DIR|\.py\b|\bnode ")
        bad = []
        for path in files:
            with open(path, encoding="utf-8") as f:
                for n, line in enumerate(f, 1):
                    if pattern.search(line):
                        bad.append("%s:%d" % (os.path.relpath(path, ROOT), n))
        self.assertEqual(bad, [])

    def test_skill_files_stay_within_400_lines(self):
        for path in glob.glob(os.path.join(ROOT, "galascribe-*", "skills", "*", "SKILL.md")):
            with open(path, encoding="utf-8") as f:
                self.assertLessEqual(len(f.read().split("\n")) - 1, 400, path)

    def test_manifests_agree(self):
        with open(os.path.join(ROOT, ".claude-plugin", "marketplace.json"), encoding="utf-8") as f:
            market = json.load(f)
        # galascribe-apple-system-features is split out of native-ui on its own branch; until
        # that folder is here, its marketplace entry has nothing to point at.
        entries = [e for e in market["plugins"] if os.path.isdir(os.path.join(ROOT, e["source"]))]
        missing = [e["name"] for e in market["plugins"] if e not in entries]
        self.assertLessEqual(missing, ["galascribe-apple-system-features"])
        self.assertEqual(sorted(e["source"] for e in entries),
                         sorted("./" + os.path.basename(p) for p in PLUGINS))
        for entry in entries:
            with open(os.path.join(ROOT, entry["source"], ".claude-plugin", "plugin.json"), encoding="utf-8") as f:
                plugin = json.load(f)
            self.assertEqual(entry["name"], plugin["name"])
            self.assertEqual(entry["version"], plugin["version"])

    def test_each_plugin_is_complete_and_within_the_text_limit(self):
        self.assertIn(len(PLUGINS), (9, 10))  # 10 once galascribe-apple-system-features is split out of native-ui
        for plugin in PLUGINS:
            # No image inside a plugin: the directory's automated review refuses a version that has one.
            # The listing icon was taken at first submission; the source image is assets/icon.png.
            self.assertEqual(glob.glob(os.path.join(plugin, "**", "*.png"), recursive=True), [])
            for needed in ("README.md", "LICENSE", os.path.join(".claude-plugin", "plugin.json")):
                self.assertTrue(os.path.isfile(os.path.join(plugin, needed)), (plugin, needed))
            size = 0
            for base, _, files in os.walk(plugin):
                size += sum(os.path.getsize(os.path.join(base, f)) for f in files if not f.endswith(".png"))
            self.assertLessEqual(size, TEXT_LIMIT, (os.path.basename(plugin), size))

    def test_no_at_sign_followed_by_a_short_key_path(self):
        # The directory refuses a file with "@Name(\.key)"; the full "\Type.key" form passes.
        bad = []
        for p in self.plugin_files():
            if p.endswith(".md"):
                with open(p, encoding="utf-8") as fh:
                    if re.search(r"@\w+\(\s*\\\.", fh.read()):
                        bad.append(os.path.relpath(p, ROOT))
        self.assertEqual(bad, [])


class Instructions(unittest.TestCase):
    def test_skills_say_how_to_read_the_index_and_one_entry(self):
        for name, spec in SPECS.items():
            with open(os.path.join(skill_dir(name), "SKILL.md"), encoding="utf-8") as f:
                text = f.read()
            with self.subTest(skill=name):
                self.assertIn(spec["index"], text)
                self.assertIn('"id": "THE-ID"', text)
                self.assertIn("Never read the whole", text)
                self.assertIn("Base directory for this skill", text)
        with open(os.path.join(skill_dir("visual-polish"), "SKILL.md"), encoding="utf-8") as f:
            self.assertIn("`css` field", f.read())

    def test_documented_method_reads_one_entry(self):
        for name in SPECS:
            with self.subTest(skill=name):
                ids = index_ids(name)
                for target in (ids[0], ids[len(ids) // 2], ids[-1]):
                    entry, size, total = read_entry(name, target)
                    self.assertEqual(entry["id"], target)
                    self.assertLessEqual(size, SPECS[name]["max_entry_lines"])
                    self.assertLess(size, total / 2)
                    if name == "visual-polish":
                        self.assertIsInstance(entry["css"], list)
                        self.assertTrue(entry["css"])


class Python38Syntax(unittest.TestCase):
    def test_tools_parse_as_python_38(self):
        import ast
        for path in glob.glob(os.path.join(TOOLS, "*.py")):
            with open(path, encoding="utf-8") as f:
                src = f.read()
            with self.subTest(script=os.path.basename(path)):
                try:
                    ast.parse(src, filename=path, feature_version=(3, 8))
                except TypeError:
                    self.skipTest("ast feature_version unsupported")
                self.assertNotRegex(src, r"(?m)^\s*match\s+\w+:")
                self.assertNotRegex(src, r"\b(str|int|list|dict)\s*\|\s*None")


if __name__ == "__main__":
    unittest.main()
