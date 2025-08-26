const express = require('express');
const app = express();
app.use(express.json());

// root - cek server hidup
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'LUVI server ready' });
});

// endpoint dummy premium
app.post('/api/premium', (req, res) => {
  const dummyPaymentUrl = 'https://example.com/pay/12345';
  res.json({ success: true, paymentUrl: dummyPaymentUrl });
});

// webhook callback
app.post('/api/callback', (req, res) => {
  console.log('Webhook received:', req.body);
  res.status(200).json({ received: true });
});

// status premium user
app.get('/api/premium/status', (req, res) => {
  res.json({ user_id: req.query.user_id || null, premium: false });
});

// listen
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`LUVI server running on port ${PORT}`);
});
