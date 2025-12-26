// server.js
const http = require('http');
const url = require('url');
const querystring = require('querystring');
const calc = require('./calculator');

const port = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
<!DOCTYPE html>
<html>
<head><title>Simple Calculator</title></head>
<body>
  <h2>Simple Calculator</h2>
  <form action="/calculate" method="GET">
    Number 1: <input type="number" name="num1" required><br><br>
    Number 2: <input type="number" name="num2" required><br><br>
    Operation:
    <select name="operation">
      <option value="add">Add</option>
      <option value="sub">Subtract</option>
      <option value="mul">Multiply</option>
      <option value="div">Divide</option>
    </select><br><br>
    <button type="submit">Calculate</button>
  </form>
</body>
</html>
`);
}

  else if (req.url.startsWith('/calculate') && req.method === 'GET') {
    const parsedUrl = url.parse(req.url);
    const query = querystring.parse(parsedUrl.query);

    const num1 = parseFloat(query.num1);
    const num2 = parseFloat(query.num2);
    const op = query.operation;

    let result;

   switch(op) {
      case 'add': result = calc.add(num1, num2); break;
      case 'sub': result = calc.sub(num1, num2); break;
      case 'mul': result = calc.mul(num1, num2); break;
      case 'div': result = calc.div(num1, num2); break;
      default: result = 'Invalid operation';
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<h2>Result: ${result}</h2><br><a href="/">Try Again</a>`);
  }

  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
