const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const sharp = require('sharp');
const layout = require('./layout.cjs');
const root = path.join(__dirname, '../site');
const base = 'https://pivasolutions.com.br/';
const sites = 'criacao-de-sites/', landing = 'landing-pages/', motors = 'sites-para-revendas/';
const systems = 'desenvolvimento-de-sistemas/', auto = 'automacoes/', products = 'produtos.html';
const agenda = 'piva-agenda/', barber = 'sites-para-barbearias/', clinic = 'sites-para-clinicas-de-estetica/';
const names = {
  '': 'Início', [sites]: 'Criação de sites', [landing]: 'Landing pages', [motors]: 'Sites para revendas',
  [systems]: 'Sistemas sob medida', [auto]: 'Automação de processos', [products]: 'Produtos',
  [agenda]: 'PIVA Agenda', [barber]: 'Sites para barbearias', [clinic]: 'Sites para clínicas de estética',
  'privacidade/': 'Privacidade'
};
const related = {
  [sites]: [[landing,'Divulgar uma oferta em uma página de campanha'],[systems,'Criar um painel para acompanhar os pedidos recebidos']],
  [landing]: [[sites,'Apresentar todos os serviços da empresa'],[auto,'Automatizar a confirmação de uma inscrição']],
  [motors]: [[landing,'Divulgar um feirão com uma landing page'],[systems,'Controlar reservas e permissões da equipe']],
  [systems]: [[auto,'Automatizar uma etapa do processo'],[motors,'Ver um exemplo de gestão de estoque de veículos']],
  [auto]: [[agenda,'Simular a escolha de horário no PIVA Agenda'],[systems,'Organizar aprovações em um sistema próprio']],
  [agenda]: [[barber,'Agendar um corte com escolha de barbeiro'],[clinic,'Separar sessões e avaliações de estética']],
  [barber]: [[agenda,'Testar horários por duração do serviço'],[landing,'Divulgar uma promoção de cortes e combos']],
  [clinic]: [[agenda,'Testar a reserva de horários no site'],[auto,'Entender como automatizar a confirmação de uma sessão']]
};
const questions = {
  [sites]: ['Já uso Instagram. O que coloco no meu site?', 'Comece pelas dúvidas que se repetem nas mensagens. Reúna os serviços, exemplos do seu trabalho, a região atendida e as informações para pedir um orçamento. Use o link da bio para levar o cliente direto a essa página.'],
  [landing]: ['Posso usar a mesma página para dois anúncios?', 'Sim, quando a oferta e o próximo passo são os mesmos. Se um anúncio convida para uma aula gratuita e o outro vende um curso, cada um precisa de uma chamada e de informações próprias.'],
  [motors]: ['Como evitar pedidos sobre um carro que já foi vendido?', 'Defina quem atualiza o estoque assim que a venda é confirmada. O site pode retirar o veículo da vitrine e indicar opções semelhantes a quem abrir um link antigo. Combine essa regra no orçamento.'],
  [systems]: ['Como saber se uma planilha ainda é suficiente?', 'Observe uma tarefa do início ao fim. Se a equipe perde alterações, precisa restringir quem aprova um pedido ou não consegue descobrir quem mudou um registro, vale comparar o custo desses problemas com o de um sistema.'],
  [auto]: ['O que acontece quando uma automação falha?', 'Antes da implementação, definimos quais situações exigem nova tentativa e quais seguem para uma pessoa. Por exemplo, um endereço de e-mail inválido precisa de correção antes de reenviar uma confirmação.'],
  [agenda]: ['Como testar se a agenda serve para a minha equipe?', 'Compare um serviço curto com um combo mais longo no simulador desta página. Depois, confira se os intervalos, a duração de cada atendimento e a rotina de cada profissional correspondem ao que você precisa.'],
  [barber]: ['Como mostrar ao cliente a diferença entre corte e combo?', 'Mostre os serviços incluídos, o preço total e a duração antes da escolha do horário. Na demonstração da Dominari Barber Club, na Penha, o cliente também pode escolher o barbeiro. Os horários são fictícios.'],
  [clinic]: ['Como orientar quem ainda não sabe qual serviço escolher?', 'Ofereça um caminho para pedir uma avaliação e outro para reservar uma sessão já definida. No exemplo do Espaço Delicatto, em Itaquera, a cliente consulta serviços e valores antes de escolher um horário de demonstração.']
};
const outputs = new Map();
async function pictures(doc, prefix) {
  for (const img of doc.querySelectorAll('main img[src$=".jpg"]')) {
    const src = img.getAttribute('src').replace(/^\.\.\//,'');
    if (src.endsWith('dominari-mob.jpg')) continue; // preservar as capturas aprovadas
    const mobile = src.endsWith('-mob.jpg');
    if (!outputs.has(src)) {
      const file = path.join(root,src);
      const {width} = await sharp(file).metadata();
      const variants = [];
      for (const w of new Set([Math.min(width,mobile ? 240 : 720),width])) {
        const out = src.replace('.jpg','-'+w+'.webp');
        const data = await sharp(file).resize(w).webp({quality:86,effort:5}).toBuffer();
        if (data.length < fs.statSync(file).size) {
          fs.writeFileSync(path.join(root,out),data);
          variants.push([out,w]);
        } else if (w===width) variants.push([src,w]);
      }
      outputs.set(src,variants);
    }
    const variants=outputs.get(src);
    if (!variants.some(([p])=>p.endsWith('.webp'))) continue;
    img.srcset = variants.map(([p,w])=>prefix+p+' '+w+'w').join(', ');
    img.sizes = mobile ? 'min(19vw, 120px)' : img.closest('.car') ? 'min(64vw, 404px)' : img.closest('.panel') ? '(min-width: 1024px) 780px, 90vw' : '(min-width: 1024px) 560px, 90vw';
    if (img.closest('.hero')) img.setAttribute('fetchpriority','high');
  }
}

function breadcrumbs(doc,key,prefix) {
  const parent = [landing,barber,clinic,motors].includes(key) ? sites : key===agenda ? products : '';
  const trail = parent ? ['',parent,key] : ['',key];
  doc.querySelectorAll('.crumbs, #breadcrumbs-json').forEach(el=>el.remove());
  const heading = doc.querySelector('h1');
  const links = trail.map((k,i)=> i===trail.length-1 ?
    '<span aria-current="page">'+names[k]+'</span>' :
    '<a href="'+prefix+k+'">'+names[k]+'</a>').join(' <span aria-hidden="true">/</span> ');
  const eyebrow = heading.parentNode.querySelector('.eyebrow');
  if (eyebrow && key!==agenda) eyebrow.remove();
  (key===agenda ? eyebrow : heading).insertAdjacentHTML('beforebegin','<nav class="crumbs" aria-label="Caminho da página">'+links+'</nav>');
  const script = doc.createElement('script');
  script.id='breadcrumbs-json';
  script.type='application/ld+json';
  script.textContent = JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',
    itemListElement:trail.map((k,i)=>({'@type':'ListItem',position:i+1,name:names[k],item:base+k}))});
  doc.head.append(script);
}
async function build(key) {
  const file=path.join(root,key.endsWith('.html') ? key : key+'index.html');
  const dom=new JSDOM(fs.readFileSync(file,'utf8'));
  const doc=dom.window.document;
  const prefix=key.endsWith('/') ? '../' : './';
  doc.querySelectorAll('script[src*="content.js"]').forEach(el=>el.remove());
  if(key==='privacidade/') {
    doc.querySelectorAll('[href^="/"]').forEach(a=>a.setAttribute('href','..'+a.getAttribute('href')));
    doc.querySelector('main > a.brand')?.remove();
    doc.querySelector('link[href$="crumbs.css"]')?.remove();
    if(!doc.querySelector('#crumb-style')) doc.head.insertAdjacentHTML('beforeend','<style id="crumb-style">'+fs.readFileSync(path.join(__dirname,'crumbs.css'),'utf8')+'</style>');
  } else {
    // Mantém o conteúdo editorial das páginas de serviço e recria só o layout compartilhado.
    const main=related[key] ? doc.querySelector('main#conteudo') : null;
    doc.body.replaceChildren(...(main ? [main] : []));
    layout(doc);
    doc.querySelector('.site-footer__legal:nth-of-type(3)')?.setAttribute('data-year','');
    doc.querySelectorAll('[style]').forEach(el=>{
      for (const prop of Array.from(el.style)) el.setAttribute('data-var-'+prop.slice(2),el.style.getPropertyValue(prop));
      el.removeAttribute('style');
    });
    if(main) {
      main.querySelectorAll('.related,[data-question]').forEach(el=>el.remove());
      const [q,a]=questions[key];
      main.querySelector('.faq__sheet').insertAdjacentHTML('beforeend','<details class="faq__item" data-question><summary>'+q+'<span class="faq__plus" aria-hidden="true"></span></summary><div class="faq__a"><p>'+a+'</p></div></details>');
      const cards=related[key].map(([dest,text])=>'<a href="../'+dest+'"><span>'+names[dest]+'</span>'+text+'</a>').join('');
      main.querySelector('.finish').insertAdjacentHTML('beforebegin','<section class="wrap related" aria-labelledby="related-title"><h2 class="title title--md" id="related-title">Soluções relacionadas</h2><div>'+cards+'</div></section>');
    }
    if(key===products) {
      const title='PIVA Motors e PIVA Agenda | Produtos PIVA Solutions';
      doc.title=title;
      doc.querySelectorAll('[property="og:title"],[name="twitter:title"]').forEach(el=>el.content=title);
    }
    await pictures(doc,prefix==='./' ? '' : prefix);
  }
  if(key) breadcrumbs(doc,key,prefix);
  const html=dom.serialize().replace(/(assets\/(?:css\/site\.css|js\/site\.js))\?v=[\d.]+/g,'$1?v=2.0.0')
    .replace(/<\/section>(?=<section)/g,'</section>\n').replace(/<\/header>\s*/,'</header>\n')
    .replace(/<\/main>\s*/,'</main>\n').replace(/<\/body>\s*/,'</body>\n');
  fs.writeFileSync(file,html.replace(/^[ \t]*\r?\n/gm,'').replace(/[ \t]+$/gm,'').trim()+'\n');
  dom.window.close();
}
(async()=>{for(const key of Object.keys(names)) await build(key)})().catch(err=>{console.error(err);process.exitCode=1});
