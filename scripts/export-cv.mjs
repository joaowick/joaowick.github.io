// Gera o PDF do currículo a partir do próprio index.html (fonte única de conteúdo).
// Uso: node scripts/export-cv.mjs [--public] [--check] [arquivo-de-saida.pdf]
// Sem arquivo de saída, publica em assets/CV-joaotorres-<versao>.pdf e atualiza o link do botão.
// Dados privados opcionais (telefone, e-mail do CV) ficam em scripts/cv.local.json:
//   { "phone": "(11) 90000-0000", "email": "voce@exemplo.com" }
import { existsSync, readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// --public: gera a versão publicável sem telefone
const args = process.argv.slice(2);
const isPublic = args.includes('--public');
const outArg = args.find((a) => !a.startsWith('--'));
const tmpPage = resolve(root, '.cv-build.html');

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const browser = browsers.find(existsSync);
if (!browser) throw new Error('Chrome/Edge não encontrado. Defina CHROME_PATH.');

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const configFile = resolve(root, 'scripts', 'cv.local.json');
const config = existsSync(configFile) ? JSON.parse(readFileSync(configFile, 'utf8')) : {};

// Versão = código curto (6 hex) do conteúdo do index.html. O próprio código (rodapé,
// cabeçalho do PDF e nome do arquivo no link) é neutralizado antes do hash, então
// ele só muda quando o conteúdo muda.
const indexFile = resolve(root, 'index.html');
const versionRe = /(data-cv-version[^>]*>)[^<]*/g;
const fileRe = /(assets\/CV-joaotorres-)[0-9a-f]{6}(\.pdf)/g;
let html = readFileSync(indexFile, 'utf8');
const version = createHash('sha1')
  .update(html.replace(versionRe, (_, t) => t + '000000').replace(fileRe, '$1000000$2'))
  .digest('hex').slice(0, 6);
const pdfName = `CV-joaotorres-${version}.pdf`;
const stamped = html.replace(versionRe, (_, t) => t + version).replace(fileRe, `$1${version}$2`);

if (args.includes('--check')) {
  const ok = stamped === html && existsSync(resolve(root, 'assets', pdfName));
  console.log(ok ? `OK: PDF e site na versão ${version}.` : `DESATUALIZADO: conteúdo mudou ou PDF ausente (versão atual ${version}). Rode o export-cv.`);
  process.exit(ok ? 0 : 1);
}
const siteChanged = stamped !== html;
html = stamped;
const out = resolve(outArg ?? resolve(root, 'assets', pdfName));
if (config.phone && !isPublic) html = html.replace('<!--cv:phone-->', `<li>${escape(config.phone)}</li>`);
if (config.email) html = html.replace(/(<li data-cv="email">)[^<]*/, (_, tag) => tag + escape(config.email));

mkdirSync(dirname(out), { recursive: true });
writeFileSync(tmpPage, html, 'utf8');
try {
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    `--print-to-pdf=${out}`, pathToFileURL(tmpPage).href,
  ], { stdio: 'ignore', timeout: 60000 });
} finally {
  rmSync(tmpPage, { force: true });
}
if (!outArg) {
  // remove versões antigas do PDF publicado
  for (const f of readdirSync(resolve(root, 'assets'))) {
    if (/^CV-joaotorres-[0-9a-f]{6}\.pdf$/.test(f) && f !== pdfName) rmSync(resolve(root, 'assets', f));
  }
}
if (siteChanged) writeFileSync(indexFile, stamped, 'utf8'); // atualiza rodapé e link do site só depois do PDF gerado
console.log(`Currículo gerado: ${out} (versão ${version})`);
