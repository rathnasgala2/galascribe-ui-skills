"""Runs the hard design checks for the visual-polish palette library.

Run: python3 -m unittest discover -s tests -p 'test_*.py'
"""
import os
import subprocess
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(ROOT, "skills", "visual-polish", "scripts", "check_palette_design.py")


class PaletteDesignTest(unittest.TestCase):
    def test_design_rules_pass(self):
        p = subprocess.run([sys.executable, SCRIPT], cwd=ROOT, stdout=subprocess.PIPE,
                           stderr=subprocess.PIPE, universal_newlines=True)
        self.assertEqual(p.returncode, 0, p.stdout + p.stderr)
        self.assertIn("0 problems", p.stdout)

    def test_runs_from_any_directory(self):
        p = subprocess.run([sys.executable, SCRIPT], cwd="/", stdout=subprocess.PIPE,
                           stderr=subprocess.PIPE, universal_newlines=True)
        self.assertEqual(p.returncode, 0, p.stdout + p.stderr)


if __name__ == "__main__":
    unittest.main()
