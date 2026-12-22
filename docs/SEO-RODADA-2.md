# SEO e desempenho do site institucional

Revisão de 22/12/2026. Base de produção 4baf561. [Staging para revisão](https://piva-solutions.github.io/piva-solutions-staging/) publicado em 5441a81.

## O que mudou

- Início e Produtos tinham uma versão resumida dentro de noscript. Agora o HTML inclui a página completa e os links do menu. O JavaScript controla as interações. A frase original do início continua no texto de apresentação e o H1 explica os serviços.
- O título de Produtos identifica PIVA Motors e PIVA Agenda. O catálogo mantém os estados de demonstração e desenvolvimento. Os projetos mostram o uso das soluções sem afirmar resultados comerciais.
- As dez páginas internas têm trilha de navegação visível e BreadcrumbList correspondente. As oito páginas comerciais ganharam uma pergunta específica e duas opções de navegação relacionadas. A política de privacidade manteve o texto e ganhou links relativos compatíveis com a prévia.
- Imagens responsivas WebP com originais preservados. A captura móvel da Dominari mantém as variantes aprovadas. A galeria adia a renderização fora da área visível. O título principal não depende de animação para ficar legível. A rolagem agrupa as leituras de posição antes das alterações visuais.

## Medições móveis

Medianas de três carregamentos independentes por URL e versão. Chrome headless local em Windows, janela de 390 × 844, escala 2, CPU limitada em 3×, latência configurada em 80 ms, 500.000 bytes/s de download e 150.000 bytes/s de upload. Servidor local com gzip para HTML, CSS e JS. Observação até 1,8 segundo após load, sem rolar. Os bytes representam a soma de encodedBodySize do documento e dos recursos iniciados nessa janela. As duas versões têm a mesma proteção do Umami contra execução fora de produção.

| Página | LCP anterior (ms) | LCP revisão (ms) | Antes (bytes) | Revisão (bytes) |
|---|---:|---:|---:|---:|
| Início | 1768 | 616 | 49977 | 46636 |
| Criação de sites | 612 | 588 | 266175 | 94190 |
| Landing pages | 680 | 564 | 226346 | 99832 |
| Revendas | 500 | 544 | 409740 | 129373 |
| Sistemas | 568 | 544 | 300536 | 96630 |
| Automações | 516 | 580 | 147410 | 60593 |
| Produtos | 1040 | 724 | 246370 | 86203 |
| Privacidade | 224 | 228 | 14356 | 14688 |
| PIVA Agenda | 528 | 504 | 147931 | 61153 |
| Barbearias | 536 | 536 | 152687 | 65628 |
| Clínicas de estética | 516 | 544 | 125517 | 64125 |

Soma de uma visita inicial por página caiu de 2.087.045 para 819.051 bytes (60,8%). O LCP mede a exibição do maior conteúdo visível. Melhorou em seis páginas, ficou estável em uma e subiu entre 4 e 64 ms nas outras quatro. Três rodadas não permitem estabelecer a causa dessas pequenas diferenças. Privacidade ganhou 332 bytes. CLS observado na janela inicial foi zero em todas as medições. INP, experiência real dos visitantes e posicionamento no Google dependem de dados de campo.

## Verificações

- Nas 11 páginas publicadas em staging, HTTP 200, HTML equivalente ao artefato de revisão, noindex, canonical de produção, sem carregamento ou requisições do Umami. O repositório de prévia não recebe o sitemap de produção.
- Em ambiente local foram testados 320 e 1366 px com JavaScript e 390 px sem JavaScript. Sem rolagem horizontal da página. Verificados H1, URLs, fragmentos internos, imagens, títulos e descrições distintos, JSON-LD e navegação.
- Exercitados menu móvel, filtros do portfólio, abas dos produtos, calculadora de automação, simulador comercial de horários e montadores de orçamento. A mensagem pré-preenchida foi comparada ao texto de cada montador sem enviar WhatsApp.

## Manutenção

A partir da raiz do repositório, use Node 24 e npm ci. Para editar a home, os produtos ou o menu, use tools/content.cjs e tools/layout.cjs. Nas páginas comerciais, edite o conteúdo principal em site/ e as perguntas adicionais e links relacionados em tools/build.cjs. Os JPEGs originais alimentam a geração das variantes. Rode npm run build e npm test antes do commit. A pasta site contém o resultado pronto. O fluxo de publicação da main permanece igual.

Após aprovação, publicar a partir do código da branch de SEO. A cópia de staging tem noindex e coleta desativada. Não transferir os arquivos de staging para produção.
