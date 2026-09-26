# Documentação do repositório

## Site

`site/` é um site estático: HTML e CSS, sem framework, sem etapa de build, sem JavaScript e sem requisições a terceiros.

| Arquivo | Função |
|---|---|
| `site/index.html` | Página institucional |
| `site/404.html` | Página de erro |
| `site/robots.txt`, `site/sitemap.xml` | Indexação |
| `site/assets/css/styles.css` | Estilos |
| `site/assets/img/` | Logo, símbolo e ícones do site |

Para visualizar localmente, a partir da raiz do repositório:

```
python -m http.server 8000 --directory site
```

Abrir http://localhost:8000/.

## Publicação

O workflow `.github/workflows/deploy-pages.yml` publica **somente** a pasta `site/` no GitHub Pages, usando as actions oficiais (`configure-pages`, `upload-pages-artifact`, `deploy-pages`). Ele roda a cada push na `main` que altere `site/` ou o próprio workflow, e também pode ser disparado manualmente.

- Domínio: `https://pivasolutions.com.br` (o `www` redireciona para o domínio principal).
- Não há secrets no workflow; as permissões são as mínimas exigidas pelo GitHub Pages.

## Regras

- Nada de segredos, credenciais ou dados de clientes neste repositório (ele é público).
- Não adicionar scripts de rastreamento, analytics ou cookies sem decisão da PIVA.
- Ao alterar o CSS, atualizar o parâmetro de versão (`styles.css?v=`) no HTML para evitar cache antigo.

## Créditos

Ícones de e-mail e Instagram: geometria baseada em [Lucide](https://lucide.dev) (ISC License, © Lucide Contributors).
