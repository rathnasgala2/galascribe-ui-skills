"""Plugin directory policy tests.

Claude's plugin directory runs an automatic review of every plugin. These tests
check the same things locally: size limits, file types, and words and shapes of
text the review flags. Each hit prints as file:line.

Run: python3 -m unittest discover -s tests -p 'test_*.py'
"""
import glob
import json
import os
import re
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGINS = sorted(d for d in glob.glob(os.path.join(ROOT, "galascribe-*")) if os.path.isdir(d))

MAX_PLUGIN_BYTES = 255000
MAX_FILE_BYTES = 200 * 1024
ALLOWED_EXT = {".md", ".json"}
ALLOWED_NAMES = {"LICENSE"}
# The one plugin over the limit that passed the review as is (263 KB). Its content is not edited.
SIZE_EXCEPTIONS = {"galascribe-showpiece-effects": 263000}
LINK_FIELDS = {"homepage", "repository", "privacyPolicyUrl", "supportUrl"}

# (name, regex). All are case-insensitive unless the flag says otherwise.
I = re.IGNORECASE
PATTERNS = [
    ("install word", re.compile(r"\b(un)?install\w*", I)),
    ("download word", re.compile(r"\bdownload\w*", I)),
    ("package or shell command", re.compile(
        r"\b(npm|npx|yarn|pnpm|pip3?|brew|apt|apt-get|curl|wget|sudo|chmod|bash|zsh|powershell)\b", I)),
    ("git clone", re.compile(r"\bgit\s+clone\b", I)),
    ("shell variable", re.compile(r"\$[A-Z_][A-Z0-9_]*|\$\{|\$\(")),
    ("html character code", re.compile(r"&#?[A-Za-z0-9]+;")),
    ("character escape", re.compile(r"\\x[0-9a-fA-F]{2}|\\u[0-9a-fA-F]{4}|\\u\{[0-9a-fA-F]+\}")),
    ("command-line option", re.compile(r"(?:^|(?<=\s))--[a-z][\w-]*(?![\w-])(?!\s*:)", I)),
    ("settings or credentials file", re.compile(
        r"\.mcp\.json|\bsettings\.json|\bCLAUDE\.md|\bAGENTS\.md|(?<![\w/])\.env(?![\w-])|\.npmrc", I)),
    ("hook name", re.compile(
        r"\b(SessionStart|PreToolUse|PostToolUse|UserPromptSubmit|PreCompact|SubagentStop)\b", I)),
    ("starts another agent", re.compile(
        r"\bsub-?agents?\b|\b(another|second|new|separate|fresh|parallel|helper)\s+(ai\s+)?agents?\b", I)),
    ("code that looks like an address", re.compile(r"\bwindow\.(top|location)\b|\$\{user_config", I)),
    ("link target with a space", re.compile(r"\]\([^)\s]*\s[^)]*\)")),
    ("key path", re.compile(r"@\w+(\.\w+)+")),
    # 12-20: the review listed only files naming the keychain, credentials or a Settings > path
    # under "settings, credentials, hooks, or agents".
    # 12-20: found by splitting the two refused files down to one line each. "pass show" is the
    # command of a password tool; "A second pass shows" and "the pass shows" both matched it.
    ("password tool command", re.compile(
        r"\bpass\s+(shows?|insert|ls|generate|edit|rm|git|init|find|grep|otp|cp|mv)\b", I)),
    ("credential or settings path", re.compile(r"\bkeychain\b|\bcredentials?\b|\bSettings\s*>", I)),
]
URL_PATTERNS = [
    ("web address", re.compile(r"https?://|\bwww\.", I)),
    ("bare domain", re.compile(
        r"(?<![\w./-])[a-z0-9][a-z0-9-]*\.(com|org|net|io|dev|app|co|ai|edu|gov|info|me|xyz)\b(?![-\w(])", I)),
]

