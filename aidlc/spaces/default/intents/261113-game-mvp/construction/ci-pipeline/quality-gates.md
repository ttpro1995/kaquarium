# Quality Gates — mvp

> Enforced by `.github/workflows/ci.yml` on every push to `master` and every pull request to `master`. A failing gate fails the run; with branch protection on, it blocks the merge.

| Gate | Command / check | Threshold | On failure |
|---|---|---|---|
| Typecheck | `npx tsc --noEmit` | exit 0 | Run fails; fix types |
| Lint | `npx eslint packages/*/src packages/*/tests` | 0 errors, 0 warnings | Run fails; fix lint |
| Tests | `npx vitest run --coverage packages/*/tests` | all tests pass | Run fails; fix code (U5/U6 probe flakes: isolated re-run per the recorded procedure, never a threshold change) |
| Coverage floor | same run, v8 thresholds in `vitest.config.ts` | lines ≥ 80%, functions ≥ 80%, branches ≥ 70%, statements ≥ 80% (Build and Test measured 93.28 / 97.92 / 84.45 / 93.28) | Run fails; add tests, never lower the floor |
| Production bundle | `npx vite build` | exit 0, PWA `dist/` + `sw.js` emitted | Run fails; fix build/PWA config |
| Artifact | upload `dist/` | retained 30 days, named per commit SHA | Run warns; promotion uses the retained bytes |

## Manual gates (outside CI — person-owned)

| Gate | Owner | When |
|---|---|---|
| Branch protection on `master` (require CI green to merge) | Person (GitHub settings) | Once, before the first PR |
| Keyboard walkthrough (WCAG 2.1 AA, NFR2) | Person | Pre-release |
| Meizu Lucky 08 frame validation (NFR1.1, 50 fps) | Person + device | Milestones |
| Real-browser behavior evidence (NFR5.1) | Person + browser | Pre-release |
| Staging deploy on merge; production promotion | Person (manual go-ahead) | Per team practice |

## Advisory (never blocking)

- `npm audit`: reported, not gated (2 critical + 13 moderate open today).
- U5/U6 benchmark flakes under parallel/coverage load: re-run isolated; two consecutive in-suite failures open a `perf-regression` follow-up (U7 design rule, applied repo-wide).
