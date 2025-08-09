// simulated asynchronous storage — deliberately adds random delays to expose race conditions)

// src/storage.js
const store = new Map();

function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

module.exports = {
  // Simulate async get (DB/network latency)
  async get(key) {
    await _delay(randomBetween(20, 60)); // 20-60ms
    return store.has(key) ? store.get(key) : 0;
  },

  // Simulate async set (DB/network latency)
  async set(key, value) {
    await _delay(randomBetween(20, 80)); // 20-80ms
    store.set(key, value);
    return true;
  },

  // Helper to reset store for tests
  reset(key, value = 0) {
    store.set(key, value);
  },

  // Additional helper to inject a delay (used by helpers.js)
  async simulateDelay(minMs = 10, maxMs = 40) {
    await _delay(randomBetween(minMs, maxMs));
  }
};