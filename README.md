# race-demo

Demo repository containing a subtle race condition and ambiguous async bug for model debugging tasks.

## Purpose
- Provide a compact multi-file codebase where a `read-modify-write` pattern causes lost updates under concurrency.
- Two unit tests included: one deterministic (should pass) and one concurrency test (expected to fail due to race).

## Requirements
- Node.js 18+ (includes `fetch` and modern Promise behavior)
- npm

## Quick start
1. Install:
   ```bash
   npm install

2. Run tests:

    ```bash
    npm test

Expect unit.test.js to pass and concurrency.test.js to often fail (intermittently).

3. Reproduce with a manual script:

    ```bash
    npm run reproduce

This runs 200 concurrent increments and prints the final value (should be <200 when race occurs).

## Files
- src/storage.js - simulated async key-value store (artificial random delays).

- src/utils/helpers.js - contains incrementCounter(key) with read-modify-write pattern (buggy).

- tests/ - unit & concurrency tests.

- scripts/reproduce.js - run a quick concurrency demo.

## Notes for debugging
- The bug is a classic lost-update (read-modify-write) due to async delays.

- Expected minimal fix: make increment atomic (e.g., server-side lock, compare-and-set loop, or use a single atomic update function on the storage layer).