# SEO da PIVA Solutions

Auditoria de 18/12/2026 · base local main 76ef16c · revisão antes da publicação

## Produção — confirmado

- HTTP 200 em [Início](https://pivasolutions.com.br/), [Produtos](https://pivasolutions.com.br/produtos.html) e [Privacidade](https://pivasolutions.com.br/privacidade/). Sem noindex ou X-Robots-Tag restritivo nas respostas verificadas. As três URLs são os únicos destinos do [sitemap](https://pivasolutions.com.br/sitemap.xml). O [robots.txt](https://pivasolutions.com.br/robots.txt) permite rastreamento e aponta para o XML.
- HTTP e www redirecionam com 301 para a raiz HTTPS sem www. /privacidade redireciona para /privacidade/. URL inexistente devolveu 404 com noindex e link para a home.
- /index.html e /produtos também respondem 200, com canonical para / e /produtos.html. /privacidade/index.html e /privacidade/ respondiam 200 sem canonical. Links do menu usavam index.html. Mantivemos os aliases acessíveis, sem mudar a hospedagem.
- A home e Produtos montam o conteúdo completo com JavaScript. O HTML contém uma versão resumida em noscript. Requisições com identificação Googlebot receberam 200 nas três páginas, nos dois scripts, no símbolo de 180 px e no logo. Isso não comprova renderização pelo Google.
- As três páginas já tinham título, descrição, pt-BR e viewport. Faltavam imagens sociais e campos explícitos do Twitter. Privacidade também precisava de Open Graph, tema e ícone.

## Implementação local

**P0** · Canonical de Privacidade e navegação pela raiz. Mantidas as três URLs do sitemap, incluindo a política pública. Removidas datas opcionais de modificação para evitar sinalizar datas anteriores às mudanças ou presumir a data de publicação. Robots preservado. Nenhuma rota experimental incluída.

**P1** · Títulos e descrições específicos, cards de resumo com o símbolo oficial, links e textos mais úteis sem JavaScript. WebSite vinculado à Organization existente na home. Mantidos os estados comerciais de Motors e Agenda. Sem nova dependência, mudança de CSS ou script externo.

**Não aplicável nesta entrega** · Canonical e cards na 404. BreadcrumbList sem trilha visível. Service fica para uma oferta detalhada. LocalBusiness depende da confirmação de operação presencial.

## Validação local

- XML, lista exata de URLs, regras de robots para Googlebot, canonical, idioma, descrições, títulos, imagens, cartões, sintaxe JSON e referências entre as entidades verificados por script.
- Chromium com arquivos locais em 320, 360 e 1366 px de largura, com e sem JS. Um H1 por documento, sem saltos nos níveis, IDs duplicados, links internos ou fragmentos quebrados, imagens sem atributo alt ou rolagem horizontal. Capturas da primeira tela com JS e animações desativadas idênticas à base nas quatro páginas. Conferência estrutural do HTML no navegador e por parser.
- **Não confirmado** · Conformidade integral HTML5 e WCAG, experiência com leitor de tela, Core Web Vitals de campo, desempenho das animações em dispositivos reais, interpretação externa do schema, canonical escolhida pelo Google, indexação e acesso ao Search Console. Se os scripts falharem com JS habilitado, noscript não assume o conteúdo. Conferir o HTML renderizado na inspeção e considerar pré-renderização se houver falha.

## P2 — mapa de intenção

Volume de todas as consultas **NÃO MEDIDO**. São hipóteses para acompanhar no Search Console.

| Intenção | Consultas iniciais | Destino e decisão |
| --- | --- | --- |
| Marca | PIVA Solutions, PIVA Motors, PIVA Agenda | Home e /produtos.html com âncoras de produto |
| Comercial | criação de sites profissionais, empresa de desenvolvimento web, soluções digitais para pequenas empresas | Home, soluções, projetos e contato. Primeiro candidato /criacao-de-sites com exemplos, escopo, processo e pedido de orçamento |
| Serviços | criação de landing pages, desenvolvimento de sistemas sob medida, automação de processos para pequenas empresas | /#solucoes. Separar landing pages quando houver exemplo de campanha, objetivo e entrega próprios. Sistemas e automações aguardam casos concretos |
| Serviços | site para loja de carros, site para revenda de veículos | /produtos.html#piva-motors já apresenta estoque e demonstração. Avaliar /sites-para-revendas quando houver oferta comercial definida |
| Serviços | automação de WhatsApp | Confirmar serviço, integrações e limites com a PIVA antes de anunciar. O canal de contato não comprova essa oferta |
| Local | criação de landing pages em São Paulo | Validar mercado atendido e demanda antes de localizar a oferta. Evitar páginas por cidade sem conteúdo próprio |
| Informativa | qual a diferença entre site e landing page, como organizar o estoque de uma revenda online | Expandir FAQ ou demonstração com exemplos e link para a oferta correspondente |

A vitrine em /#projetos, a apresentação do processo e o contato na home atendem ao MVP. Adiar /portfolio, /sobre e /contato até existir conteúdo adicional útil.

## Revisão comercial de 18/12/2026

A propriedade foi verificada por DNS. O Search Console registrou sucesso no sitemap de produção com três URLs, Home e Produtos indexados e Privacidade descoberta, com teste ao vivo positivo e indexação ainda sem confirmação.

A primeira página comercial, /criacao-de-sites/, entrou na branch com HTML estático, Service, exemplos do portfólio, comparação de formatos e pedido de orçamento. A home passou a representar a oferta geral. Depois da publicação aprovada, verificar a quarta URL no sitemap e inspecioná-la no Search Console. Comparar impressões e cliques sem marca por página, especialmente para criação de sites profissionais e sites para pequenas empresas. Não enviar a prévia ao Google.

## Operador

1. Verificação já realizada. Para referência, conferir se já existe propriedade de domínio pivasolutions.com.br no [Search Console](https://search.google.com/search-console/). Se necessário, criar a propriedade, copiar o TXT fornecido para o DNS da raiz, preservar os demais registros, verificar e manter o TXT. [Guia do Google](https://support.google.com/webmasters/answer/9008080?hl=pt-BR).
2. Após revisão e publicação pela PIVA, enviar https://pivasolutions.com.br/sitemap.xml. Inspecionar as três URLs, testar ao vivo e conferir HTML renderizado, links, canonical declarada e selecionada quando disponível. Validar a home no [Schema Markup Validator](https://validator.schema.org/). Solicitar indexação das páginas atualizadas conforme necessário.
3. Acompanhar indexação, impressões, cliques e consultas sem marca por página. Priorizar a primeira página comercial com base em demanda e exemplos reais.
4. Perfil da Empresa **NÃO CONFIRMADO**. Verificar se há atendimento presencial regular em local próprio ou no endereço dos clientes. Se a operação for exclusivamente online, não é elegível. Se houver visitas ao cliente sem atendimento na sede, ocultar o endereço e informar a área real. Usar nome, categoria, telefone, site e horários verificáveis. [Elegibilidade](https://support.google.com/business/answer/13763036?hl=pt-BR) e [diretrizes](https://support.google.com/business/answer/3038177?hl=pt-BR).
