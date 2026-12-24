#!/usr/bin/env bash

set -Eeuo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

if [[ -f apps/blog/.env ]]; then
  set -a
  source apps/blog/.env
  set +a
  echo "[info] .env 로드 완료 (로컬 환경)"
fi

GITMODULES=".gitmodules"
FEXT=".bak"
GITMODULES_BACKUP="${GITMODULES}${FEXT}"

function cleanup {
  echo "Cleaning the runner..."
  rm -f "$GITMODULES" "$GITMODULES_BACKUP"
  git restore "$GITMODULES" 2>/dev/null || true
  echo "Done!"
}

trap cleanup EXIT

function submodule_workaround {
  if [ -z "${GITHUB_REPO_CLONE_TOKEN:-}" ]; then
    echo "[error] GITHUB_REPO_CLONE_TOKEN 환경 변수가 설정되지 않았습니다." >&2
    exit 1
  fi

  echo "Monkey patching .gitmodules..."
  sed -i"$FEXT" "s/git@github.com:/https:\/\/oauth2:${GITHUB_REPO_CLONE_TOKEN}@github.com\//" "$GITMODULES"
  sed -i"$FEXT" "s/https:\/\/github.com\//https:\/\/oauth2:${GITHUB_REPO_CLONE_TOKEN}@github.com\//" "$GITMODULES"
  echo "Done!"

  echo "Synchronising submodules' remote URL configuration..."
  git submodule sync
  echo "Done!"

  echo "Updating the registered submodules..."
  git submodule update --init --recursive --jobs "$(getconf _NPROCESSORS_ONLN)"
  echo "Done!"
}

submodule_workaround
echo "[success] Submodule clone 완료"
