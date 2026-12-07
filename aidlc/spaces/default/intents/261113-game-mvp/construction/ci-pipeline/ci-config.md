# CI Configuration — mvp

> Tool: GitHub Actions (person chose Q1:A). Branch: `master` as-is (Q2:A — team practice names `main`, but the repo's integration branch is `master`; no rename undertaken). Gates: blocking typecheck + lint + tests + 80% coverage + build (Q3:A). Artifacts: `dist/` uploaded per run, no deploy jobs (Q4:A — no hosting/credentials in this plan).

## Live pipeline

`.github/workflows/ci.yml` (committed by this stage; enable branch protection on `master` in GitHub settings so the merge gate actually blocks — a manual step outside this repo):

- Triggers: push to `master`, pull requests to `master`.
- Runner: `ubuntu-latest`, Node 22 (verified locally on Node v22.18.0), `npm ci` on the pinned lockfile.
- Steps (each fails the run; same commands Build and Test verified): `npx tsc --noEmit` → `npx eslint packages/*/src packages/*/tests` → `npx vitest run --coverage packages/*/tests` (80% line floor via `vitest.config.ts` thresholds) → `npx vite build` → upload `dist/` (retention 30 days, named per commit SHA).
- Devices/browser evidence (keyboard walkthrough, Meizu run, real-browser run) is NOT in CI: no device/browser here. They stay manual pre-release checks (see Build and Test `test-results.md` Unverified rows).

## Deliberate deviations from the per-unit designs

- The U7 design's `npm run build` (→ `tsc && vite build`) does not exist: root `package.json` defines `build` as `tsc --noEmit` only. CI calls `npx tsc --noEmit` and `npx vite build` as separate steps instead of changing the team's scripts. No repo script was modified for CI.
- `npm audit` is advisory-only, not a gate (the tree carries 2 critical + 13 moderate advisories today; a blocking audit would start the pipeline red — remediation is a separate follow-up, not this stage).
- No deploy jobs: staging/production promotion and hosting credentials are outside this plan (team deploys staging on merge by hand). The uploaded `dist/` artifact is the hash-stable bundle a later pipeline or manual step promotes.
- Benchmark probes run inside the test step (in-suite, as the units defined them); the U5/U6 load-sensitive flakes documented in Build and Test apply here too — an isolated re-run is the recorded procedure, not a threshold change.
