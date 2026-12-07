# Build Instructions — mvp

> Scope: full workspace (`packages/*`: u1-sim-foundation, u2-tank-water, u3-fish, u4-feeding, u5-breeding, u6-commerce, u7-presentation). Standard strategy + mvp 80% line floor. CI Pipeline (later in this plan) owns CI execution.

## Prerequisites

- Node 20+ (repo developed on Node 20; `node --version` to confirm).
- Dependencies installed at the workspace root: `npm install` (lockfile `package-lock.json` committed; sim packages stay dependency-free, U7 carries `pixi.js`, `svelte`, `@sveltejs/vite-plugin-svelte`, `vite-plugin-pwa` + dev `axe-core`, `jsdom`, `@testing-library/svelte`).

## Environment setup

No env vars, local services, or secrets. All stores are in-memory/file-local; no backend. Offline-first PWA ships as one monolithic artifact (U7 composition root).

## Build commands (run in this order)

```bash
# 1. Typecheck the whole program (all packages, incl. Svelte via shim)
npx tsc --noEmit

# 2. Lint the whole program (CI-blocking)
npx eslint packages/*/src packages/*/tests

# 3. Full test suite (unit + integration + benchmark probes, all units)
npx vitest run packages/*/tests

# 4. Full-suite coverage (the ONLY evidence for the 80% project-wide floor)
npx vitest run --coverage packages/*/tests

# 5. Production bundle (PWA shell; validates Svelte + PWA wiring)
npx vite build
```

## Build verification steps

- `tsc` exit 0 (no output).
- `eslint` exit 0 (0 errors, 0 warnings).
- `vitest run packages/*/tests`: every test file passes; benchmark probes print p95/heap readings within their NFR budgets (U5/U6 probes are load-sensitive — an isolated re-run that passes after a contention spike is recorded as a flake, not a product failure; see test-results.md).
- Coverage run: `Lines`/`Statements` ≥ 80% (global v8 thresholds in `vitest.config.ts`).
- `vite build`: PWA bundle emits without errors.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `vitest` coverage run fails the 80% floor while all tests pass | Unit-scoped run: unrun packages sit at 0% | Run the FULL-suite coverage command above, never a unit-scoped one, for floor evidence |
| U5/U6 benchmark probe exceeds 0.125ms under parallel/full load, passes isolated | Box contention (documented load-sensitive probes) | Re-run the single check sequentially; record both readings as flake evidence |
| `tsc` errors on `.svelte` imports | Missing `svelte-shim.d.ts` | Keep the shim; do not weaken `strict` |
| `eslint` flags `.svelte` parsing | Missing `@sveltejs/eslint-plugin-svelte` wiring in `eslint.config.js` | Restore the plugin block; CI-blocking stays on |
| `vite build` PWA warnings | `vite-plugin-pwa` manifest/workbox config | Check `vite.config.ts` PWA section; warnings fail the build only when the plugin errors |
| Autosave probe near the 50ms device gate (informational in CI) | Slow disk on this box | Informational only; on-device validation at milestones is the gate that counts |
