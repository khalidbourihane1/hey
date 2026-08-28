const http = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

const port = Number.parseInt(process.env.PORT || '3000', 10);
const indexPath = path.join(__dirname, 'public', 'index.html');

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  if (url.pathname === '/health') {
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (url.pathname !== '/') {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  try {
    const page = await readFile(indexPath);
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    response.end(page);
  } catch (error) {
    console.error(error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Unable to load the application');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Hey is listening on http://0.0.0.0:${port}`);
});

const shutDown = () => server.close(() => process.exit(0));
process.on('SIGINT', shutDown);
process.on('SIGTERM', shutDown);