# Exceptions for content we do not edit: {plugin folder: {pattern name, ...}}.
# Filled in only after a hit is reported on content that is approved as is.
# galascribe-showpiece-effects is approved as is and passed the review at 263 KB. Its
# README says how to add the plugin, and its recipes mention a download, a shell
# command in an effect note, and CSS custom property names; none of it is edited.
EXCLUDED = {
    "galascribe-showpiece-effects": {
        "install word", "download word", "package or shell command", "command-line option",
    },
}


def files_of(plugin):
    out = []
    for base, dirs, names in os.walk(plugin):
        dirs[:] = [d for d in dirs if d != "__pycache__"]
        for n in names:
            out.append(os.path.join(base, n))
    return sorted(out)


def rel(path):
    return os.path.relpath(path, ROOT)


def scan_text(path, text, plugin):
    """Return a list of 'file:line: pattern: snippet' strings."""
    hits = []
    name = os.path.basename(path)
    skip = EXCLUDED.get(os.path.basename(plugin), set())
    pats = list(PATTERNS)
    if name != "README.md" and name != "plugin.json":
        pats += URL_PATTERNS
    elif name == "plugin.json":
        pats += []  # link fields are checked separately
    for n, line in enumerate(text.split("\n"), 1):
        for label, rx in pats:
            if label in skip:
                continue
            for m in rx.finditer(line):
                hits.append("%s:%d: %s: %r" % (rel(path), n, label, m.group(0)))
    return hits


def scan_plugin_json(path, plugin):
    hits = []
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    skip = EXCLUDED.get(os.path.basename(plugin), set())
    for key, value in data.items():
        if key in LINK_FIELDS:
            continue
        text = json.dumps(value)
        for label, rx in PATTERNS + URL_PATTERNS:
            if label in skip:
                continue
            for m in rx.finditer(text):
                hits.append("%s: field %s: %s: %r" % (rel(path), key, label, m.group(0)))
    return hits


class DirectoryPolicy(unittest.TestCase):
    def test_there_are_plugins(self):
        self.assertTrue(PLUGINS)

    def test_plugin_size(self):
        for plugin in PLUGINS:
            total = sum(os.path.getsize(f) for f in files_of(plugin))
            limit = SIZE_EXCEPTIONS.get(os.path.basename(plugin), MAX_PLUGIN_BYTES)
            with self.subTest(plugin=os.path.basename(plugin)):
                self.assertLessEqual(total, limit, "%s is %d bytes" % (rel(plugin), total))

    def test_file_size_and_type(self):
        bad = []
        for plugin in PLUGINS:
            for f in files_of(plugin):
                name = os.path.basename(f)
                ext = os.path.splitext(name)[1].lower()
                if name not in ALLOWED_NAMES and ext not in ALLOWED_EXT:
                    bad.append("%s: file type not allowed" % rel(f))
                if os.path.getsize(f) > MAX_FILE_BYTES:
                    bad.append("%s: over %d bytes" % (rel(f), MAX_FILE_BYTES))
        self.assertEqual(bad, [], "\n" + "\n".join(bad))

    def test_one_skill_per_plugin(self):
        bad = []
        for plugin in PLUGINS:
            skills = glob.glob(os.path.join(plugin, "skills", "*"))
            if len(skills) != 1:
                bad.append("%s: %d skills" % (rel(plugin), len(skills)))
        self.assertEqual(bad, [], "\n" + "\n".join(bad))

    def test_no_flagged_text(self):
        hits = []
        for plugin in PLUGINS:
            for f in files_of(plugin):
                if f.endswith(".json") and os.path.basename(f) == "plugin.json":
                    hits += scan_plugin_json(f, plugin)
                    continue
                if os.path.splitext(f)[1].lower() not in ALLOWED_EXT and os.path.basename(f) not in ALLOWED_NAMES:
                    continue
                with open(f, encoding="utf-8") as fh:
                    hits += scan_text(f, fh.read(), plugin)
        self.assertEqual(hits, [], "\n%d hits\n" % len(hits) + "\n".join(hits))


if __name__ == "__main__":
    unittest.main()
