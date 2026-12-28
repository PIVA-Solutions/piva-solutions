# Evidências das correções da auditoria de 23/12/2026

Base: `main` em `8e535d0`. Branch: `auditoria/2026-12-23`. Prévia: repositório `piva-solutions-staging`, commit `be8bbc9`. Nada foi publicado em produção.

## Revisão de SEO em prévia isolada

A branch `seo/auditoria-2026-12-23` parte de `d1dd8dc`. O endereço público de staging indicado acima é da revisão anterior. A retirada do serviço foi validada em ambiente separado, sem atualizar aquele endereço.

- **P9** — Início perdeu a seção, o botão e a mensagem do serviço Computer Performance. Início, Produtos, Criação de sites, Landing pages, Sistemas, Automações, Revendas, Agenda, Barbearias e Estética perderam a oferta no menu e no rodapé. RG Performance foi preservado. Privacidade e 404 permanecem iguais à revisão anterior.
- **Validação** — build e testes passaram. Em servidor local de prévia, 12 arquivos HTML com HTTP 200, noindex, zero chamadas ao Umami e sem rolagem lateral a 320 e 1366 px. Imagens decodificadas, links internos conferidos e 37 ocorrências de capturas com descrição. Imagem de compartilhamento de 53.603 bytes e ícone com HTTP 200.
- **Comparação com 8e535d0** — permanecem válidas as 11 linhas abaixo, inclusive as descrições. A 404 continua com noindex e sem canônica. Sitemap e robots de produção preservados. Sem alteração nos sites de terceiros ou publicação em produção.

## O que mudou na etapa anterior

| Item | Mudança |
|---|---|
| A1 (P2) | As 16 capturas da vitrine da página inicial e as 2 do catálogo de produtos ganharam descrição. Elas também deixaram de ficar escondidas dos leitores de tela. O símbolo do cabeçalho continua com `alt=""`. |
| A2 (P1) | Nova imagem de compartilhamento de 1200 x 630, com 53,6 KB, em quatro páginas. É uma proposta e aguarda aprovação. |
| A3 (P5) | Privacidade usa a mesma CSP das páginas do build. O estilo e o script foram para arquivos próprios. O texto não mudou. |
| A4 (P6) | `favicon.ico` na raiz, com 16, 32 e 48 px, gerado do símbolo existente. |
| A5 (O1) | `docs/README.md` reescrito e árvore de pastas do `README.md` corrigida. |
| Apoio | `tools/staging.cjs` gera a cópia de staging. `npm test` passou a conferir descrições, CSP, imagem de compartilhamento e `favicon.ico`. |

## Página por página

| Página | Mudança |
|---|---|
| Início | Descrição de 16 capturas e imagem de compartilhamento |
| Produtos | Descrição de 2 capturas e imagem de compartilhamento |
| Criação de sites | Imagem de compartilhamento |
| Privacidade | Imagem de compartilhamento, CSP, estilo e script em arquivos próprios |
| Landing pages, revendas, sistemas, automações, PIVA Agenda, barbearias, estética e 404 | Sem mudança |

## Como foi conferido

Na prévia, com Chromium, em telas de 320 e 1366 px:

- As 12 páginas respondem 200 com `noindex`. Um endereço inexistente responde 404.
- Nenhuma chamada ao Umami, nenhum erro de JavaScript ou de CSP e nenhuma rolagem lateral.
- Nenhum link interno quebrado, nenhuma imagem faltando e nenhuma captura sem descrição.
- A imagem de compartilhamento e o `favicon.ico` respondem 200.

Em ambiente local:

- `npm test` passa e o build repetido dá o mesmo resultado.
- Início, Produtos e Privacidade foram abertas com a CSP de produção e o envio ao Umami interceptado: nenhum erro e uma visualização simulada em cada.

### Títulos, H1 e canônicas, antes e depois

A comparação foi entre a `main`, a branch e a prévia. As descrições também são idênticas nas 11 páginas do sitemap. `sitemap.xml`, `robots.txt` e `404.html` não mudaram.

