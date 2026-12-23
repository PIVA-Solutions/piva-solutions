# Documentação do repositório

Este repositório é a fonte do site [pivasolutions.com.br](https://pivasolutions.com.br/). A pasta `site/` guarda o resultado pronto e é a única publicada.

## O site

São 12 páginas em HTML, CSS e JavaScript próprios, sem framework:

| Página | Arquivo |
|---|---|
| Início | `site/index.html` |
| Criação de sites | `site/criacao-de-sites/index.html` |
| Landing pages | `site/landing-pages/index.html` |
| Sites para revendas | `site/sites-para-revendas/index.html` |
| Sistemas sob medida | `site/desenvolvimento-de-sistemas/index.html` |
| Automação de processos | `site/automacoes/index.html` |
| Produtos | `site/produtos.html` |
| PIVA Agenda | `site/piva-agenda/index.html` |
| Sites para barbearias | `site/sites-para-barbearias/index.html` |
| Sites para clínicas de estética | `site/sites-para-clinicas-de-estetica/index.html` |
| Privacidade | `site/privacidade/index.html` |
| Erro 404 | `site/404.html` (fora do build e do sitemap) |

## Build

Use Node 24 (testado na versão 24.19).

```
npm ci
npm run build
npm test
```

O build lê os arquivos de `site/`, aplica as fontes de `tools/` e grava o resultado em `site/`. Rodar duas vezes dá o mesmo resultado.

| Para mudar | Edite |
|---|---|
| Textos da página inicial, de produtos, do menu, do rodapé e da vitrine | `tools/content.cjs` |
| Estrutura do cabeçalho, do rodapé, da página inicial e de produtos | `tools/layout.cjs` |
| Pergunta extra e links relacionados das páginas de serviço, trilhas, imagem de compartilhamento e `favicon.ico` | `tools/build.cjs` |
| Conteúdo principal das páginas de serviço | o `<main>` do próprio arquivo em `site/` (o build preserva) |
| Texto da política de privacidade | `site/privacidade/index.html` |
| Estilo da política de privacidade | `tools/privacidade.css` e `tools/crumbs.css` |
| Imagem de compartilhamento | `tools/compartilhar.html` (as instruções estão no arquivo) |
| Títulos, descrições e dados estruturados da página | o `<head>` do arquivo em `site/` |

O título de Produtos e as trilhas (`BreadcrumbList`) são exceções: vêm de `tools/build.cjs`. As capturas em JPG dão origem às variantes WebP.

`npm test` confere canônicas, títulos e descrições sem repetição, um H1 por página, links internos, imagens, descrição das capturas, política de segurança (CSP), trilhas e `favicon.ico`.

Ao mudar um arquivo de `site/assets/css/` ou `site/assets/js/`, atualize o parâmetro `?v=` para evitar cache antigo.

## Scripts do site

| Arquivo em `site/assets/js/` | Função |
|---|---|
| `site.js` | Menu, vitrine, abas e animações |
| `agenda-demo.js` | Simulação de horários do PIVA Agenda |
| `estimativa.js` | Calculadora de tempo em Automações |
| `proposta.js` | Montador de pedido em Barbearias e Estética |
| `privacidade.js` | Ano do rodapé em Privacidade |
| `umami.js` | Medição de visitas e cliques |

## Medição

O site usa o Umami Cloud, sem cookies. `umami.js` só envia dados no domínio de produção e é o único acesso a terceiros. A página de privacidade descreve a coleta. Não adicione outro script de medição sem decisão da PIVA.

## Staging

O staging fica no repositório `piva-solutions-staging`, branch `staging`, com `noindex` e sem coleta.

1. Clone o repositório de staging em uma pasta fora deste.
2. Depois do build, rode `node tools/staging.cjs <pasta do clone>`.
3. Confira a diferença, faça o commit e envie para a branch `staging`.
4. Revise as 12 páginas na prévia. Nunca copie arquivos do staging para a produção.

## Publicação

- Trabalhe em uma branch. Enviar a branch ao GitHub é livre e serve de backup.
- **A `main` só recebe merge com o OK do Paulo.** O workflow `.github/workflows/deploy-pages.yml` publica `site/` no GitHub Pages a cada push na `main` que altere essa pasta ou o próprio workflow.
- O domínio é `https://pivasolutions.com.br`. O `www` redireciona para ele.
- O workflow não usa segredos.

## Regras

- O repositório é público. Não guarde segredos, credenciais, dados de clientes ou rascunhos internos.
- Não publique número, depoimento, resultado ou cliente sem confirmação.

## Outros documentos

- [SEO.md](SEO.md): auditoria e estratégia de 18/12/2026.
- [SEO-RODADA-2.md](SEO-RODADA-2.md): segunda rodada, de 22/12/2026.
- [EVIDENCIAS-AUDITORIA-2026-12-23.md](EVIDENCIAS-AUDITORIA-2026-12-23.md): correções da auditoria de 23/12/2026.

## Créditos

Ícones de e-mail e Instagram: geometria baseada em [Lucide](https://lucide.dev) (ISC License, © Lucide Contributors).
