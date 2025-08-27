import 'zone.js/node';
import express from 'express';
import { join } from 'path';
import { existsSync } from 'fs';

// 👇 This is your SSR bootstrap function from main.server.ts
import bootstrap from './main.server';

const PORT = process.env['PORT'] || 4000;
const DIST_FOLDER = join(process.cwd(), 'dist/Myproject/browser');

const app = express();

// Serve static files from /browser
app.use(express.static(DIST_FOLDER, { maxAge: '1y' }));

// All regular routes use SSR render
app.get('*', (req, res) => {
  bootstrap().then((appRef: any) => {
    res.send((appRef as any).document);
  }).catch((err: any) => {
    console.error('Error during SSR:', err);
    res.status(500).send('Error rendering page');
  });
});

app.listen(PORT, () => {
  console.log(`Node Express server listening on http://localhost:${PORT}`);
});