| Página (canônica) | Título | H1 | Resultado |
|---|---|---|---|
| `/` | Sites, sistemas web e automações para empresas \| PIVA Solutions | Criação de sites, sistemas e automações | Igual |
| `/criacao-de-sites/` | Criação de sites em São Paulo e em todo o Brasil \| PIVA | Criação de sites profissionais | Igual |
| `/landing-pages/` | Criação de landing pages para campanhas \| PIVA Solutions | Criação de landing pages | Igual |
| `/sites-para-revendas/` | Sites para lojas de veículos e revendas \| PIVA Solutions | Sites para lojas de veículos | Igual |
| `/desenvolvimento-de-sistemas/` | Desenvolvimento de sistemas web sob medida \| PIVA Solutions | Sistemas web sob medida | Igual |
| `/automacoes/` | Automação de processos para pequenas empresas \| PIVA Solutions | Automação de processos | Igual |
| `/produtos.html` | PIVA Motors e PIVA Agenda \| Produtos PIVA Solutions | Produtos PIVA Estoque e agendamento online | Igual |
| `/piva-agenda/` | PIVA Agenda \| Sistema de agendamento online para seu site | Agendamento online no seu site | Igual |
| `/sites-para-barbearias/` | Sites para barbearias com agendamento online \| PIVA Solutions | Sites para barbearias | Igual |
| `/sites-para-clinicas-de-estetica/` | Sites para clínicas de estética \| PIVA Solutions | Sites para clínicas de estética | Igual |
| `/privacidade/` | Política de Privacidade · PIVA Solutions | Política de Privacidade | Igual |

## C1: crédito no rodapé dos sites de clientes

Texto visível: **Desenvolvido por PIVA Solutions**

```html
<a href="https://pivasolutions.com.br/" target="_blank" rel="noopener">Desenvolvido por PIVA Solutions</a>
```

Exemplo para crédito editorial voluntário, sujeito à autorização específica de cada cliente. Não exigir o link nem distribuí-lo em massa. Se for contrapartida comercial, usar rel="sponsored noopener". Cada site depende de aprovação no próprio repositório. [Orientação do Google](https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br).

## O que ficou de fora

- Prévia real do link no WhatsApp: só dá para testar depois da publicação, porque o endereço da imagem é o de produção.
- Leitor de tela, Safari, Firefox e aparelho real não foram testados.
- Conteúdo que depende de decisão da PIVA não foi alterado nesta rodada.

## Rodada 2 — Frontend (23/12/2026)

Branch `front/auditoria-2026-12-23`, criada a partir de `seo/auditoria-2026-12-23` (`0792e77`). Nada foi publicado.

| Item | Situação |
|---|---|
| 1. Fabiano na vitrine | O Paulo decidiu em 23/12: "Manter, mas sem citar o evento!". As capturas atuais mostram "Nome do evento", "20 de dezembro" e "Ao vivo". A proposta de texto e de captura recortada foi enviada a ele, e nada foi aplicado ainda. |
| 2. Atendimento presencial | Aplicado conforme `SEO/2026-12-23-auditoria-seo/ESPECIFICACAO-PARA-FRONT-E-BACK.md`. O Paulo aprovou as variações em 23/12 (mensagem do integrador). Veja a seção abaixo. |
| 3. Imagem de compartilhamento | **APROVADA pelo Paulo em 23/12** ("Aprovo a arte"), sem ajuste: `compartilhar-piva-1200x630.jpg` deixa de ser proposta. Ela não cita o Computer Performance. Nenhuma sobra do Computer Performance no texto visível das 12 páginas: `npm test` já confere isso. |
| 4. Prova de cliente | Espaço projetado em `docs/propostas/depoimento.html`, fora de `site/`, com prints de 320 e 1366 px. Só lugares vazios marcados, sem frase, nome ou número. |
| 5. Conferência visual | Veja abaixo. |

### Conferência visual (local, Chrome, 320, 768 e 1366 px, 12 páginas incluindo o 404)

