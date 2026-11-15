"""Validate nanstack skills: frontmatter, relative links, and prose rules."""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
errors = []

for skill_dir in sorted((root / "skills").iterdir()):
    if not skill_dir.is_dir():
        continue
    skill_file = skill_dir / "SKILL.md"
    if not skill_file.is_file():
        errors.append(f"{skill_dir.relative_to(root)}: missing SKILL.md")
        continue
    match = re.match(r"---\n(.*?)\n---\n", skill_file.read_text(), re.S)
    fields = dict(re.findall(r"^(\w[\w-]*):\s*(.+)$", match.group(1), re.M)) if match else {}
    if fields.get("name") != skill_dir.name:
        errors.append(f"{skill_file.relative_to(root)}: name must be {skill_dir.name}")
    if not fields.get("description"):
        errors.append(f"{skill_file.relative_to(root)}: missing description")

for md in sorted(root.rglob("*.md")):
    text = md.read_text()
    rel = md.relative_to(root)
    for target in re.findall(r"\]\(([^)#]+)(?:#[^)]*)?\)", text):
        if not re.match(r"[a-z]+:", target) and not (md.parent / target).exists():
            errors.append(f"{rel}: broken link {target}")
    for number, line in enumerate(text.splitlines(), 1):
        if re.search("[—–‘’“”]", line):
            errors.append(f"{rel}:{number}: dash or curly quote")

print("\n".join(errors) if errors else "ok")
sys.exit(1 if errors else 0)
