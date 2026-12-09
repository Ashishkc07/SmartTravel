import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get(['/immigration', '/immigration.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'immigration.html'));
});

app.get(['/portfolio', '/portfolio.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'portfolio.html'));
});

app.get('/admin', (req, res, next) => {
  if (!req.path.endsWith('/')) {
    const queryIndex = req.originalUrl.indexOf('?');
    const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
    return res.redirect(301, `/admin/${query}`);
  }
  return next();
});

app.get(['/admin/', '/admin/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Smart Travel server listening on http://${HOST}:${PORT}`);
});
