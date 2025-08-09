const express = require('express');
const appRoutes = require('./app');

const app = express();
app.use(express.json());
app.use('/', appRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`race-demo server listening on http://localhost:${PORT}`);
});