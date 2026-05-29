/* Balkan Kripto — lokalni server za testiranje (PC, telefon, drugi uređaji)
   Pokretanje:  node server.js
   Telefon mora biti na ISTOJ Wi-Fi mreži kao i ovaj računar. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const port = process.env.PORT || 3000;

const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2'
};

http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  let filePath = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);
  const ext = path.extname(filePath);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (!ext || ext === '.html') {
        fs.readFile(path.join(__dirname, '404.html'), (e2, page) => {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(e2 ? 'Not found' : page);
        });
      } else { res.writeHead(404); res.end('Not found'); }
      return;
    }
    res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain; charset=utf-8' });
    res.end(data);
  });
}).listen(port, '0.0.0.0', () => {
  const ifaces = os.networkInterfaces();
  const lan = [];
  Object.keys(ifaces).forEach(name => (ifaces[name] || []).forEach(i => {
    if (i.family === 'IPv4' && !i.internal) lan.push(i.address);
  }));
  console.log('\n  ====================================================');
  console.log('   BALKAN KRIPTO - server radi!');
  console.log('  ====================================================\n');
  console.log('  Na ovom racunaru:   http://localhost:' + port);
  if (lan.length) {
    console.log('\n  Na telefonu / drugom uredjaju (ista Wi-Fi mreza):');
    lan.forEach(ip => console.log('     -->  http://' + ip + ':' + port));
  } else {
    console.log('\n  (Nije pronadjena LAN adresa - proveri Wi-Fi vezu.)');
  }
  console.log('\n  Zaustavi server: Ctrl + C\n');
});
