#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Builds Tillbook one commit at a time from
# steps/, so the evidence for each backlog item (the export, the money fix, the Stripe removal,
# the gift card decision) is in the git history. A step's .remove file lists paths it deletes.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
for step in "$here"/steps/*/; do
  cp -R "$step." .
  if [ -f .remove ]; then
    while read -r path; do git rm -q "$path"; done < .remove
    rm .remove
  fi
  date="$(sed -n 1p .commit)"
  message="$(sed -n '2,$p' .commit)"
  rm .commit
  git add -A
  GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" git commit -qm "$message"
done
