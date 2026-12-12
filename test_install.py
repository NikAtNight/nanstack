"""Exercise the installer without touching the user's installed skills."""
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

root = Path(__file__).resolve().parent
skills = [path for path in (root / "skills").iterdir() if path.is_dir()]


class InstallTest(unittest.TestCase):
    def setUp(self):
        home = tempfile.TemporaryDirectory()
        self.addCleanup(home.cleanup)
        self.home = Path(home.name)

    def install(self, *args):
        return subprocess.run(
            [root / "install.sh", *args], cwd=self.home, env=dict(os.environ, HOME=str(self.home)),
            capture_output=True, text=True,
        )

    def check_links(self, gemini, *args):
        for _ in range(2):
            result = self.install(*args)
            self.assertEqual(result.returncode, 0, result.stderr)
            for target in (".claude/skills", ".codex/skills", gemini):
                for skill in skills:
                    link = self.home / target / skill.name
                    self.assertTrue(link.is_symlink(), link)
                    self.assertEqual(link.resolve(), skill)

    def test_default(self):
        self.check_links(".gemini/skills")
        self.assertFalse((self.home / ".gemini/config/skills").exists())

    def test_antigravity(self):
        self.check_links(".gemini/config/skills", "--antigravity")
        self.assertFalse((self.home / ".gemini/skills").exists())

    def test_conflict_before_writes(self):
        conflict = self.home / ".gemini/skills/nan-work"
        conflict.parent.mkdir(parents=True)
        conflict.write_text("mine")
        self.assertNotEqual(self.install().returncode, 0)
        self.assertEqual(conflict.read_text(), "mine")
        self.assertEqual(list(conflict.parent.iterdir()), [conflict])
        self.assertFalse((self.home / ".claude").exists())
        self.assertFalse((self.home / ".codex").exists())


if __name__ == "__main__":
    unittest.main()
