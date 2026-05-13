const http = require('http');

// Отримуємо порт з аргументів (node json_object.js 3000)
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Обробляти POST /json-object
  if (req.method === 'POST' && req.url === '/json-object') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // Граничні випадки (валідація):
        // 1. Відсутнє 'name' -> 422
        // 2. Відсутнє 'age' -> 422
        // 3. 'age' не є числом -> 422
        if (
          data.name === undefined || 
          data.age === undefined || 
          typeof data.age !== 'number'
        ) {
          res.writeHead(422);
          return res.end();
        }

        // Логіка відповіді:
        // greeting: "Hello <name>"
        // isAdult: true, якщо age >= 18, інакше false
        const responseData = {
          greeting: `Hello ${data.name}`,
          isAdult: data.age >= 18
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));

      } catch (e) {
        // Якщо JSON невалідний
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