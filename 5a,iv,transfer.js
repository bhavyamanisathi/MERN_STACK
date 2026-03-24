const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    // Read the file asynchronously
    fs.readFile('src.txt', 'utf8', (err, data) => {
        if (err) {
            res.writeHead(500, {'Content-Type': 'text/plain'});
            res.end('Error reading source file.');
            return;
        }

        // Send the file content to the browser
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.write('--- Data Transfer Successful ---\n\n');
        res.end(data);
    });
});

server.listen(4000, () => {
    console.log('File Server is active at http://localhost:4000/');
});