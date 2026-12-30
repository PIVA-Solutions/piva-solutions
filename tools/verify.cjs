const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const root = path.join(__dirname, '../site');
const urls = [...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const pages = new Map();
const titles = new Set(), descriptions = new Set();
for (const url of urls) {
  const name = new URL(url).pathname;
  const file = path.join(root,name,name.endsWith('/')?'index.html':'');
  const doc = new JSDOM(fs.readFileSync(file,'utf8'),{url}).window.document;
  pages.set(url,doc);
  assert.doesNotMatch(doc.body.textContent, /Computer Performance/i, url);
  assert(!doc.querySelector('#performance, a[href$="#performance"], a[href*="Computer%20Performance"]'), url);
  if (name === '/') {
    const shots = [...doc.querySelectorAll('.car__stage img')];
    assert.equal(new Set(shots.map(img => img.alt.trim())).size, shots.length, 'Descrições repetidas');
    // Home em seis blocos, com o carrossel aprovado dos projetos e o FAQ dentro do bloco de confiança.
    assert.deepEqual([...doc.querySelectorAll('main section[id]')].map(el => el.id), ['topo','solucoes','projetos','processo','confianca','contato']);
    assert(doc.querySelector('#confianca #faq .faq__item'), 'FAQ na home');
    assert.equal(doc.querySelectorAll('.garage__track .car').length, 8, 'Os oito projetos no carrossel');
    assert.deepEqual([...doc.querySelectorAll('.garage__filters [data-filter]')].map(b => b.dataset.filter), ['todos','clientes','produtos']);
    for (const bay of doc.querySelectorAll('.bay')) {
      assert(['clientes','produtos'].includes(bay.dataset.group), 'Grupo do projeto');
      assert(bay.querySelector('.car__name') && bay.querySelector('.car__text') && bay.querySelector('.chip') && bay.querySelector('.car__links a[href^="https://"]'), 'Card completo');
    }
    assert.equal(doc.querySelectorAll('.garage__arrow').length, 2);
    assert(!/evento/i.test(doc.getElementById('proj-fabiano').closest('.car').textContent), 'O cartão do Fabiano não cita o evento');
    assert.deepEqual([...doc.querySelectorAll('.nav__list > li > :first-child')].map(e => e.textContent.trim()), ['Soluções','Produtos','Projetos','Como trabalhamos','FAQ'], 'Menu aprovado');
    assert(!doc.querySelector('.route, .route-col, .runctl'), 'Sem o P decorativo');
    assert.equal(doc.querySelectorAll('.rail .step').length, 3);
    assert.equal(doc.querySelectorAll('main a[href^="mailto:"]').length, 2, 'E-mail no contato e em uma resposta do FAQ');
    assert.equal(doc.querySelectorAll('main a[href*="instagram.com"]').length, 1, 'Instagram só no contato');
    assert(doc.querySelectorAll('main a.cta[href*="wa.me"]').length === 3, 'WhatsApp na abertura, depois dos projetos e no fechamento');
  }
  if (['/', '/produtos.html', '/criacao-de-sites/', '/privacidade/'].includes(name)) {
    const meta = key => doc.querySelector('meta['+(key.startsWith('og:')?'property':'name')+'="'+key+'"]')?.content;
    assert.equal(meta('og:image:width'), '1200');
    assert.equal(meta('og:image:height'), '630');
    assert(meta('og:image:alt')?.trim(), url);
    assert.equal(meta('twitter:image'), meta('og:image'));
    assert.equal(meta('twitter:card'), 'summary_large_image');
    assert(fs.statSync(path.join(root,new URL(meta('og:image')).pathname)).size < 300000);
  }
  assert.equal(doc.querySelector('link[rel=canonical]').href,url);
  assert(!doc.querySelector('meta[name=robots][content*=noindex]'));
  assert.equal(doc.querySelectorAll('main h1').length,1,url);
  // Conversão: todo link do WhatsApp leva uma mensagem que diz de onde a pessoa veio.
  for (const a of doc.querySelectorAll('a[href*="wa.me"]')) assert.match(decodeURIComponent(a.href), /\?text=Olá! Vim pelo site da PIVA e quero /, url+' '+a.href);
  if (name !== '/privacidade/') {
    const fab = doc.querySelectorAll('a.fab');
    assert.equal(fab.length, 1, url+' sem o botão flutuante');
    assert.equal(fab[0].getAttribute('aria-label'), 'Falar com a PIVA no WhatsApp');
    assert.equal(doc.querySelectorAll('.site-header a[href*="instagram.com"], .site-footer a[href*="instagram.com"]').length, 2, url);
    assert(!doc.querySelector('.hud, .progress'), url);
  }
  assert.equal(doc.querySelectorAll('script[data-website-id]').length,1,url);
  const policy = doc.querySelector('meta[http-equiv="Content-Security-Policy"]').content;
  assert.match(policy,/script-src 'self'; connect-src 'self' https:\/\/gateway\.umami\.is;/,url);
  assert.equal(doc.querySelectorAll('style,[style],script:not([src]):not([type="application/ld+json"])').length,0,url+' tem estilo ou script embutido');
  for (const img of doc.querySelectorAll('main img[src*="assets/projetos/"]')) {
    assert(img.alt.trim(),url+' captura sem descrição '+img.getAttribute('src'));
    assert(!img.closest('[aria-hidden="true"]'),url+' captura escondida do leitor de tela '+img.getAttribute('src'));
  }
  const og = new URL(doc.querySelector('[property="og:image"]').content);
  assert.equal(og.origin,new URL(url).origin);
  assert(fs.existsSync(path.join(root,og.pathname)),og.href);
  assert(!/symbol-piva/.test(og.pathname),url+' compartilha só o símbolo');
  const ids = [...doc.querySelectorAll('[id]')].map(el=>el.id);
  assert.equal(new Set(ids).size,ids.length,url);
  titles.add(doc.title);
  descriptions.add(doc.querySelector('meta[name=description]').content);
  const data = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent));
  if (name!=='/') {
    const trail = data.find(obj=>obj['@type']==='BreadcrumbList');
    assert.deepEqual(trail.itemListElement.map(item=>item.item),
      [...doc.querySelectorAll('.crumbs a')].map(el=>el.href).concat(url));
  }
}
assert.equal(pages.size,11);
assert.equal(fs.readFileSync(path.join(root,'favicon.ico')).readUInt16LE(2),1);
assert.equal(titles.size,urls.length);
assert.equal(descriptions.size,urls.length);
for (const [url,doc] of pages) {
  const refs = [...doc.querySelectorAll('a[href],link[rel=stylesheet],img,script[src],link[rel=icon]')];
  for (const el of refs) {
    const variants = (el.srcset||'').split(',').filter(Boolean).map(s=>s.trim().split(' ')[0]);
    for(const ref of [el.href||el.src,...variants]) {
      const dest = new URL(ref,url);
      if(dest.origin!==new URL(url).origin) continue;
      if(dest.pathname.startsWith('/assets/')) {
        assert(fs.existsSync(path.join(root,dest.pathname)),dest.href);
      } else {
        const page = pages.get(dest.origin+dest.pathname);
        assert(page, url+' → '+dest.href);
        if(dest.hash) assert(page.getElementById(dest.hash.slice(1)),dest.href);
      }
    }
  }
}
console.log(pages.size+' páginas verificadas');
require('./verify-umami.cjs');

