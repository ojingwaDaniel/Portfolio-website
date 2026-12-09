const fs = require('node:fs');
const path = require('node:path');

process.env.NODE_ENV = 'production';
require('react-scripts/config/env');

const output = path.resolve(__dirname, '../build');
const index = path.join(output, 'index.html');
let html = fs.readFileSync(index, 'utf8');
const notFound = html.replace('</head>', '<meta name="robots" content="noindex"></head>');
fs.writeFileSync(path.join(output, '404.html'), notFound);

const address = process.env.REACT_APP_SITE_URL;
if (address) {
  const url = new URL(address);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('REACT_APP_SITE_URL must be a public HTTPS URL without credentials, query, or fragment.');
  }

  const home = new URL(url.pathname.replace(/\/?$/, '/'), url.origin);
  const image = new URL('social-card.jpg', home);
  const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  html = html
    .replace(/(property="og:image" content="|name="twitter:image" content=")[^"]*"/g, (_, attribute) => attribute + escape(image) + '"')
    .replace('</head>', `<link rel="canonical" href="${escape(home)}"><meta property="og:url" content="${escape(home)}"></head>`);

  fs.writeFileSync(index, html);
  fs.writeFileSync(path.join(output, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(home)}</loc></url></urlset>\n`);
  fs.appendFileSync(path.join(output, 'robots.txt'), `\nSitemap: ${new URL('sitemap.xml', home)}\n`);
} else {
  console.log('Set REACT_APP_SITE_URL to generate canonical metadata and sitemap.xml.');
}
