import 'zone.js/node';
import { APP_BASE_HREF } from '@angular/common';
import { renderApplication } from '@angular/platform-server';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { readFileSync } from 'fs';
import bootstrap from './src/main.server';

const server = express();
const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const indexHtmlPath = join(browserDistFolder, 'index.html');

// Pre-read the index.html content
const indexHtml = readFileSync(indexHtmlPath, 'utf-8');

// Serve static assets
server.get('*.*', express.static(browserDistFolder, {
  maxAge: '1y',
}));

// SSR route
server.get('*', (req, res) => {
  renderApplication(bootstrap, {
    document: indexHtml,
    url: req.originalUrl,
    platformProviders: [ // ✅ Correct key
      { provide: APP_BASE_HREF, useValue: req.baseUrl || '/' }
    ]
  }).then((html: string) => {
    res.status(200).send(html);
  }).catch((err: any) => {
    console.error('❌ SSR rendering error:', err);
    res.status(500).send('Server-side rendering failed.');
  });
});

// Start server
function run(): void {
  const port = process.env['PORT'] || 4000;
  server.listen(port, () => {
    console.log(`✅ Angular SSR server is running at http://localhost:${port}`);
  });
}

run();
