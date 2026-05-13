const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Обробляти POST /json-calc
  if (req.method === 'POST' && req.url === '/json-calc') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { a, b, operation } = data;

        // Граничний випадок: Відсутні поля -> 422
        if (a === undefined || b === undefined || !operation) {
          res.writeHead(422);
          return res.end();
        }

        let result;
        switch (operation) {
          case 'add':
            result = a + b;
            break;
          case 'subtract':
            result = a - b;
            break;
          case 'multiply':
            result = a * b;
            break;
          case 'divide':
            // Граничний випадок: Ділення на нуль -> 400
            if (b === 0) {
              res.writeHead(400);
              return res.end();
            }
            result = a / b;
            break;
          default:
            // Граничний випадок: Невідома операція -> 400
            res.writeHead(400);
            return res.end();
        }

        // Повертати результат у форматі JSON
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ result }));

      } catch (e) {
        res.writeHead(400);
        res.end();
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);