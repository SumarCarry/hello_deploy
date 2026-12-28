const http = require('node:http');

module.exports = http.createServer((req, res) => {
  if (req.url === '/health') return res.end('ok');
  res.end('Hello from my Ubuntu server!\n I am TAHSIN AHMMED, studying at Daffodil International University.\n I am a student of Computer Science and Engineering.\n I am passionate about web development and programming.\n I have experience in HTML, CSS, JavaScript, and Node.js.\n I am always eager to learn new technologies and improve my skills.');
});
