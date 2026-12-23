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
    const hud = h("div", { class: "hud", "aria-hidden": "true" }, ring("ring--hud"), h("span", { class: "hud__pct", text: "0%" }));
    const cta = h("a", Object.assign({ class: "header-cta lg-target", href: C.links.whatsapp }, ext(C.links.whatsapp)),
      "Falar com a PIVA", h("span", { class: "sr-only", text: " no WhatsApp (abre em nova aba)" }));
    const el = h("header", { class: "site-header" },
      h("div", { class: "site-header__bar" }, brand, nav, hud, cta, menuBtn),
      h("div", { class: "progress", "aria-hidden": "true" }, h("span", { class: "progress__fill" })));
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

  function hero() {
    const H = C.hero;
    const marquee = h("div", { class: "marquee", "aria-hidden": "true" },
      h("div", { class: "marquee__track" }, [0, 1, 2, 3].flatMap(() => C.strip.map((x) => h("span", { class: "marquee__item" }, h("span", { class: "plate", text: x }), h("span", { class: "marquee__sep" }))))));

    const cmds = [["piva diagnostico", H.proof[0]], ["piva build --sob-medida", H.proof[1]], ["piva deploy", H.proof[2]]];
    const term = h("div", { class: "term lg-static", "aria-hidden": "true" },
      h("div", { class: "term__bar" }, h("i"), h("i"), h("i"), h("span", { class: "term__title", text: "~/seu-negocio — zsh" })),
      h("div", { class: "term__body" },
        cmds.flatMap(([c, ok]) => [
          h("p", { class: "term__line term__cmd", "data-type": c }, h("span", { class: "term__ps", text: "$" }), h("span", { class: "term__txt" })),
          h("p", { class: "term__line term__ok" }, h("span", { class: "term__check", text: "✓" }), ok)]),
        h("p", { class: "term__line term__live" }, h("span", { class: "term__dot" }), "seu-negocio.com.br", h("span", { class: "term__tag", text: "online" })),
        h("p", { class: "term__line term__cursor-line" }, h("span", { class: "term__ps", text: "$" }), h("span", { class: "term__cursor" }))));
    const win = h("div", { class: "win lg-static", "aria-hidden": "true" },
      h("div", { class: "win__bar" }, h("i"), h("i"), h("i"), h("span", { class: "win__url", text: "seu-negocio.com.br" })),
      h("div", { class: "win__body" },
        h("span", { class: "wf wf--nav" }), h("span", { class: "wf wf--hero" }), h("span", { class: "wf wf--line" }), h("span", { class: "wf wf--line wf--short" }),
        h("span", { class: "wf wf--btn" }),
        h("div", { class: "wf-grid" }, h("span", { class: "wf wf--card" }), h("span", { class: "wf wf--card" }), h("span", { class: "wf wf--card" }))));
    return h("section", { class: "hero scene", id: "topo", "aria-labelledby": "hero-title", "data-stop": "Início" },
      h("div", { class: "hero__mesh", "aria-hidden": "true" }),
      h("div", { class: "wrap hero__grid" },
        h("div", { class: "hero__copy" },
          h("p", { class: "eyebrow" }, h("span", { class: "eyebrow__led", "aria-hidden": "true" }), H.eyebrow),
          h("h1", { class: "hero__title", id: "hero-title" },
            h("span", { class: "line" }, h("span", { class: "line__in", text: H.title })), " ",
            h("span", { class: "line line--accent" }, h("span", { class: "line__in", text: H.titleAccent }))),
          h("p", { class: "hero__lead", text: H.lead }),
          h("div", { class: "hero__actions" }, waBtn("primary magnetic"), proposed(btn("Ver projetos", "#projetos", null, "ghost"))),
          h("ul", { class: "proof", "aria-label": "Como a PIVA trabalha" }, H.proof.map((p) => h("li", null, check(), p)))),
        h("div", { class: "hero__stage" }, win, term)),
      h("ul", { class: "sr-only", "aria-label": "Serviços" }, C.strip.map((x) => h("li", { text: x }))),
      marquee);
  }

  function problem() {
    const P = C.problem;
    return h("section", { class: "scene problem", id: "problema", "aria-labelledby": "problem-title", tabindex: "-1", "data-stop": "Problema" },
      h("div", { class: "wrap problem__grid" },
        h("div", { class: "problem__head" },
          proposed(km(1, "O problema")),
          title("h2", "title--lg", P.title, P.titleAccent, "problem-title"),
          h("p", { class: "intro", text: P.intro })),
        h("div", { class: "console lg-static" },
          proposed(h("div", { class: "console__bar", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("span", { text: "console · presença digital" }))),
          h("ul", { class: "alerts" }, P.pains.map((p, i) => h("li", { class: "alert", vars: { "--i": i } },
            h("span", { class: "alert__tag", "aria-hidden": "true", text: "aviso" }),
            h("p", { text: p }))))),
        h("p", { class: "statement fill-text", id: "problem-close" }, P.close, " ", h("span", { class: "title__accent", text: P.closeAccent }))));
  }

  function solutions() {
    const S = C.solutions;
    const icons = [
      ["M3 5h18v14H3z", "M3 9h18", "M6 7h.01", "M9 7h.01"],
      ["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6", "M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"],
      ["M5 6h4v4H5z", "M15 14h4v4h-4z", "M9 8h3a2 2 0 0 1 2 2v4", "M12 13l2 2 2-2"]];
    return h("section", { class: "scene solutions", id: "solucoes", "aria-labelledby": "solutions-title", tabindex: "-1", "data-stop": "Soluções" },
      h("div", { class: "wrap" },
        km(2, S.label),
        title("h2", "title--lg", S.title, null, "solutions-title"),
        h("div", { class: "lanes" }, S.offers.map((o, i) => h("article", { class: "lane lg-target" + (o.main ? " lane--main" : "") },
          h("span", { class: "lane__icon", "aria-hidden": "true" }, icon(icons[i])),
          h("div", { class: "lane__body" },
            o.tag ? h("p", { class: "chip", text: o.tag }) : proposed(h("p", { class: "chip chip--on", text: "Ponto de partida" })),
            h("h3", { class: "lane__title" }, h("a", { class: "link", href: o.href }, o.title, arrow())),
            h("p", { text: o.text })),
          h("span", { class: "lane__beam", "aria-hidden": "true" })))),
        h("p", { class: "aside", text: S.close })));
  }

  function projects() {
    const P = C.projects;
    const groups = [["todos", "Todos"], ["clientes", "Clientes"], ["produtos", "Produtos PIVA"]];
    const track = h("ul", { class: "garage__track", id: "garage-track", tabindex: "0", "aria-label": "Projetos (role para o lado)" },
      P.items.map((p, i) => h("li", { class: "bay", "data-group": p.group, vars: { "--i": i } },
        h("article", { class: "car lg-target", "aria-labelledby": "proj-" + p.id },
          h("div", { class: "car__stage" },
            h("span", { class: "car__grid", "aria-hidden": "true" }),
            h("div", { class: "car__screen" },
              h("span", { class: "car__bar", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("span", { class: "car__url", text: p.host })),
              h("img", { src: "assets/projetos/" + p.id + "-desk.jpg", width: "1440", height: "900", alt: p.shots.desk, loading: "lazy", decoding: "async" })),
            h("div", { class: "car__phone" }, h("img", { srcset: p.phoneSrcset, src: "assets/projetos/" + p.id + "-mob.jpg", width: "390", height: "844", alt: p.shots.mob, loading: "lazy", decoding: "async" })),
            h("span", { class: "car__floor", "aria-hidden": "true" })),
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

    const section = proposed(h("section", { class: "scene garage", id: "projetos", "aria-labelledby": "projects-title", tabindex: "-1", "data-stop": "Projetos" },
      h("div", { class: "wrap garage__head" },
        h("div", null, km(3, P.label), title("h2", "title--lg", P.title, P.titleAccent, "projects-title"), h("p", { class: "intro", text: P.lead }),
          h("a", { class: "link", href: "criacao-de-sites/#sao-paulo" }, "Ver projetos em São Paulo", arrow())),
        h("div", { class: "garage__controls" }, filters, h("div", { class: "garage__nav" }, count, prev, next))),
      h("div", { class: "garage__rail" }, track)));

    return section;
  }

  function audience() {
    const A = C.audience;
    return h("section", { class: "scene audience", "aria-labelledby": "audience-title", id: "para-quem", tabindex: "-1", "data-stop": "Para quem é" },
      h("div", { class: "wrap audience__grid" },
        h("div", { class: "audience__head" }, km(4, A.label), title("h2", "title--lg", A.title, A.titleAccent, "audience-title"), waBtn("primary")),
        h("ul", { class: "signs" }, A.items.map((i, n) => h("li", { class: "sign", vars: { "--i": n } },
          h("span", { class: "sign__arrow", "aria-hidden": "true" }, icon(["M5 12h12M13 7l5 5-5 5"])), h("span", { text: i }))))));
  }

  function process() {
    const P = C.process;
    const rows = P.steps.map(([t], i) => h("li", { class: "pipe__row", "data-i": String(i) },
      h("span", { class: "pipe__st" }), h("span", { class: "pipe__name", text: t }), h("span", { class: "pipe__state" })));
    const pipe = h("div", { class: "pipe lg-static", "aria-hidden": "true" },
      proposed(h("div", { class: "pipe__bar" }, h("span", { class: "pipe__title", text: "pipeline · seu projeto" }), h("span", { class: "pipe__count" }))),
      h("ol", { class: "pipe__list" }, rows),
      h("div", { class: "pipe__progress" }, h("span")));
    const steps = h("ol", { class: "gears" }, P.steps.map(([t, d], i) => h("li", { class: "gear", "data-i": String(i) },
      h("span", { class: "gear__n", "aria-hidden": "true" }, String(i + 1).padStart(2, "0")),
      h("div", null, h("h3", { class: "gear__title", text: t }), h("p", { text: d })))));
    return h("section", { class: "scene process", id: "processo", "aria-labelledby": "process-title", tabindex: "-1", "data-stop": "Como trabalhamos" },
      h("div", { class: "wrap process__grid" },
        h("div", { class: "process__side" }, km(5, P.label), title("h2", "title--lg", P.title, null, "process-title"), pipe),
        h("div", null, steps, h("p", { class: "aside", text: P.note }))));
  }

  function why() {
    const W = C.why;
    return h("section", { class: "scene why", "aria-labelledby": "why-title", id: "diferenciais", tabindex: "-1", "data-stop": "Diferenciais" },
      h("div", { class: "wrap" },
        km(6, W.label),
        title("h2", "title--xl fill-text", W.title, null, "why-title"),
        h("ul", { class: "pillars" }, W.pillars.map(([t, d], i) => h("li", { class: "pillar lg-target" },
          h("span", { class: "pillar__n", "aria-hidden": "true", text: String(i + 1).padStart(2, "0") }),
          h("h3", { class: "pillar__title", text: t }), h("p", { text: d }))))));
  }

  function perf() {
    const P = C.perf;
    return h("section", { class: "scene perf", id: "performance", "aria-labelledby": "perf-title", tabindex: "-1", "data-stop": "Computer Performance" },
      h("div", { class: "wrap perf__row" },
        h("div", { class: "perf__icon", "aria-hidden": "true" }, icon(["M4 5h16v11H4z", "M8 20h8", "M12 16v4", "M8 12l2.5-3 2 2L16 8"])),
        h("div", { class: "perf__body" },
          h("p", { class: "km km--muted" }, h("span", { class: "km__t", text: P.label })),
          h("h2", { class: "perf__title", id: "perf-title", text: P.title }),
          h("p", { text: P.text }),
          h("ul", { class: "perf__trust" }, P.trust.map((t) => h("li", null, check(), t))),
          h("p", { class: "perf__scope", text: P.scope })),
        btn("Falar com a PIVA", C.links.whatsappPerf, " sobre Computer Performance no WhatsApp (abre em nova aba)", "ghost")));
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

  function faq() {
    return h("section", { class: "scene faq", id: "faq", "aria-labelledby": "faq-title", tabindex: "-1", "data-stop": "FAQ" },
      h("div", { class: "wrap faq__grid" },
        h("div", null, km(9, "FAQ"), title("h2", "title--lg", "Perguntas frequentes", null, "faq-title")),
        h("div", { class: "faq__sheet lg-static" }, C.faq.map(([q, a]) => {
          const p = h("p");
          const parts = a.split("{email}");
          p.append(parts[0]);
          if (parts.length > 1) p.append(h("a", { href: C.links.email, text: C.links.emailAddress }), parts[1]);
          return h("details", { class: "faq__item" }, h("summary", null, h("span", { text: q }), h("span", { class: "faq__plus", "aria-hidden": "true" })), h("div", { class: "faq__a" }, p));
        }))));
  }

  function footer() {
    const ch = (href, lbl, title, paths) => h("li", null, h("a", Object.assign({ class: "channel lg-target", href, "aria-label": lbl, title }, ext(href)), icon(paths)));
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
            ch(C.links.whatsappPlain, "Falar com a PIVA no WhatsApp (abre em nova aba)", "WhatsApp",
              ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z", "M9.5 8.6c.3-.7.6-.7.9-.7h.6c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .5-.1.6l-.6.7c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.7-.6c.2-.1.4-.2.6-.1l1.8.8c.3.1.4.3.4.5v.6c0 .3 0 .6-.7.9-.6.3-1.6.5-3.2-.3a9.6 9.6 0 0 1-4.2-4.2c-.8-1.6-.6-2.6-.3-3.2z"]),
            ch(C.links.email, "Enviar e-mail para a PIVA: " + C.links.emailAddress, "E-mail",
              ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"]),
            ch(C.links.instagram, "Abrir Instagram da PIVA, @pivasolutionss (abre em nova aba)", "Instagram",
              ["M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z", "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", "M17.5 6.5h.01"])))));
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
  if (page === "home") main.append(hero(), problem(), solutions(), projects(), audience(), process(), why(), perf(), contact(), faq());

  const stops = [...main.querySelectorAll("[data-stop]")].map((el) => ({ id: el.id, label: el.dataset.stop, el }));
  const scenery = h("div", { class: "scenery", "aria-hidden": "true" }, h("span", { class: "scenery__glow" }), h("span", { class: "scenery__grain" }));
  body.prepend(h("a", { class: "skip-link", href: "#conteudo" }, "Pular para o conteúdo"), header());
  body.append(scenery, road(stops), main, footer());
}
