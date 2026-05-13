const http = require('http');

// Отримання порту з аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Програма повинна обробляти POST /json-array
  if (req.method === 'POST' && req.url === '/json-array') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const nums = data.numbers;

        // Перевірка на відсутність поля 'numbers' або якщо це не масив -> 422
        if (!nums || !Array.isArray(nums)) {
          res.writeHead(422);
          return res.end();
        }

        // Перевірка на нечислові значення у масиві -> 422
        if (nums.some(n => typeof n !== 'number')) {
          res.writeHead(422);
          return res.end();
        }

        const count = nums.length;
        
        // Випадок з порожнім масивом
        if (count === 0) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ count: 0, sum: 0, average: 0 }));
        }

        // Розрахунок суми та середнього значення
        const sum = nums.reduce((a, b) => a + b, 0);
        const average = sum / count;

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ count, sum, average }));

      } catch (e) {
        // Невалідний формат JSON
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