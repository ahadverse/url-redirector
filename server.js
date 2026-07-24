import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import redirectHandler from './api/redirect.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    const value = trimmed.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadEnvFile(path.join(__dirname, '.env.local'));

const app = express();

// Local-only debug endpoint: echoes back the headers it received, so you can
// verify Referer/Referrer-Policy behavior without depending on a third-party
// service. Point REDIRECT_URL at http://localhost:<port>/debug-headers to use it.
app.get('/debug-headers', (req, res) => {
  res.json(req.headers);
});

app.use((req, res) => redirectHandler(req, res));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Local dev server running at http://localhost:${port}`);
});
