// Copia site/ para o clone do repositório de staging, com noindex e sem a coleta do Umami.
// Uso: node tools/staging.cjs <pasta do clone de piva-solutions-staging>
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'../site');
const out = process.argv[2];
if (!out || !fs.existsSync(path.join(out,'.git'))) throw Error('Informe a pasta do clone de piva-solutions-staging.');
// O staging mantém os próprios 404.html e robots.txt e não recebe sitemap nem script de coleta.
const skip = new Set(['404.html','robots.txt','sitemap.xml',path.join('assets','js','umami.js')]);
for (const rel of fs.readdirSync(root,{recursive:true})) {
  const from = path.join(root,rel), to = path.join(out,rel);
  if (skip.has(rel) || !fs.statSync(from).isFile()) continue;
  fs.mkdirSync(path.dirname(to),{recursive:true});
  if (!rel.endsWith('.html')) { fs.copyFileSync(from,to); continue; }
  const html = fs.readFileSync(from,'utf8').replace('<head>','<head>\n  <meta name="robots" content="noindex">')
    .replace(/<script [^>]*src="[^"]*umami\.js[^"]*"[^>]*><\/script>\s*/g,'')
    .replace("connect-src 'self' https://gateway.umami.is;","connect-src 'none';");
  if (/data-website-id|gateway\.umami|umami\.js/.test(html) || !html.includes('content="noindex"')) throw Error('Coleta ou indexação ligada em '+rel);
  fs.writeFileSync(to,html);
}
console.log('Cópia de staging pronta em '+out);
