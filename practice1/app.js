const http = require('http');

const server = http.createServer((req, res) => {
  
  if(req.url === '/') {
    res.end('This is our Home page')
  }
  
  if (req.url === '/about') {
     res.end('This is our about page');
  }
 
  res.end(
    `
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking fore</p>
    <a href="/">Back</a>
    `)
 
})

server.listen(5000);
