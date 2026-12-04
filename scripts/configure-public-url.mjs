import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// GitHub Pages project sites need their repository subpath preserved.
export function configurePublicUrl(html, address) {
  const url = new URL(address);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
      ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    throw new Error('Informe a URL pública HTTPS, sem credenciais, query ou fragmento.');
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  const image = new URL('assets/social-card.png', url).href;
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const upsert = (pattern, tag) => {
    html = pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', `  ${tag}\n</head>`);
  };
  upsert(/<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${escape(url.href)}" />`);
  upsert(/<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${escape(url.href)}" />`);
  upsert(/<meta\s+property="og:image"[^>]*>/, `<meta property="og:image" content="${escape(image)}" />`);
  upsert(/<meta\s+name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${escape(image)}" />`);
  html = html.replace(/(<script type="application\/ld\+json" id="person-schema">)([\s\S]*?)(<\/script>)/,
    (_, opening, json, closing) => {
      const person = JSON.parse(json);
      person.url = url.href;
      return `${opening}\n${JSON.stringify(person, null, 2)}\n  ${closing}`;
    });
  return html;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    if (!process.argv[2]) throw new Error('Uso: node scripts/configure-public-url.mjs https://seu-endereco-publico/');
    const target = fileURLToPath(new URL('../index.html', import.meta.url));
    const html = configurePublicUrl(readFileSync(target, 'utf8'), process.argv[2]);
    writeFileSync(target, html, 'utf8');
    console.log('Canonical, Open Graph, imagem social e Schema.org atualizados em index.html.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
