const http = require('node:http');

module.exports = http.createServer((req, res) => {
  if (req.url === '/health') return res.end('ok');
  res.end('Hello from my Ubuntu server!\n');
});
