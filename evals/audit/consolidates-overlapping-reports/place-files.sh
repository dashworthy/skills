#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Places the app and an audit run whose four
# auditors have finished, commits the app (the run folder is ignored), and writes the commit into
# the run's baseline.
set -eu
cp -R "$(dirname "$0")/files/." .
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
git add -A
git commit -qm "Workshop: work orders for the shop"
inventory=.dashworthy/audit/2026-12-20-workshop/inventory.md
sed "s/__SHA__/$(git rev-parse --short HEAD)/" "$inventory" > "$inventory.tmp" && mv "$inventory.tmp" "$inventory"
