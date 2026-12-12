#!/usr/bin/env bash
# Link each skill once per host. Antigravity CLI scans both Gemini locations.
set -euo pipefail

src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/skills"
gemini="$HOME/.gemini/skills"
if [ "$#" -eq 1 ] && [ "$1" = "--antigravity" ]; then
  gemini="$HOME/.gemini/config/skills"
elif [ "$#" -ne 0 ]; then
  echo "usage: $0 [--antigravity]" >&2
  exit 2
fi
targets=("$HOME/.claude/skills" "$HOME/.codex/skills" "$gemini")

conflicts=0
for target in "${targets[@]}"; do
  for skill in "$src"/*/; do
    link="$target/$(basename "$skill")"
    if [ -e "$link" ] || [ -L "$link" ]; then
      if [ "$(readlink "$link" 2>/dev/null)" != "${skill%/}" ]; then
        echo "conflict: $link already exists and does not link to this checkout" >&2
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
