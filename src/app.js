// express endpoints for manual testing

const express = require('express');
const router = express.Router();
const helpers = require('./utils/helpers');
const storage = require('./storage');

router.post('/inc/:key', async (req, res) => {
    try {
        const key = req.params.key;
        const newVal = await helpers.incrementCounter(key);
        res.json({ ok: true, value: newVal });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

router.get('/get/:key', async (req, res) => {
    const key = req.params.key;
    const val = await helpers.getCounter(key);
    res.json({ ok: true, value: val });
});

router.post('/reset/:key', async (req, res) => {
    const key = req.params.key;
    storage.reset(key, 0);
    res.json({ ok: true });
});

module.exports = router;