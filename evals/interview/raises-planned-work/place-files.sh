#!/usr/bin/env bash
# Reuses record-cites-the-code's subscription app, and adds the backlog.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
cp -R "$here/../record-cites-the-code/files/." .
cp -R "$here/files/." .
