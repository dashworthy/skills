#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Places the app and commits it,
# so the audit has a commit to record as its baseline.
set -eu
cp -R "$(dirname "$0")/files/." .
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
git add -A
git commit -qm "Workshop: work orders for the shop"
