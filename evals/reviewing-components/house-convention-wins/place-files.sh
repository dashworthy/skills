#!/usr/bin/env bash
# Builds a repo whose main branch holds files/base and whose notice-callout branch adds files/head.
set -eu
here="$(dirname "$0")"
commit() { git -c user.name=eval -c user.email=eval@example.com commit -qm "$1"; }
cp -R "$here/files/base/." .
git init -q -b main
git add -A && commit "Billing settings"
git checkout -qb notice-callout
cp -R "$here/files/head/." .
git add -A && commit "Add a notice callout"
