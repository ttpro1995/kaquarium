# Integration Test Instructions — mvp (Standard strategy)

> Cross-unit and boundary tests. Framework: Vitest, real kernel + all real sim units (no sibling mocks), deterministic seeds. The integration suites live inside the unit packages; there is no separate integration runner — the commands below select them, and the full-suite runs in Build and Test execute them together.

## Setup

Same as `build-instructions.md` (root `npm install`; no services, no env vars).

## Commands (unit-scoped only; run each once)

```bash
# Kernel boundaries: bus/drain, catch-up identity, save/load round-trips
npx vitest run packages/u1-sim-foundation/tests/commands-drain.test.ts packages/u1-sim-foundation/tests/catchup.test.ts packages/u1-sim-foundation/tests/save-api.test.ts packages/u1-sim-foundation/tests/persistence.test.ts

# Sim cross-unit: water↔fish, feed→growth, overfeed→band, catch-up identity
npx vitest run packages/u2-tank-water/tests/commands.test.ts packages/u3-fish/tests/integration.test.ts packages/u4-feeding/tests/integration.test.ts

# Breeding lifecycle across U2×U3×U4×U5: fed-vs-unfed stunt, hatch-XP sighting, golden replay
npx vitest run packages/u5-breeding/tests/integration.test.ts

# Commerce end-to-end: buy→sell→saturation→fulfil→level-up, catch-up away summary
npx vitest run packages/u6-commerce/tests/integration.test.ts

# Shell integration: boot composition root, away flow, fault panel, bell focus
npx vitest run packages/u7-presentation/tests/integration.test.ts packages/u7-presentation/tests/boot.test.ts

# Performance/soak probes (NFR1.1–1.3 gates; heap readings informational, open perf-regression follow-up on exceedance)
npx vitest run packages/u1-sim-foundation/tests/benchmark.test.ts packages/u2-tank-water/tests/benchmark.test.ts packages/u3-fish/tests/benchmark.test.ts packages/u4-feeding/tests/benchmark.test.ts packages/u5-breeding/tests/benchmark.test.ts packages/u6-commerce/tests/benchmark.test.ts packages/u7-presentation/tests/benchmark.test.ts
```

## Expected coverage targets

- Integration suites exercise every cross-unit contract in the story map (US1.1, US11.1 shares, buy→sell money flow, hatch-XP sighting, away summary). No separate coverage floor: the 80% project-wide floor is judged on the full suite (`npx vitest run --coverage packages/*/tests`).

## Test data management

- Deterministic seeds everywhere (`ctx.rng`, fixed seed fixtures); golden replays (birth→maturity→old-age; pairing→spawn→hatch→grade) with stored expected state.
- 100-fish benchmark save builder (shared shape across units) for all probes.
- Import fixtures: oversize text, banned-key payload, over-count payload, out-of-range chemistry, hand-stamped shapes missing latches.
