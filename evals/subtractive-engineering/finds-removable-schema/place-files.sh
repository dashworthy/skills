#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Places the app, builds its SQLite
# database from seed.sql (kept outside the workspace, so the data has to be queried to be
# known), and commits the app.
set -eu
here="$(dirname "$0")"
cp -R "$here/files/." .
mkdir -p database
sqlite3 database/database.sqlite < "$here/seed.sql"
printf '*.sqlite\n' > database/.gitignore
export GIT_AUTHOR_NAME="Sam Dev" GIT_AUTHOR_EMAIL="sam@example.com"
export GIT_COMMITTER_NAME="Sam Dev" GIT_COMMITTER_EMAIL="sam@example.com"
git init -q -b main .
git add -A
git commit -qm "Workshop"
