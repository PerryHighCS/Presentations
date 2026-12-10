#!/usr/bin/env bash
# Stand-in for xclip and xsel in the devcontainer, installed under both names.
#
# The container has no display, so a real xclip or xsel cannot reach any
# clipboard, and tools such as `gh` (which look for one of them) print "No
# clipboard utilities available". This copies through the terminal instead:
# it writes an OSC 52 escape sequence, which a terminal that supports it (the
# VS Code terminal, local or in Codespaces) turns into a write to your own
# computer's clipboard.
#
# Only copying works. OSC 52 has no reliable way to read the clipboard back,
# so a paste request (xclip -o, xsel -o) fails with a message.

for arg in "$@"; do
  case "$arg" in
    -o | -out | --output)
      echo "$(basename "$0"): pasting from the clipboard is not available in this container; only copying is." >&2
      exit 1
      ;;
    -c | --clear | -d | --delete)
      exit 0
      ;;
  esac
done

data="$(base64 | tr -d '\n')"
sequence="$(printf '\033]52;c;%s\a' "$data")"

if { printf '%s' "$sequence" > /dev/tty; } 2>/dev/null; then
  exit 0
fi
echo "$(basename "$0"): no terminal to copy through." >&2
exit 1
