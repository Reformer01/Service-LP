const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading index.html');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        });
    } else if (req.url.match(/\.(jpg|jpeg|png|gif)$/)) {
        const imagePath = path.join(__dirname, req.url);
        const fileStream = fs.createReadStream(imagePath);
        res.writeHead(200, { 'Content-Type': 'image/' + path.extname(req.url).substr(1) });
        fileStream.pipe(res);
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
