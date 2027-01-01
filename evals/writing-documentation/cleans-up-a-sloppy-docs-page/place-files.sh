#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Places the project and commits it.
set -eu
cp -R "$(dirname "$0")/files/." .
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
git add -A
git commit -qm "stockcount: low-stock report for the warehouses"
