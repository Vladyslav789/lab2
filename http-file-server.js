const http = require('http');
const fs = require('fs');

const port = Number(process.argv[2]);
const file = process.argv[3];

const server = http.createServer((req, res) => {
  const stream = fs.createReadStream(file);

  stream.pipe(res);

  stream.on('error', (err) => {
    res.statusCode = 500;
    res.end('Error reading file');
  });
});

server.listen(port);