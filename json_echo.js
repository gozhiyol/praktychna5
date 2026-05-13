const http = require('http');

// Отримуємо порт з аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Ваша програма повинна обробляти POST /json-echo
  if (req.method === 'POST' && req.url === '/json-echo') {
    let body = '';

    // Отримання даних з потоку
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      // Граничний випадок: Відсутнє тіло запиту -> 400
      if (!body) {
        res.writeHead(400);
        return res.end();
      }

      try {
        // Парсити тіло запиту як JSON
        const parsedData = JSON.parse(body);
        
        // Встановити заголовок 'Content-Type: application/json'
        // Повернути статус '200' та той самий JSON-об'єкт у відповіді
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(parsedData));
      } catch (e) {
        // Граничний випадок: Невалідний JSON -> повернути '400' з повідомленням 'Invalid JSON'
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Invalid JSON');
      }
    });
  } else {
    // Якщо шлях або метод не збігаються (наприклад, GET або інший endpoint)
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);