- Nenhuma rolagem lateral, nenhuma imagem quebrada e nenhum erro de JavaScript. O único 404 é o da página inexistente, que é o esperado.
- Rodapé e menu sem item vazio onde saiu o Computer Performance.
- Foco visível nos 8 primeiros elementos de cada página. A vitrine tem foco de 3 px e anda pelo teclado: as setas levam do projeto 1 ao 3 de 8.
- Com "reduzir movimento", nenhuma animação infinita fica rodando.
- **Corrigido:** em `/piva-agenda/` em 320 px, o botão "Pedir demonstração pelo WhatsApp" não quebrava linha. Ele alargava a coluna e cortava o título e o texto do contato. Agora os botões quebram linha em telas de até 480 px, e a coluna do contato não passa da tela (`site/assets/css/site.css`).
- **Para o Backend:** o `site.css` continua com `?v=2.0.0` em todas as páginas. Para quem já visitou o site, o cache pode segurar a versão antiga até a versão subir.

Não testado: aparelho real, Safari, Firefox e leitor de tela.

### Atendimento presencial (texto visível)

Foram trocadas só as frases sobre a forma de atendimento. O resto de cada trecho ficou como estava.

| Onde | Fonte alterada |
|---|---|
| Contato (Início e Produtos): primeira frase trocada pelo texto aprovado | `tools/content.cjs` (`contact.text`) |
| Pergunta "Preciso estar em São Paulo para contratar a PIVA?" | `tools/content.cjs` (o resto da resposta foi mantido) |
| Rodapé das 10 páginas comerciais | `tools/content.cjs` (`coverage`) |
| Criação de sites, Sistemas, Automações, Revendas, PIVA Agenda, Barbearias e Clínicas de estética: as 7 frases da especificação | HTML de cada página em `site/` |
| Landing pages | Só o rodapé |

Conferência:
- Título, descrição, H1, canônica e JSON-LD das 12 páginas são idênticos aos de `f1b6b37`, comparados por script.
- Nenhum texto novo cita escritório, sede, bairro, horário ou prazo. As duas menções a "bairro" que já existiam falam do negócio do cliente.
- `npm test` passa. Nenhuma rolagem lateral nem erro em 320, 768 e 1366 px. O rodapé fica legível em 320 px.
- Dado estruturado (parte Backend da especificação): não foi mexido.

## Integração com a `main` (28/12/2026)

A `main` (`246fbe8`, com a origem do Umami e o atalho `/ig/`) entrou nesta branch por merge. O único conflito foi em Privacidade: ficaram a CSP e os arquivos próprios desta branch e o `umami.js?v=2` da `main`. Nada foi publicado em produção.

| Item | Situação |
|---|---|
| Fabiano | Aprovado pelo Paulo em 28/12. Captura recortada, sem nome do evento e sem data, cartão sem celular e texto novo. O exemplo de Landing pages também deixou de citar o evento. As capturas antigas saíram do site. |
| Atalho `/ig/` | Já estava na `main` e veio no merge. |
| Cache | `site.css` e `site.js` em `?v=2.1.0`; `styles.css` (404) em `?v=1.1.0`. |
| Testes | `npm run build` e `npm test` passam, com os testes de privacidade e de origem. O teste agora impede o cartão do Fabiano de citar o evento. |

Conferência no staging (`d4bde77`), com Chromium, em 320, 768 e 1366 px, nas 12 páginas:

- HTTP 200, `noindex`, nenhuma chamada ao Umami, nenhum erro e nenhuma rolagem lateral. Endereço inexistente responde 404.
- Nenhuma menção a Computer Performance no HTML. Texto do atendimento presencial nos lugares da especificação.
- Imagem de 1200 x 630 em Início, Produtos, Criação de sites e Privacidade. Nenhuma captura sem descrição. `favicon.ico` responde 200.
- Título, descrição, H1 e canônica idênticos aos do site no ar nas 11 páginas do sitemap, comparados por script.

Não testado: aparelho real, Safari, Firefox e leitor de tela.

### Publicação (28/12/2026)

O Paulo deu o OK e a branch entrou na `main` em `243b06e`. Conferência em `https://pivasolutions.com.br/` com o mesmo script do staging: 12 páginas em 320, 768 e 1366 px, sem problema. As 11 páginas do sitemap estão sem `noindex` e com o Umami ligado (envios interceptados no teste, sem contar visita). Títulos, descrições, H1 e canônicas iguais aos de antes da publicação. `/ig/` leva à página inicial com as UTMs e gera um envio. As capturas antigas do Fabiano respondem 404.
