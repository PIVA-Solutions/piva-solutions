const C = require('./content.cjs');

module.exports = function layout(document) {
  const body = document.body;
  const page = body.dataset.page || "home";
  const siteRoot = body.dataset.root || "";
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "vars") for (const [n, x] of Object.entries(v)) el.style.setProperty(n, String(x));
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(kid));
    }
    return el;
  }
  const NS = "http://www.w3.org/2000/svg";
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
    for (const kid of kids.flat()) if (kid) el.append(kid);
    return el;
  }
  function icon(paths, cls) {
    return s("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", class: cls || "ico" },
      paths.map((d) => s("path", { d })));
  }
  const WA = ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z", "M9.5 8.6c.3-.7.6-.7.9-.7h.6c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .5-.1.6l-.6.7c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.7-.6c.2-.1.4-.2.6-.1l1.8.8c.3.1.4.3.4.5v.6c0 .3 0 .6-.7.9-.6.3-1.6.5-3.2-.3a9.6 9.6 0 0 1-4.2-4.2c-.8-1.6-.6-2.6-.3-3.2z"];
  const IG = ["M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z", "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", "M17.5 6.5h.01"];
  // Marca do WhatsApp em traço cheio, para o botão ser reconhecido de imediato.
  const WA_MARK = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.889 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
  const waMark = () => icon([WA_MARK], "ico ico--fill");
  const arrow = () => icon(["M4 12h15M13 6l6 6-6 6"], "ico ico--arrow");
  const external = () => icon(["M7 17 17 7M9 7h8v8"], "ico ico--ext");
  const chevron = () => icon(["M6 9l6 6 6-6"], "ico ico--chev");
  const check = () => icon(["M5 12.5l4.5 4.5L19 7"], "ico ico--check");
  const proposed = (el) => { el.setAttribute("data-proposed", ""); return el; };
  const ext = (href) => href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

  function btn(label, href, sr, variant) {
    return h("a", Object.assign({ class: "btn" + (variant ? " btn--" + variant : ""), href }, ext(href)),
      h("span", { class: "btn__label", text: label }), arrow(),
      sr ? h("span", { class: "sr-only", text: sr }) : null);
  }
  const waBtn = (variant) => btn("Falar com a PIVA", C.links.whatsapp, " no WhatsApp (abre em nova aba)", variant || "primary");

  function title(tag, cls, main, accent, id) {
    return h(tag, { class: "title " + (cls || ""), id }, main, accent ? " " : null,
      accent ? h("span", { class: "title__accent", text: accent }) : null);
  }

  function km(n, text) {
    return h("p", { class: "km" }, h("span", { class: "km__n", "aria-hidden": "true", text: String(n).padStart(2, "0") }), h("span", { class: "km__t", text }));
  }

  function ring(cls, v) {
    const r = 15.9155;
    const el = s("svg", { viewBox: "0 0 36 36", class: "ring " + (cls || ""), "aria-hidden": "true", focusable: "false" },
      s("circle", { cx: 18, cy: 18, r, class: "ring__track" }),
      s("circle", { cx: 18, cy: 18, r, class: "ring__fill", pathLength: "100" }));
    if (v !== undefined) el.style.setProperty("--v", String(v));
    return el;
  }

  function header() {
    const brand = h("a", { class: "brand", href: siteRoot || "./", "aria-label": "PIVA Solutions, início" },
      h("img", { class: "brand__mark", src: siteRoot + "assets/img/symbol-piva-64.png", width: "64", height: "64", alt: "" }),
      h("span", { class: "brand__name" }, "PIVA", h("span", { class: "brand__sub", text: " Solutions" })));

    const items = C.megaMenu.slice();
    items.splice(2, 0, { id: "projetos", label: "Projetos", href: "./#projetos", proposed: true });
    const list = h("ul", { class: "nav__list" });
    for (const item of items) {
      const li = h("li", { class: "nav__item" });
      if (!item.columns) {
        const a = h("a", { class: "nav__link", href: siteRoot + item.href, text: item.label });
        if (item.proposed) proposed(a);
        li.append(a);
      } else {
        const panelId = "mega-" + item.id;
        const t = h("button", { class: "nav__trigger", type: "button", "aria-expanded": "false", "aria-controls": panelId }, item.label, chevron());
        if (item.proposed) proposed(t);
        const panel = h("div", { class: "mega", id: panelId, hidden: true },
          h("div", { class: "mega__inner" }, item.columns.map((col) => h("div", { class: "mega__col" },
            h("p", { class: "mega__heading", text: col.heading }),
            h("ul", null, col.items.map((it) => h("li", null,
              h("a", { class: "mega__entry", href: siteRoot + it.href },
                h("span", { class: "mega__title" }, it.title, it.badge ? h("span", { class: "chip chip--soft", text: it.badge }) : null),
                h("span", { class: "mega__text", text: it.text })))))))));
        if (item.proposed || item.proposedTexts) proposed(panel);
        li.append(t, panel);
      }
      list.append(li);
    }
    const nav = h("nav", { class: "nav", id: "site-nav", "aria-label": "Principal" }, list);
    const menuBtn = h("button", { class: "menu-btn", type: "button", "aria-expanded": "false", "aria-controls": "site-nav" },
      h("span", { class: "menu-btn__bars", "aria-hidden": "true" }, h("span"), h("span")), h("span", { class: "sr-only", text: "Menu" }));
    const ig = h("a", Object.assign({ class: "header-ig", href: C.links.instagram, "aria-label": "Instagram da PIVA, @pivasolutionss (abre em nova aba)" }, ext(C.links.instagram)), icon(IG));
    const cta = h("a", Object.assign({ class: "header-cta lg-target", href: C.links.whatsapp }, ext(C.links.whatsapp)),
      "Falar com a PIVA", h("span", { class: "sr-only", text: " no WhatsApp (abre em nova aba)" }));
    const el = h("header", { class: "site-header" },
      h("div", { class: "site-header__bar" }, brand, nav, ig, cta, menuBtn));
    return el;
  }

  function road(stops) {
    const list = h("ol", { class: "road__stops" }, stops.map((st, i) => h("li", null,
      h("a", { class: "road__stop", href: "#" + st.id, "data-target": st.id },
        h("span", { class: "road__dot", "aria-hidden": "true" }),
        h("span", { class: "road__label" }, h("span", { class: "road__km", "aria-hidden": "true", text: i === 0 ? "init" : String(i).padStart(2, "0") }), st.label)))));
    return h("nav", { class: "road", "aria-label": "Mapa da página" },
      h("span", { class: "road__asphalt", "aria-hidden": "true" }, h("span", { class: "road__lane" }), h("span", { class: "road__trail" }), h("span", { class: "road__car" })),
      list);
  }

  // Botão da direção A: canto cortado desenhado nas camadas de fundo, para o foco continuar visível.
  function cta(label, href, sr, variant) {
    return h("a", Object.assign({ class: "cta" + (variant ? " cta--" + variant : ""), href }, ext(href)),
      h("span", { text: label }), variant === "ghost" ? null : arrow(), sr ? h("span", { class: "sr-only", text: sr }) : null);
  }
  const waCta = () => cta("Falar com a PIVA", C.links.whatsapp, " no WhatsApp (abre em nova aba)");

  function home() {
    const H = C.hero, P = C.path, W = C.work, O = C.how;
    const open = h("section", { class: "wrap open", id: "topo", "aria-labelledby": "hero-title" },
      h("h1", { class: "open__title", id: "hero-title" }, H.title, " ", H.titleAccent),
      h("p", { class: "open__lead", text: H.lead }),
      h("div", { class: "open__actions" }, waCta(), h("a", { class: "more", href: "#projetos" }, H.second, arrow())));

    const steps = h("section", { class: "band path", id: "solucoes", "aria-labelledby": "path-title", tabindex: "-1" }, h("div", { class: "wrap" },
      h("h2", { class: "h2", id: "path-title", text: P.title }),
      // Linha reta de progresso: acompanha a rolagem e acende as etapas, uma de cada vez.
      h("div", { class: "rail" }, h("span", { class: "rail__line", "aria-hidden": "true" }), h("ol", { class: "steps" }, P.steps.map((st) => h("li", { class: "step" },
        h("span", { class: "step__no", "aria-hidden": "true", text: st.n }),
        h("h3", { class: "step__title" }, h("span", { class: "mark" }, h("span", { class: "mark__t", text: st.label }))),
        h("p", { text: st.text }),
        st.demo ? h("a", Object.assign({ class: "more more--on", href: C.links.whatsappLua }, ext(C.links.whatsappLua)), st.demo, arrow(), h("span", { class: "sr-only", text: " no WhatsApp (abre em nova aba)" })) : null,
        h("a", { class: "more", href: st.href }, st.link, arrow())))))));

    // Portfólio: o carrossel aprovado da produção (filtros, setas, contador e card com computador e celular).
    const groups = [["todos", "Todos"], ["clientes", "Clientes"], ["produtos", "Produtos PIVA"]];
    const track = h("ul", { class: "garage__track", id: "garage-track", tabindex: "0", "aria-label": "Projetos (role para o lado)" },
      C.projects.items.map((p) => h("li", { class: "bay", "data-group": p.group, "data-projeto": p.id },
        h("article", { class: "car", "aria-labelledby": "proj-" + p.id },
          h("div", { class: "car__stage" + (p.shots.mob ? "" : " car__stage--solo") },
            h("div", { class: "car__screen" },
              h("span", { class: "car__bar", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("span", { class: "car__url", text: p.host })),
              h("img", { src: "assets/projetos/" + p.id + "-desk.jpg", width: "1440", height: "900", alt: p.shots.desk, loading: "lazy", decoding: "async" })),
            p.shots.mob && h("div", { class: "car__phone" }, h("img", { srcset: p.phoneSrcset, src: "assets/projetos/" + p.id + "-mob.jpg", width: "390", height: "844", alt: p.shots.mob, loading: "lazy", decoding: "async" }))),
          h("div", { class: "car__info" },
            h("p", { class: "car__meta" }, h("span", { class: "car__kind", text: p.kind }), h("span", { class: "chip " + ({ "No ar": "chip--live", "Em homologação": "chip--stage" }[p.status] || "chip--demo"), text: p.status })),
            h("h3", { class: "car__name", id: "proj-" + p.id, text: p.name }),
            h("p", { class: "car__text", text: p.text }),
            h("p", { class: "car__links" },
              h("a", Object.assign({ class: "link", href: p.url }, ext(p.url)), "Visitar", external(),
                h("span", { class: "sr-only", text: " o site de " + p.name + " (abre em nova aba)" })),
              p.more ? h("a", { class: "link link--muted", href: p.more }, "Conhecer o produto", arrow()) : null))))));
    const filters = h("div", { class: "garage__filters", role: "group", "aria-label": "Filtrar projetos" },
      groups.map(([id, lbl], i) => h("button", { class: "pill", type: "button", "data-filter": id, "aria-pressed": i === 0 ? "true" : "false", text: lbl })));
    const prev = h("button", { class: "garage__arrow", type: "button", "aria-controls": "garage-track" }, icon(["M15 6l-6 6 6 6"]), h("span", { class: "sr-only", text: "Projeto anterior" }));
    const next = h("button", { class: "garage__arrow", type: "button", "aria-controls": "garage-track" }, icon(["M9 6l6 6-6 6"]), h("span", { class: "sr-only", text: "Próximo projeto" }));
    const count = h("p", { class: "garage__count", "aria-live": "polite" });
    const work = h("section", { class: "band work", id: "projetos", "aria-labelledby": "work-title", tabindex: "-1" },
      h("div", { class: "wrap garage__head" },
        h("h2", { class: "h2", id: "work-title", text: W.title }),
        h("div", { class: "garage__controls" }, filters, h("div", { class: "garage__nav" }, count, prev, next))),
      h("div", { class: "garage__rail" }, track),
      h("div", { class: "wrap work__end" },
        h("p", { class: "work__ask", text: W.cta }),
        waCta(),
        h("a", { class: "more", href: "criacao-de-sites/#sao-paulo" }, W.more, arrow())));

    const how = h("section", { class: "band how", id: "processo", "aria-labelledby": "how-title", tabindex: "-1" },
      h("div", { class: "wrap" },
        h("h2", { class: "h2", id: "how-title", text: O.title }),
        h("ol", { class: "how__steps" }, O.steps.map(([t, d], i) => h("li", null,
          h("span", { class: "step__no", "aria-hidden": "true", text: "0" + (i + 1) }),
          h("h3", { class: "how__title", text: t }), h("p", { text: d }))))));

    const T = C.trust;
    const trust = h("section", { class: "band trust", id: "confianca", "aria-labelledby": "trust-title", tabindex: "-1" },
      h("div", { class: "wrap trust__grid" },
        h("div", null, h("h2", { class: "h2", id: "trust-title", text: T.title }), h("p", { class: "trust__about", text: T.about })),
        h("div", { class: "faq", id: "faq", tabindex: "-1" },
          h("h3", { class: "label", text: T.faqTitle }),
          h("div", { class: "faq__sheet" }, C.faq.map(([q, a]) => {
            const p = h("p");
            const parts = a.split("{email}");
            p.append(parts[0]);
            if (parts.length > 1) p.append(h("a", { href: C.links.email, text: C.links.emailAddress }), parts[1]);
            return h("details", { class: "faq__item" }, h("summary", null, h("span", { text: q }), h("span", { class: "faq__plus", "aria-hidden": "true" })), h("div", { class: "faq__a" }, p));
          })))));

    const end = h("section", { class: "band end", id: "contato", "aria-labelledby": "contact-title", tabindex: "-1" },
      h("div", { class: "wrap" },
        h("h2", { class: "h2 h2--xl", id: "contact-title", text: C.contact.title }),
        h("p", { class: "end__text", text: C.coverage }),
        waCta(),
        h("p", { class: "end__alt" },
          h("a", { href: C.links.email }, "Enviar e-mail", h("span", { class: "sr-only", text: " para " + C.links.emailAddress })),
          h("a", Object.assign({ href: C.links.instagram }, ext(C.links.instagram)), icon(IG), "Instagram @pivasolutionss", h("span", { class: "sr-only", text: " (abre em nova aba)" })))));

    return [open, steps, work, how, trust, end];
  }

  // Botão flutuante do WhatsApp: o script só o mostra depois da abertura da página.
  function fab() {
    return h("a", Object.assign({ class: "fab", href: C.links.whatsapp, "aria-label": "Falar com a PIVA no WhatsApp" }, ext(C.links.whatsapp)), waMark());
  }

  function contact() {
    return h("section", { class: "scene finish", id: "contato", "aria-labelledby": "contact-title", tabindex: "-1", "data-stop": "Contato" },
      h("div", { class: "finish__glow", "aria-hidden": "true" }),
      h("div", { class: "wrap finish__inner" },
        proposed(h("p", { class: "km km--center" }, h("span", { class: "km__t", text: "Próximo passo" }))),
        title("h2", "title--xl finish__title", C.contact.title, null, "contact-title"),
        h("p", { class: "finish__text", text: C.contact.text }),
        h("div", { class: "finish__actions" }, waBtn("primary magnetic btn--xl"),
          h("a", { class: "btn btn--ghost", href: C.links.email }, h("span", { class: "btn__label", text: "Enviar e-mail" }),
            h("span", { class: "sr-only", text: " para a PIVA: " + C.links.emailAddress })))));
  }

  function footer() {
    const ch = (href, lbl, title, paths) => h("li", null, h("a", Object.assign({ class: "channel lg-target", href, "aria-label": lbl, title }, ext(href)), paths === WA ? waMark() : icon(paths)));
    return h("footer", { class: "site-footer" },
      h("div", { class: "wrap site-footer__grid" },
        h("div", null,
          h("img", { class: "site-footer__logo", src: siteRoot + "assets/img/logo-piva-solutions-360.png", width: "360", height: "150", alt: "PIVA Solutions", loading: "lazy" }),
          h("p", { class: "site-footer__services", text: C.footerServices }),
          h("p", { class: "site-footer__legal", text: C.coverage }),
          h("p", { class: "site-footer__legal", text: "© " + new Date().getFullYear() + " PIVA Solutions. Todos os direitos reservados." }),
          h("p", { class: "site-footer__legal" }, h("a", { href: siteRoot + "privacidade/" }, "Política de Privacidade"))),
        h("div", null,
          h("p", { class: "site-footer__heading", id: "footer-contact", text: "Contato" }),
          h("ul", { class: "site-footer__channels", "aria-labelledby": "footer-contact" },
            ch(C.links.whatsapp, "Falar com a PIVA no WhatsApp (abre em nova aba)", "WhatsApp", WA),
            ch(C.links.email, "Enviar e-mail para a PIVA: " + C.links.emailAddress, "E-mail",
              ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"]),
            ch(C.links.instagram, "Abrir Instagram da PIVA, @pivasolutionss (abre em nova aba)", "Instagram", IG)))));
  }

  function productsPage() {
    const P = C.products;
    const shotId = (p) => p.id === "piva-agenda" ? "agenda" : p.id;
    const head = proposed(h("section", { class: "hero hero--page scene", id: "topo", "aria-labelledby": "products-title", "data-stop": "Produtos" },
      h("div", { class: "hero__beams", "aria-hidden": "true" }, h("span", { class: "beam beam--l" }), h("span", { class: "beam beam--r" })),
      h("div", { class: "wrap" },
        h("p", { class: "eyebrow" }, h("span", { class: "eyebrow__led", "aria-hidden": "true" }), P.page.label),
        h("h1", { class: "hero__title hero__title--page", id: "products-title" },
          h("span", { class: "line" }, h("span", { class: "line__in", text: P.page.title })), " ",
          h("span", { class: "line line--accent" }, h("span", { class: "line__in", text: P.page.titleAccent }))),
        h("p", { class: "hero__lead", text: P.page.lead }))));
    const catalog = h("section", { class: "scene catalog", id: "catalogo", "aria-labelledby": "catalog-title", tabindex: "-1", "data-stop": "Catálogo" },
      h("div", { class: "wrap" },
        km(1, "Catálogo"),
        h("h2", { class: "title title--md", id: "catalog-title", text: "Catálogo de produtos" }),
        h("ul", { class: "catalog__grid" }, P.catalog.map((p) => proposed(h("li", { class: "product lg-target" },
          h("div", { class: "product__shot" }, h("img", { src: "assets/projetos/" + shotId(p) + "-desk.jpg", width: "1440", height: "900", alt: C.projects.items.find((x) => x.id === shotId(p)).shots.desk, loading: "lazy" })),
          h("div", { class: "product__body" },
            h("p", { class: "car__meta" }, h("span", { class: "car__kind", text: p.segment }), h("span", { class: "chip chip--soft", text: p.status })),
            h("h3", { class: "product__name", id: p.id, tabindex: "-1", text: p.name }),
            h("p", { text: p.summary }),
            p.showcase ? h("a", { class: "link", href: "#" + p.id + "-showcase" }, "Ver apresentação", arrow())
              : p.url ? h("a", { class: "link", href: p.url }, "Conhecer o PIVA Agenda", arrow()) : null))))),
        h("p", { class: "aside", text: "Para comparar as soluções, veja como cada uma atende sua rotina de vendas ou de reservas." })));
    const out = [head, catalog];
    for (const p of P.catalog.filter((x) => x.showcase)) out.push(showcase(p));
    out.push(contact());
    return out;
  }

  function showcase(p) {
    const tabs = h("div", { class: "tabs", role: "tablist", "aria-label": "Superfícies do " + p.name });
    const panels = [];
    p.surfaces.forEach((sf, i) => {
      const tabId = p.id + "-tab-" + i, panelId = p.id + "-panel-" + i;
      tabs.append(h("button", { class: "tab lg-target", role: "tab", type: "button", id: tabId, "aria-controls": panelId, "aria-selected": String(i === 0), tabindex: i === 0 ? "0" : "-1" },
        h("span", { class: "tab__n", "aria-hidden": "true", text: String(i + 1).padStart(2, "0") }), h("span", { class: "tab__name", text: sf.name }), h("span", { class: "tab__who", text: sf.who })));
      panels.push(h("div", { class: "panel", role: "tabpanel", id: panelId, "aria-labelledby": tabId, tabindex: "0", hidden: i !== 0 },
        h("div", { class: "panel__copy" }, h("p", { class: "chip chip--soft", text: sf.included }), h("h3", { class: "panel__title", text: sf.name }), h("p", { text: sf.text })),
        sf.shot ? shot(sf) : mock(i)));
    });
    return proposed(h("section", { class: "scene showcase", id: p.id + "-showcase", "aria-labelledby": p.id + "-st", tabindex: "-1", "data-stop": p.name },
      h("div", { class: "wrap" },
        km(2, "Product Showcase"),
        title("h2", "title--lg", p.name, p.segment + ".", p.id + "-st"),
        h("p", { class: "intro", text: p.summary }),
        h("div", { class: "showcase__stage" }, tabs, panels),
        h("ul", { class: "proof proof--col" }, p.principles.map((t) => h("li", null, check(), t))),
        h("div", { class: "finish__actions" }, waBtn("primary magnetic"), btn("Ver a demonstração", "https://piva-motors.pivasolutions.com.br", " do PIVA Motors (abre em nova aba)", "ghost")),
        h("a", { class: "link", href: "sites-para-revendas/" }, "Conhecer os sites para lojas de veículos", arrow()),
        h("p", { class: "aside", text: "Telas reais da demonstração do PIVA Motors. Os veículos, preços e números são dados ilustrativos da demonstração." }))));
  }

  function shot(sf) {
    return h("figure", { class: "device device--shot" },
      h("div", { class: "device__bar", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("span", { class: "device__url", text: "piva-motors.pivasolutions.com.br" })),
      h("img", { src: "assets/projetos/" + sf.shot + ".jpg", width: "1440", height: "900", loading: "lazy", decoding: "async",
        alt: "Tela real da demonstração do PIVA Motors: " + sf.name + "." }));
  }

  function mock(kind) {
    const bars = (n, cls) => Array.from({ length: n }, () => h("span", { class: cls }));
    let inner;
    if (kind === 0) inner = h("div", { class: "mock mock--site" }, h("div", { class: "mock__search" }, h("span", { class: "mock__line w60" }), h("span", { class: "mock__pill" })),
      h("div", { class: "mock__grid" }, Array.from({ length: 6 }, () => h("div", { class: "mock__card" }, h("span", { class: "mock__img" }), h("span", { class: "mock__line w80" }), h("span", { class: "mock__line w50" })))));
    else if (kind === 1) inner = h("div", { class: "mock mock--admin" }, h("div", { class: "mock__side" }, bars(6, "mock__line w70")),
      h("div", { class: "mock__main" }, Array.from({ length: 6 }, () => h("div", { class: "mock__row" }, h("span", { class: "mock__thumb" }), bars(3, "mock__line w40"), h("span", { class: "mock__pill" })))));
    else inner = h("div", { class: "mock mock--dash" },
      h("div", { class: "mock__gauges" }, [0.35, 0.62, 0.48].map((v) => ring("ring--mini", v))),
      h("div", { class: "mock__chart" }, [38, 62, 45, 80, 58, 72, 50, 90].map((v) => { const b = h("span", { class: "mock__bar" }); b.style.setProperty("--h", v + "%"); return b; })));
    return h("div", { class: "device", "aria-hidden": "true" }, h("div", { class: "device__bar" }, h("i"), h("i"), h("i")), inner);
  }

  const main = body.querySelector("main#conteudo") || h("main", { id: "conteudo" });
  if (page === "produtos") main.append(...productsPage());
  if (page === "home") main.append(...home());

  const stops = [...main.querySelectorAll("[data-stop]")].map((el) => ({ id: el.id, label: el.dataset.stop, el }));
  const scenery = h("div", { class: "scenery", "aria-hidden": "true" }, h("span", { class: "scenery__glow" }), h("span", { class: "scenery__grain" }));
  body.prepend(h("a", { class: "skip-link", href: "#conteudo" }, "Pular para o conteúdo"), header());
  body.append(...[scenery, page === "home" ? null : road(stops), main, footer(), fab()].filter(Boolean));
}
