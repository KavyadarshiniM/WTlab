const http = require('http');
const url = require('url');
const querystring = require('querystring');
const port = 3000;

const server = http.createServer((req, res) => {
  if(req.url.startsWith('/') && req.method=='GET')
  {
    const parsed=url.parse(req.url);
    const query=querystring.parse(parsed.query);

    const username=query.username||'Not given';
    const password=query.password||'Not given';

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h3>Login Successful (GET)</h3>
      <p><strong>Username:</strong> ${username}</p>
      <p><strong>Password:</strong> ${password}</p>
    `);
  }
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end("Page not found");
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
