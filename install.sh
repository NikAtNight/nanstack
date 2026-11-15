#!/usr/bin/env bash
# Symlink each nanstack skill into the Claude Code and Codex skill folders.
set -euo pipefail

src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/skills"
targets=("$HOME/.claude/skills" "$HOME/.codex/skills")

conflicts=0
for target in "${targets[@]}"; do
  for skill in "$src"/*/; do
    link="$target/$(basename "$skill")"
    if [ -e "$link" ] || [ -L "$link" ]; then
      if [ "$(readlink "$link" 2>/dev/null)" != "${skill%/}" ]; then
        echo "conflict: $link already exists and is not a nanstack link" >&2
        conflicts=1
      fi
    fi
  done
done
if [ "$conflicts" -ne 0 ]; then
  echo "Nothing was changed. Move or remove the conflicting entries, then rerun." >&2
  exit 1
fi

for target in "${targets[@]}"; do
  mkdir -p "$target"
  for skill in "$src"/*/; do
    link="$target/$(basename "$skill")"
    [ -L "$link" ] || ln -s "${skill%/}" "$link"
    echo "linked $link"
  done
done
