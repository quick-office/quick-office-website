#!/usr/bin/env bash

set -e

if [ -n "$(git status --porcelain)" ]; then
    echo "you have uncommitted changes, commit them first"
    exit 1
fi

OG_BRANCH=$(git branch --show-current)

# if a step fails, undo a half-done rebase; always go back to the branch we started on
finish() {
    git rebase --abort 2>/dev/null || true
    git checkout --quiet "$OG_BRANCH"
}
trap finish EXIT

echo "==========================================="
echo "deploying to production"
echo "==========================================="
echo ""

echo "step 1: updating main branch..."
git checkout main
git pull --ff-only
echo ""

echo "step 2: rebasing prod with main..."
git checkout prod
git pull --ff-only
git rebase main
git push --force-with-lease
echo ""

echo "==========================================="
echo "pushed to prod successfully!"
echo "==========================================="
