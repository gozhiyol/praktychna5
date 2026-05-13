const http = require('http');

// Отримання порту з аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Обробляти POST /json-nested
  if (req.method === 'POST' && req.url === '/json-nested') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // Граничні випадки та валідація:
        // 1. Відсутнє 'user' -> 422
        // 2. Відсутнє 'roles' у об'єкті user -> 422
        // 3. 'roles' не є масивом -> 422
        if (!data.user || !data.user.roles || !Array.isArray(data.user.roles)) {
          res.writeHead(422);
          return res.end();
        }

        const user = data.user;
        
        // Формування вихідних даних:
        // name: ім'я користувача
        // roleCount: кількість елементів у масиві roles
        // isAdmin: true, якщо масив містить рядок "admin"
        const responseData = {
          name: user.name,
          roleCount: user.roles.length,
          isAdmin: user.roles.includes('admin')
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));

      } catch (e) {
        // Помилка парсингу JSON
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