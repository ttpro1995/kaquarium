<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
- 2026-11-27T16:40:00Z — CI tool/branch/gates read from context (GitHub repo, master branch, verified commands); asked the person to confirm rather than assume, all recommendations accepted.

## Deviations
- 2026-11-27T16:40:00Z — CI calls tsc and vite build as separate steps instead of the U7 design's `npm run build` (which does not exist); no repo scripts modified for CI. npm audit advisory-only (blocking would start red on 2 critical + 13 moderate).
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
