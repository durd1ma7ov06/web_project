import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'text/javascript; charset=UTF-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.pdf': 'application/pdf',
    '.mp4': 'video/mp4'
};

const server = http.createServer((req, res) => {
    let reqUrl = decodeURI(req.url.split('?')[0]);
    if (reqUrl === '/' || reqUrl === '') {
        reqUrl = '/amaliy-02/index.html';
    }

    let filePath = path.join(__dirname, reqUrl);

    // If directory, check for index.html
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
            res.end('404: Fayl topilmadi');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = mimeTypes[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`Server ishga tushdi: http://localhost:${PORT}`);
    console.log(`4-variant (JS algoritmlar): http://localhost:${PORT}/variant-4.html`);
    console.log(`4-amaliy ish (Katalog): http://localhost:${PORT}/amaliy-04/katalog.html`);
    console.log(`4-amaliy ish (Bosh sahifa): http://localhost:${PORT}/amaliy-04/index.html`);
    console.log(`4-amaliy ish (Forma): http://localhost:${PORT}/amaliy-04/aloqa.html`);
    console.log(`2-amaliy ish: http://localhost:${PORT}/amaliy-02/index.html`);
    console.log(`Batafsil: http://localhost:${PORT}/amaliy-02/batafsil.html`);
    console.log(`Forma (Aloqa): http://localhost:${PORT}/amaliy-02/aloqa.html`);
    console.log(`1-amaliy ish: http://localhost:${PORT}/amaliy-01/index.html`);
});
