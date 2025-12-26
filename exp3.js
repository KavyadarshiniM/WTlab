const http=require('http');
port=3000;

const server=http.createServer((req,res)=>{
  if(req.url==='/' && req.method==='GET')
  {
    res.writeHead(200,{'Content-Type':'text/html'});
      res.write('<h1>This is Home Page</h1>');
  }
  
  else if(req.url==='/about'&&req.method==='GET')
  {
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end('This is about page');
  }
  else if (req.url === '/contact' && req.method === 'GET') {
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end(`<h1>This is Contact Page </h1>`)

  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('The Page you are looking for is not found');
  }
});

server.listen(port,()=>{
  console.log(`Server is running at ${port}`);
})
