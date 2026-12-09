#!/usr/bin/env bash
set -euo pipefail
"$(dirname "$0")/build-repo.sh" copy-change auth-change money-migration bump-dev-deps
