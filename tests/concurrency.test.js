// concurrency stress test — designed to fail because of lost updates

const storage = require('../src/storage');
const helpers = require('../src/utils/helpers');

beforeEach(() => {
    storage.reset('concurrent-key', 0);
});

test('200 concurrent increments should result in final value 200 (this SHOULD fail due to race)', async () => {
    const NUM = 200;

    const tasks = [];
    for (let i = 0; i < NUM; i++) {
        tasks.push(helpers.incrementCounter('concurrent-key'));
    }

    await Promise.all(tasks);

    const final = await storage.get('concurrent-key');
    // Intentionally strict expectation — demonstrating bug.
    expect(final).toBe(NUM);
}, 20000); // 20s timeout