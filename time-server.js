const net = require('net');

const port = Number(process.argv[2]);

function pad(n) {
  return n < 10 ? '0' + n : n;
}

function getTime() {
  const d = new Date();
  return d.getFullYear() + '-' +
    pad(d.getMonth() + 1) + '-' +
    pad(d.getDate()) + ' ' +
    pad(d.getHours()) + ':' +
    pad(d.getMinutes());
}

const server = net.createServer((socket) => {
  socket.end(getTime() + '\n');
});

server.listen(port);