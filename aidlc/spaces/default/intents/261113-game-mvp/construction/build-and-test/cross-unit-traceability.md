# Cross-Unit Traceability — Build and Test (mvp)

> Engine sensor run: `aidlc engine sensor-traceability --stage build-and-test` → `pass:false` (ID-mapping gaps, investigated below).
> Verdict on the sensor: **mapping gaps, not product gaps** — every flagged ID is exercised by passing tests; units traced implementation-level BR IDs while the sensor keys on upstream FR/AC/NFR rows. This file records the verified FR/AC → BR → test-file chain with evidence from the runs executed in this stage (all green).

## Sensor-covered IDs (no action)

FR1.1–FR1.3, FR3.1–FR3.2, FR9.1–FR9.3, FR10.1, FR10.2, FR11.1, FR12.1, NFR1, NFR5, AC1.1.1–AC1.3.2, AC9.x, AC10.x, AC11.1.1 — sensor `covered:true` with unit/file targets. Confirmed by the passing runs in `test-results.md`.

## Sensor-uncovered IDs — verified disposition

| ID | Requirement (pass clause) | Built by | Evidence (all passing, this stage) | Verdict |
|---|---|---|---|---|
| FR2.1 | All 30 species purchasable | U6 buyableSpecies/buyFish; U7 StorePanel | `u6-commerce/tests/commands.test.ts` (buy trio); `u7-presentation/tests/boot.test.ts` (30-row store list, locked shown) | OK |
| FR2.2 / AC2.2.1 | 50/50 sexes in a batch | U3 spawnFish | `u3-fish/tests/lifecycle.test.ts` (sex distribution ~50/50) | OK |
| AC2.1.1 | Money decreases by the price | U6 commerce.sell/buy money moves | `u6-commerce/tests/commands.test.ts` (`buy deducts buyPrice, inserts a juvenile, emits the trio`) | OK |
| FR3.1 / AC3.1.1 / AC3.1.2 | Limited-stock inventory; stockout stops growth/breeding | U4 stock (BR12) | `u4-feeding/tests/stock.test.ts` (8) + integration feed→stalled growth | OK |
| FR3.2 / AC3.2.1 / AC3.2.2 | Manual precise portions; auto-feeder schedule; uneaten → waste | U4 feeding (BR13) | `u4-feeding/tests/feeding.test.ts` (11) + `commands.test.ts` (7) | OK |
| FR4.1 / AC4.1.1 | Saturating growth; well-fed outgrows starved | U3 fish (BR10) | `u3-fish/tests/tick.test.ts` (growth pair) | OK |
| FR4.2 / AC4.2.1 | Health 0–100; drops < 40 in poor water | U3 fish (BR10) | `u3-fish/tests/tick.test.ts` + `integration.test.ts` (poor water → fishSick) | OK |
| FR4.3 / AC4.3.1 | Starvation/environment death with named cause | U3 fish (BR10.4–10.6) | `u3-fish/tests/lifecycle.test.ts` + `integration.test.ts` | OK |
| FR5.1 / AC5.1.1 / AC5.1.2 | Three archetypes; livebearer brood under good conditions | U5 breeding (BR14) | `u5-breeding/tests/breeding.test.ts` (10) + `pairs.test.ts` (11) | OK |
| FR5.2 / AC5.2.1 / AC5.2.2 | Cohorts hatch and mature to graded fish | U5 cohorts (BR14.3/14.4) | `u5-breeding/tests/integration.test.ts` (full lifecycle + golden replay) | OK |
| FR5.3 / AC5.3.1 | Unfed fry stunt permanently | U5 first-food (BR15) | `u5-breeding/tests/integration.test.ts` (fed vs unfed stunt) | OK |
| FR6.1 / AC6.1.1 / AC6.1.2 | Single + bulk sell paths | U6 commerce (BR16) | `u6-commerce/tests/commerce.test.ts` (10) + `commands.test.ts` (7) | OK |
| FR6.2 / AC6.2.1 / AC6.2.2 | Eight-factor price; sick unsellable | U6 pricing (BR16.1 + SELL_HEALTH_GATE) | `u6-commerce/tests/pricing.test.ts` (17, factor bands + gate 40) | OK |
| FR6.3 | Saturation drops price, recovers over days | U6 market (BR16.3/16.4) | `u6-commerce/tests/commerce.test.ts` + pricing (demand ×0.97/recovery) | OK |
| FR7.1 / AC7.1.1 / AC7.1.2 | 3–6 order board; fulfil pays premium; expiry costs rep | U6 orders (BR17) | `u6-commerce/tests/commerce.test.ts` (fulfil premium/precedence/expiry) + `integration.test.ts` (fulfil end-to-end) | OK |
| FR8.1 / AC8.1.1 / AC8.1.2 | XP → levels 1–3 with unlocks | U6 progression (BR18) | `u6-commerce/tests/pricing.test.ts` (XP sources/thresholds) + `integration.test.ts` (L1→L3 cascade) | OK |
| NFR2 | WCAG 2.1 AA (automated part) | U7 shell | `u7-presentation/tests/boot.test.ts` (axe audit, 0 violations) + reduced-motion probe + icon+text indicators | OK (automated part; keyboard walkthrough stays manual — see test-results.md U7-KEYBOARD) |
| NFR3 | Seeded-RNG determinism + golden replays | U1 kernel + all sim units | `u1-sim-foundation/tests/rng-tick.test.ts`, U3/U5 golden replays, fixed seeds everywhere (U7 fixtures too) | OK |
| NFR4 | Versioned schema + migrations; corrupt rejected | U1/U2 persistence (BR: NFR4.1–4.7 OK in unit traceability) | `u1-sim-foundation/tests/persistence.test.ts` (13) + `u2-tank-water/tests/migration.test.ts` (15) + U4/U6 import-validation tests | OK |
| AC3.x (schedule) | Auto-feeder program validation | U4 schedule | `u4-feeding/tests/feeding.test.ts` (interval runs, backlog-never, silent skip) | OK |
| AC12.1.1 | Sick fish raises notification that focuses it | U6 queue + U7 bell | `u7-presentation/tests/integration.test.ts` (bell focus flow ×2) | OK |

## Uncovered elements remaining: none at the requirement level

Every sensor-flagged ID is dispositioned above with passing-test evidence. Residual non-test evidence (manual keyboard walkthrough, Meizu device run, real-browser run) is tracked as Unverified targets in `test-results.md`, not as traceability gaps.
