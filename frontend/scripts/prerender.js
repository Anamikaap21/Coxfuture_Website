import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { createServer } from 'vite';
import { getSeoMetadata, PRERENDER_PATHS, SITE_URL, SITEMAP_PATHS } from '../src/seo/metadata.js';

process.env.NODE_ENV = 'production';

const React = (await import('react')).default;
const { renderToPipeableStream } = await import('react-dom/server');
const root = process.cwd();
const outputDirectory = path.join(root, 'dist');
const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function createHead(metadata) {
  const jsonLd = metadata.structuredData
    ? JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c')
    : '';
  const canonicalTags = metadata.canonical
    ? [
        `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`,
        `<meta property="og:url" content="${escapeHtml(metadata.canonical)}" />`,
      ]
    : [];

  return [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="robots" content="${escapeHtml(metadata.robots)}" />`,
    ...canonicalTags.slice(0, 1),
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_IN" />',
    '<meta property="og:site_name" content="CoxFuture Technologies Pvt. Ltd." />',
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    ...canonicalTags.slice(1),
    `<meta property="og:image" content="${escapeHtml(metadata.ogImage)}" />`,
    '<meta property="og:image:alt" content="CoxFuture Technologies — software, web, mobile and AI solutions" />',
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(metadata.ogImage)}" />`,
    `<script id="seo-json-ld" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

function renderMarkup(element) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let renderError = null;
    const destination = new PassThrough();

    destination.on('data', (chunk) => chunks.push(chunk));
    destination.on('error', reject);
    destination.on('end', () => {
      if (renderError) {
        reject(renderError);
        return;
      }
      resolve(Buffer.concat(chunks).toString('utf8'));
    });

    let stream;
    stream = renderToPipeableStream(element, {
      onAllReady() {
        stream.pipe(destination);
      },
      onShellError(error) {
        reject(error);
      },
      onError(error) {
        renderError = error;
      },
    });

    const timeout = setTimeout(() => {
      stream.abort();
      reject(new Error('Timed out while rendering a route for SEO.'));
    }, 30000);
    destination.on('end', () => clearTimeout(timeout));
  });
}

function outputPathForRoute(route) {
  if (route === '/') return path.join(outputDirectory, 'index.html');
  return path.join(outputDirectory, route.slice(1), 'index.html');
}

function createSitemap() {
  const urls = SITEMAP_PATHS.map((route) => {
    const location = new URL(route === '/' ? '/' : route, `${SITE_URL}/`).toString();
    return `  <url><loc>${escapeHtml(location)}</loc></url>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const { default: ServerApp } = await vite.ssrLoadModule('/src/ServerApp.jsx');
  const routes = [...PRERENDER_PATHS, '/__seo_not_found__'];

  for (const route of routes) {
    const metadata = getSeoMetadata(route);
    const markup = await renderMarkup(
      React.createElement(ServerApp, { location: route })
    );
    const appMarkup = markup.replace(/<link rel="preload" as="image"[^>]*\/?>/g, '');
    const renderedPage = template
      .replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, createHead(metadata))
      .replace('<div id="root"></div>', `<div id="root">${appMarkup}</div>`);

    if (renderedPage === template || !renderedPage.includes(appMarkup)) {
      throw new Error(`Failed to inject the rendered HTML for route "${route}".`);
    }

    const outputPath =
      route === '/__seo_not_found__'
        ? path.join(outputDirectory, '404.html')
        : outputPathForRoute(route);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, renderedPage);
    console.log(`Prerendered ${route} -> ${path.relative(root, outputPath)}`);
  }

  await writeFile(path.join(outputDirectory, 'sitemap.xml'), createSitemap());
} finally {
  await vite.close();
}
