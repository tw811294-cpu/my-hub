const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static('public'));

app.get('/api/status', (req, res) => {
  res.json({
    online: true,
    message: 'Server running'
  });
});

app.use(
  '/proxy',
  createProxyMiddleware({
    target: 'https://example.com',
    changeOrigin: true,
    pathRewrite: {
      '^/proxy': ''
    }
  })
);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
