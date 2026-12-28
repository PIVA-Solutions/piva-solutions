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
  assert.equal(doc.querySelector('link[rel=canonical]').href,url);
  assert(!doc.querySelector('meta[name=robots][content*=noindex]'));
  assert.equal(doc.querySelectorAll('main h1').length,1,url);
  assert.equal(doc.querySelectorAll('script[data-website-id]').length,1,url);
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
