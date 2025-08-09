// this file contains the read-modify-write logic with an extra awaited delay — the race originates here

const storage = require('../storage');

/**
 * Increment a counter stored under `key`.
 *
 * NOTE: This implementation intentionally reads the value, then waits,
 * then writes value+1, which allows for lost updates under concurrency.
 */
async function incrementCounter(key) {
    // Read current value (async)
    const current = await storage.get(key);

    // Ambiguous async pause - simulating processing or other async ops
    // This yields control and allows concurrent increments to interleave.
    await storage.simulateDelay(10, 60);

    // Write back incremented value
    await storage.set(key, current + 1);

    return current + 1;
}

/**
 * Read counter
 */
async function getCounter(key) {
    return storage.get(key);
}

module.exports = {
    incrementCounter,
    getCounter
};