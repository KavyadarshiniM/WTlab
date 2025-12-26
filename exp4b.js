const http = require('http');
const querystring = require('querystring');

const port = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    // Show form
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
      <h2>Login Page (POST Method)</h2>
      <form action="/" method="POST">
        Username: <input type="text" name="username" required><br>
        Password: <input type="password" name="password" required><br>
        <button type="submit">Login</button>
      </form>
    `);
  }
  
  else if (req.url === '/' && req.method === 'POST') {
    let body='';

    req.on('data',chunk =>{
        body=body+chunk.toString();
    });
    req.on('end',()=>{
        const query=querystring.parse(body);
        const username=query.username||'Not given';
        const password=query.password||'Not given';

    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`<h1>Form Details</h1><br><p>Username : ${username}</p><br>
        <p>Password : ${password}</p>`);
    });
  }
  
  else {
    res.writeHead(404, {'Content-Type': 'text/plain'});
    res.end('404 Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
