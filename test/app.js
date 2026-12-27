const http = require('node:http');
module.exports = http.createServer((req, res) => {
if (req.url === '/health') {
res.end('ok');
return;
}
res.end('Hello from my server! v1\n');
});
