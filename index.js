const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Webhook Zalo
app.post('/zalo-webhook', (req, res) => {
  console.log('===== Zalo Webhook Received =====');
  console.log('Headers:', req.headers);
  console.log('Body:', JSON.stringify(req.body, null, 2));

  // TODO: xử lý dữ liệu từ Zalo ở đây

  res.status(200).send('OK');
});

// Route GET test
app.get('/', (req, res) => {
  res.send('Zalo Webhook is running!');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
