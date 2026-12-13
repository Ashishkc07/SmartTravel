import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const noCacheStaticOptions = {
  etag: true,
  lastModified: true,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
};

app.use('/css', express.static(path.join(__dirname, 'css'), noCacheStaticOptions));
app.use('/js', express.static(path.join(__dirname, 'js'), noCacheStaticOptions));
app.use('/data', express.static(path.join(__dirname, 'data'), noCacheStaticOptions));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.use((req, res, next) => {
  if (req.path === '/' || req.path.endsWith('.html') || !req.path.includes('.')) {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
  next();
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get(['/services', '/services.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'services.html'));
});

app.get(['/rates', '/rates.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'rates.html'));
});

app.get(['/date-converter', '/date-converter.html', '/calendar', '/nepali-calendar'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'date-converter.html'));
});

app.get(['/about', '/about.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get(['/team', '/team.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'team.html'));
});

app.get(['/contact', '/contact.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get(['/immigration', '/immigration.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'immigration.html'));
});

app.get(['/portfolio', '/portfolio.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'portfolio.html'));
});

app.get('/admin', (req, res) => {
  if (req.path === '/admin/') {
    return res.sendFile(path.join(__dirname, 'admin', 'index.html'));
  }
  const queryIndex = req.originalUrl.indexOf('?');
  const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
  return res.redirect(301, `/admin/${query}`);
});

app.get('/admin.html', (req, res) => {
  const queryIndex = req.originalUrl.indexOf('?');
  const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
  return res.redirect(301, `/admin/${query}`);
});

app.get('/admin/index.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Smart Travel server listening on http://${HOST}:${PORT}`);
});
