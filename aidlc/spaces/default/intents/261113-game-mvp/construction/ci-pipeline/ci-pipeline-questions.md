# CI Pipeline Questions

> Answer in chat or edit the `[Answer]:` lines and say done. Recommendations marked (Recommended).

## Q1. [Release] CI tool

Which CI system runs the pipeline? The repo lives on GitHub and has no AWS/Jenkins infrastructure; the per-unit designs assume PR-based gating.

- A. GitHub Actions (Recommended — native to the repo, free minutes, artifacts + Pages-ready)
- B. Something else (say what; needs runners/hosting you provide)
- X. Other (please specify)

[Answer]: A. GitHub Actions

## Q2. [Release] Branch the pipeline gates on

The repo's integration branch is `master`; team practice names `main` (never renamed). CI triggers and the merge gate must name the real branch.

- A. `master` as-is (Recommended — matches the repo today; no rename needed)
- B. Rename the repo branch to `main` first, then gate on `main` (matches team practice; you do the rename)
- X. Other (please specify)

[Answer]: A. Keep master

## Q3. [Release] Quality gates before merge

Gates from the per-unit designs + Build and Test evidence (tsc, eslint, 340 tests, 93.28% coverage, vite build all green).

- A. Blocking: typecheck + lint + tests + 80% coverage floor + production build (Recommended — exactly what Build and Test verified)
- B. A plus blocking `npm audit` (currently 2 critical + 13 moderate advisories in the tree — the pipeline starts red until those are remediated)
- X. Other (please specify)

[Answer]: A. Blocking gates (typecheck + lint + tests + 80% coverage + build)

## Q4. [Release] Artifacts and deploy

No hosting or credentials are configured in this plan (no deployment stages; team deploys staging on merge by hand). The pipeline can upload the PWA bundle as a run artifact.

- A. Upload `dist/` as a run artifact, no deploy jobs (Recommended — matches what exists today)
- B. Also deploy to a static host on merge (say which host + where credentials live; out of the current plan scope)
- X. Other (please specify)

[Answer]: A. Upload dist/ as a run artifact, no deploy jobs
