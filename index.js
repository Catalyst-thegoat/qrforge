const express = require('express');
const path = require('path');
const app = express();
const PORT = 3007;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', venture: 'qr-generator', uptime: process.uptime() });
});

app.listen(PORT, () => {
    console.log(`▣ QRForge running on http://localhost:${PORT}`);
});
