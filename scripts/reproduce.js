// manual script to reproduce the race and observe final value

const helpers = require('../src/utils/helpers');
const storage = require('../src/storage');

async function run(num = 200) {
    console.log(`Resetting counter and running ${num} concurrent increments...`);
    storage.reset('manual', 0);

    const tasks = [];
    for (let i = 0; i < num; i++) {
        tasks.push(helpers.incrementCounter('manual'));
    }

    await Promise.all(tasks);
    const final = await storage.get('manual');
    console.log(`Expected ${num}, final value = ${final}`);
    if (final !== num) {
        console.log('Race detected ✅ — final != expected');
    } else {
        console.log('No race observed (rare). You may increase concurrency to make it fail.');
    }
}

const arg = parseInt(process.argv[2], 10) || 200;
run(arg).catch(err => { console.error(err); process.exit(1); });