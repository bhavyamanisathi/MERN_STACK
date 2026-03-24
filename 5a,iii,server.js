const http = require('http');

const server = http.createServer((req, res) => {
    console.log(`Request received for: ${req.url}`);
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>Node.js Server is Running!</h1>');
});

server.listen(3000, () => {
    console.log('Server is active at http://localhost:3000/');
});