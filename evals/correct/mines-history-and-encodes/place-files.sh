#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Builds Tillbook one commit at a time from
# steps/, so the mistakes, their fixes and the rules written after them are in the git history.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
for step in "$here"/steps/*/; do
  cp -R "$step." .
  date="$(sed -n 1p .commit)"
  message="$(sed -n '2,$p' .commit)"
  rm .commit
  git add -A
  GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" git commit -qm "$message"
done
