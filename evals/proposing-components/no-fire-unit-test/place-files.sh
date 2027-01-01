#!/usr/bin/env bash
# Runs only under --scaffold, in the case workspace. Places the app and commits it.
set -eu
cp -R "$(dirname "$0")/files/." .
git init -q -b main .
git add -A
git -c user.name=eval -c user.email=eval@example.com commit -qm "Invoicing web app"
