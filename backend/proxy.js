import httpProxy from 'http-proxy';
import http from 'http';

const proxy = httpProxy.createServer();

const guiUrl = 'http://0.0.0.0:3000';
const apiUrl = 'http://0.0.0.0:5000';
const apiPrefix = '/api';
const port = 80;

http.createServer((req, res) => {
  let target = guiUrl;
  if (req.url.startsWith(apiPrefix)) {
    req.url = req.url.replace(apiPrefix, '/');
    target = apiUrl;
  }
  proxy.web(req, res, { target })
}).listen(port);

console.log(`Proxy running on port ${port}`);