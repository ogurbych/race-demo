// a simple deterministic test — should pass

const storage = require('../src/storage');
const helpers = require('../src/utils/helpers');

beforeEach(() => {
    storage.reset('test-key', 0);
});

test('single increment increases value from 0 to 1', async () => {
    const v = await helpers.incrementCounter('test-key');
    expect(v).toBe(1);
    const stored = await storage.get('test-key');
    expect(stored).toBe(1);
});

test('sequential increments are consistent (3 times)', async () => {
    await helpers.incrementCounter('test-key');
    await helpers.incrementCounter('test-key');
    const v = await helpers.incrementCounter('test-key');
    expect(v).toBe(3);
    const stored = await storage.get('test-key');
    expect(stored).toBe(3);
});