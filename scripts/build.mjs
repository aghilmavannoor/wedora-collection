import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const assetsDir = path.join(distDir, 'assets');
const velvetDir = path.join(distDir, 'velvet-blossom');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });
fs.mkdirSync(velvetDir, { recursive: true });

await esbuild.build({
  entryPoints: [
    path.join(root, 'src', 'main.jsx'),
    path.join(root, 'src', 'standaloneVelvet.jsx'),
  ],
  bundle: true,
  minify: true,
  sourcemap: false,
  format: 'esm',
  target: ['es2020'],
  outdir: assetsDir,
  loader: {
    '.js': 'jsx',
    '.jsx': 'jsx',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

// Copy public assets (images, etc.) into dist/
const publicDir = path.join(root, 'public');
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, distDir, { recursive: true });
}

// Rewrite root index.html entry script + add compiled CSS link with cache-bust version
const buildTag = Date.now();
const rawHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const builtHtml = rawHtml
  .replace(
    '<script type="module" src="/src/main.jsx"></script>',
    `<link rel="stylesheet" href="/assets/main.css?v=${buildTag}" />\n    <script type="module" src="/assets/main.js?v=${buildTag}"></script>`
  );

fs.writeFileSync(path.join(distDir, 'index.html'), builtHtml, 'utf8');

// Emit dedicated standalone HTML page for /velvet-blossom/
const velvetHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Zayd &amp; Ayla — Wedding Invitation | WEDORA</title>
    <meta
      name="description"
      content="Together with our families, Zayd Rahman &amp; Ayla Mariam joyfully invite you to celebrate our wedding on Sunday, 21 November 2027 in Kochi, Kerala."
    />
    <meta name="theme-color" content="#2C1528" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Zayd &amp; Ayla — Wedding Celebration" />
    <meta
      property="og:description"
      content="Two Souls, One Sacred Promise • Sunday, 21 November 2027 • Bolgatty Island Waterfront Pavilion, Kochi."
    />
    <meta property="og:image" content="/images/cover-02-velvet-blossom.jpg" />
    <link
      rel="icon"
      type="image/svg+xml"
      href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232C1528'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23E4BBA8' font-family='Georgia,serif' font-size='22'%3EZ%26A%3C/text%3E%3C/svg%3E"
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..600&family=Great+Vibes&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Scheherazade+New:wght@400;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="/assets/standaloneVelvet.css?v=${buildTag}" />
    <style>html{scroll-behavior:smooth;}body{margin:0;background:#FCF8F5;overflow-x:hidden;}</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/standaloneVelvet.js?v=${buildTag}"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(velvetDir, 'index.html'), velvetHtml, 'utf8');
console.log('WEDORA production bundle + /velvet-blossom/ written to dist/');
