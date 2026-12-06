import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const page = new URL('./toMatchAIText.html', import.meta.url);

createServer(async (request, response) => {
  if (request.url !== '/toMatchAIText.html') {
    response.writeHead(404).end();
    return;
  }

  try {
    const html = await readFile(page);
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(html);
  } catch (error) {
    console.error(error);
    response.writeHead(500).end();
  }
}).listen(4173, '127.0.0.1');