// A mesma página de atalho funciona na raiz e na subpasta da prévia.
const shortcut = fs.readFileSync(path.join(root, 'ig/index.html'), 'utf8');
const campaign = '?utm_source=instagram&utm_medium=social&utm_campaign=institucional&utm_content=bio';
for (const base of ['https://pivasolutions.com.br/', 'https://piva-solutions.github.io/piva-solutions-staging/origem-umami/']) {
  const { window } = new JSDOM(shortcut, { url: base + 'ig/?utm_source=outro&next=ignorar' });
  const doc = window.document;
  assert.equal(doc.querySelector('meta[name=robots]').content, 'noindex');
  assert.equal(doc.querySelector('meta[name=referrer]').content, 'no-referrer');
  assert.equal(doc.querySelector('script, [data-website-id]'), null);
  const refresh = doc.querySelector('meta[http-equiv=refresh]').content;
  assert(refresh.startsWith('0; url='));
  assert.equal(new URL(refresh.slice(7), doc.URL).href, base + campaign);
  assert.equal(doc.querySelector('a[rel~=noreferrer]').href, base + campaign);
  window.close();
}
assert(!urls.some(url => /^\/ig(?:\/|$)/.test(new URL(url).pathname)));
console.log('OK: atalho da bio, destino fixo, fallback, noindex e sitemap.');
