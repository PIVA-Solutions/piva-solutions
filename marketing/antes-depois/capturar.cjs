// Capturas "antes × depois" do site, sempre com os mesmos enquadramentos.
// Uso: PLAYWRIGHT_DIR=<pasta do pacote playwright> node marketing/antes-depois/capturar.cjs <antes|depois> [endereço]
// Telas: celular 390 x 844 (2x) e computador 1440 x 900. Página inteira em JPG; seções da home em PNG.
const { chromium } = require(process.env.PLAYWRIGHT_DIR || 'playwright');
const path = require('path'), fs = require('fs');
const fase = process.argv[2], base = (process.argv[3] || 'https://pivasolutions.com.br').replace(/\/$/, '');
if (!['antes', 'depois'].includes(fase)) { console.error('Informe antes ou depois.'); process.exit(1); }
const out = path.join(__dirname, fase); fs.mkdirSync(out, { recursive: true });
const paginas = { home: '/', produtos: '/produtos.html', 'criacao-de-sites': '/criacao-de-sites/', 'landing-pages': '/landing-pages/',
  'sites-para-revendas': '/sites-para-revendas/', 'sistemas': '/desenvolvimento-de-sistemas/', automacoes: '/automacoes/',
  'piva-agenda': '/piva-agenda/', barbearias: '/sites-para-barbearias/', 'clinicas-de-estetica': '/sites-para-clinicas-de-estetica/' };
const telas = { 390: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 1440: { viewport: { width: 1440, height: 900 } } };
const rolar = p => p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } scrollTo(0, 0); });
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }); let n = 0;
  await Promise.all(Object.entries(telas).map(async ([w, opt]) => {
    const ctx = await b.newContext(opt); await ctx.route(/umami/i, r => r.abort());
    await Promise.all(Object.entries(paginas).map(async ([nome, url]) => {
      const p = await ctx.newPage(); await p.goto(base + url, { waitUntil: 'load' });
      await p.waitForTimeout(nome === 'home' ? 7000 : 1200);
      if (nome === 'home') {
        await p.screenshot({ path: path.join(out, `${w}-home-01-abertura.png`) }); n++;
        const ids = await p.evaluate(() => [...document.querySelectorAll('main > section[id]')].map(s => s.id).filter(id => id));
        let i = 2;
        for (const id of ids) { await p.evaluate(id => { const s = document.getElementById(id); scrollTo(0, s.getBoundingClientRect().top + scrollY - 72); }, id);
          await p.waitForTimeout(900); await p.screenshot({ path: path.join(out, `${w}-home-${String(i++).padStart(2, '0')}-${id}.png`) }); n++; }
        await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(700);
        await p.screenshot({ path: path.join(out, `${w}-home-${String(i).padStart(2, '0')}-rodape.png`) }); n++;
      }
      await rolar(p); await p.waitForTimeout(600);
      await p.screenshot({ path: path.join(out, `${w}-${nome}-pagina-inteira.jpg`), fullPage: true, type: 'jpeg', quality: 88 }); n++;
      await p.close();
    }));
    await ctx.close();
  }));
  await b.close(); console.log(n + ' capturas em ' + out);
})();
