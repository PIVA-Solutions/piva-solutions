// Teste de contrato sem rede. Executar com node tools/verify-umami.cjs.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const site = path.join(__dirname, '../site');
const code = fs.readFileSync(path.join(site, 'assets/js/umami.js'), 'utf8');
const base = 'https://pivasolutions.com.br';
const storage = new Map();
const website = '00000000-0000-0000-0000-000000000000';
function visit(url, referrer = '') {
  const calls = [], listeners = {};
  const document = { referrer, currentScript: { dataset: { websiteId: website } },
    addEventListener(type, fn) { listeners[type] = fn; } };
  vm.runInNewContext(code, { document, location: new URL(url), URL, URLSearchParams,
    sessionStorage: { getItem: k => storage.get(k), setItem: (k,v) => storage.set(k,v) },
    fetch(endpoint, init) {
      assert.equal(endpoint, 'https://gateway.umami.is/api/send');
      assert.equal(init.credentials, 'omit');
      assert.equal(init.referrerPolicy, 'no-referrer');
      const body = JSON.parse(init.body);
      assert.equal(body.payload.website, website);
      assert.equal(body.payload.hostname, 'pivasolutions.com.br');
      assert(!/secret|mail@|fbclid|gclid|#|private|phone|session_id/i.test(init.body));
      calls.push(body.payload);
      return Promise.resolve();
    }
  });
  if (listeners.click) {
    assert.equal(calls.length, 1);
    listeners.click({ target: { closest: () => ({ hostname: 'wa.me', closest: s => s === 'header' }) } });
    assert.equal(calls[1].name, 'whatsapp_click');
    assert(!calls[1].url.includes('?') && !calls[1].referrer);
  }
  return calls;
}
const urls = [...fs.readFileSync(path.join(site,'sitemap.xml'),'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,11);
for (const url of urls) {
  const p = new URL(url).pathname;
  assert.match(fs.readFileSync(path.join(site,p,p.endsWith('/')?'index.html':''),'utf8'), /umami\.js\?v=2/);
  const [view, click] = visit(url+'?utm_medium=social&fbclid=secret&utm_source=mail%40secret#private','https://private.l.instagram.com/secret?phone=secret');
  assert.deepEqual(view, { website, hostname:'pivasolutions.com.br', url:p+'?utm_medium=social', referrer:'https://instagram.com/' });
  assert.deepEqual(click.data,{area:'cabecalho',origem:'instagram',utm_medium:'social'});
}
const [nav,wa] = visit(base+'/automacoes/',base+'/');
assert.equal(nav.url,'/automacoes/');
assert.equal(nav.referrer,undefined);
assert.equal(wa.data.origem,'instagram');
const [tagged] = visit(base+'/?utm_source=Instagram&utm_medium=social&utm_campaign=sites&utm_term=secret&utm_content=bio&gclid=secret');
assert.equal(tagged.url,'/?utm_source=instagram&utm_medium=social&utm_campaign=sites&utm_content=bio');
assert.equal(tagged.referrer,undefined);
for (const domain of ['google.com.br','google.com','bing.com','whatsapp.com','linkedin.com','facebook.com']) {
  assert.equal(visit(base,'https://www.'+domain+'/private')[0].referrer,'https://'+domain+'/');
}
for (const ref of ['', 'https://evilinstagram.com/', 'https://instagram.com.secret.test/', 'file://instagram.com/private','invalid']) {
  assert.deepEqual(visit(base+'/?utm_source=secret',ref)[0],{website,hostname:'pivasolutions.com.br',url:'/'});
}
for (const url of [base+'/404.html',base+'/private/', 'https://agenda.pivasolutions.com.br/', 'https://piva-solutions.github.io/']) {
  assert.equal(visit(url).length,0);
}
console.log('OK: 11 rotas, fontes, UTMs, navegação interna, WhatsApp, descarte e isolamento.');
