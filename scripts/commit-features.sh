#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

commit() {
  local message="$1"
  shift
  if [ "$#" -eq 0 ]; then
    echo "skip empty: $message"
    return
  fi
  git add "$@"
  if git diff --cached --quiet; then
    echo "skip (no changes): $message"
    return
  fi
  git commit --no-verify -m "$message"
  echo "✓ $message"
}

commit "chore: add admin monorepo scaffold and tooling" \
  .gitignore .env.example README.md \
  package.json package-lock.json \
  tsconfig.json tsconfig.base.json tsconfig.eslint.json \
  eslint.config.js codegen.ts vitest.config.ts test/setup.ts \
  scripts

commit "feat(tokens): add design token CSS variables package" packages/tokens
commit "feat(fp): add shared functional utility helpers" packages/fp
commit "feat(icons): add Tabler-based icon registry" packages/icons
commit "feat(data): add explore fixture data for shared UI cards" data packages/data
commit "feat(ui): add shared CourseCard, MentorCard, and layout primitives" packages/ui
commit "feat(i18n): add multilingual copy with canonical I18nKeys constants" packages/i18n
commit "feat(observability): add Sentry React integration" packages/observability
commit "feat(graphql): add Apollo client, codegen types, and admin operations" packages/graphql

commit "feat(admin): add superadmin app shell, layout, and federation remote" \
  apps/admin/index.html apps/admin/package.json apps/admin/tsconfig.json apps/admin/vite.config.ts \
  apps/admin/src/main.tsx apps/admin/src/bootstrap.tsx apps/admin/src/vite-env.d.ts \
  apps/admin/src/layout apps/admin/src/navigation apps/admin/src/remotes

commit "feat(admin/auth): add superadmin login page and access guard" \
  apps/admin/src/features/auth apps/admin/src/features/shared

commit "feat(admin/overview): add platform overview and activity feed" \
  apps/admin/src/features/overview

commit "feat(admin/finance): add finance KPIs, ledger journal, and reconciliation" \
  apps/admin/src/features/finance apps/admin/src/features/ledger

commit "feat(admin): wire admin routes and federated entry" \
  apps/admin/src/app

commit "chore: add admin design reference" design-ref

if [ -n "$(git status --porcelain)" ]; then
  commit "chore: add remaining project files" -A
fi

echo ""
echo "Done. $(git log --oneline | wc -l | tr -d ' ') commits:"
git log --oneline