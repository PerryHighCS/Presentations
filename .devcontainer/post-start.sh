#!/usr/bin/env bash
set -euo pipefail

WORKSPACE_DIR="/workspaces/Presentations"

for safe_dir in \
  "$WORKSPACE_DIR" \
  "$WORKSPACE_DIR/vendor/SyncDeck-Reveal" \
  "$WORKSPACE_DIR/.git" \
  "$WORKSPACE_DIR/.git/modules/vendor/SyncDeck-Reveal"; do
  if ! git config --global --get-all safe.directory | grep -Fxq "$safe_dir"; then
    git config --global --add safe.directory "$safe_dir"
  fi
done

# The skills subtree pushes/pulls through this remote; remotes live in
# .git/config, so a fresh clone doesn't have it.
if ! git -C "$WORKSPACE_DIR" remote get-url syncdeck-agent-skills >/dev/null 2>&1; then
  git -C "$WORKSPACE_DIR" remote add syncdeck-agent-skills https://github.com/PerryHighCS/syncdeck-agent-skills
fi

# The answer keys live in the private PerryHighCS/Keys repo, cloned into
# Keys/ and hidden from this repo through .git/info/exclude (see the Keys
# README). Clone it if it is missing. Without access (a fork, or a Codespace
# that was not granted the repo), print a note and carry on.
KEYS_DIR="$WORKSPACE_DIR/Keys"
# Ask git where the exclude file is: in a linked worktree or a checkout
# made with --separate-git-dir, .git is a file, not a folder.
EXCLUDE="$(git -C "$WORKSPACE_DIR" rev-parse --path-format=absolute --git-path info/exclude)"
mkdir -p "$(dirname "$EXCLUDE")"
if ! grep -Fxq "/Keys/" "$EXCLUDE" 2>/dev/null; then
  # Start a new line first if the file does not end with one, so the rule
  # is not glued onto the last pattern.
  if [ -s "$EXCLUDE" ] && [ -n "$(tail -c 1 "$EXCLUDE")" ]; then
    echo >> "$EXCLUDE"
  fi
  echo "/Keys/" >> "$EXCLUDE"
fi
# Only clone when nothing is at Keys/: an existing folder (a clone, a
# worktree whose .git is a file, or hand-saved answers) is never touched.
# A failed clone removes only the folder this script just tried to create.
if [ ! -e "$KEYS_DIR" ]; then
  if GIT_TERMINAL_PROMPT=0 git clone --quiet https://github.com/PerryHighCS/Keys.git "$KEYS_DIR" 2>/dev/null; then
    echo "Cloned the answer keys into Keys/."
  else
    rm -rf "$KEYS_DIR"
    echo "Note: could not clone PerryHighCS/Keys (no access?). Clone it into Keys/ by hand if you need the answer keys."
  fi
fi
if [ -e "$KEYS_DIR/.git" ] && ! git config --global --get-all safe.directory | grep -Fxq "$KEYS_DIR"; then
  git config --global --add safe.directory "$KEYS_DIR"
fi
