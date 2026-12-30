# Changelog visual do site da PIVA

Registro das mudanças visuais do site, com o antes e o depois, para virar conteúdo do Instagram.

Regras deste arquivo:
- Uma entrada por mudança, com as capturas nas mesmas dimensões (celular 390 px e computador 1440 px).
- Nada de número inventado. Só entra métrica que foi medida, e está dito como foi medida.
- "Pode publicar" só vira **sim** depois da aprovação do Paulo. Print de cliente só com autorização.
- As capturas completas ficam em `antes/` (site oficial em 28/12/2026) e `depois/` (endereço de teste em 30/12/2026). Para refazer: `capturar.cjs`.

Estado geral em 30/12/2026: tudo abaixo está **no endereço de teste** (https://staging.pivasolutions.com.br), aguardando aprovação. O site oficial não mudou.

## Medidas da página inicial (celular, 390 x 844)

| Medida | Antes (28/12) | Depois (30/12) | Como foi medido |
|---|---|---|---|
| Telas de rolagem | 11,6 | 7,3 | altura da página dividida pela altura da tela |
| Palavras no conteúdo | cerca de 1.000 | 390 | contagem do texto visível |
| Seções | 9 | 6 | seções com título |
| Animações em laço no topo | 7 | 0 | contagem no código (o pulso da Rota P só roda no fim do caminho e tem botão de pausa) |

Essas medidas descrevem a página. Não medem conversão: ainda não há dado de cliques ou contatos do "depois".

---

## CV-001 — Abertura da página inicial

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** a abertura tinha chamada, três selos, dois botões, um terminal animado e uma janela de navegador animada disputando a atenção.
- **Decisão:** uma ideia só na primeira tela.
- **O que foi feito:** ficaram o título, uma linha ("Tecnologia para negócios que precisam começar, organizar e evoluir.") e o botão "Falar com a PIVA", com um link discreto para os projetos. Saíram o terminal, a janela, os selos e a faixa rolante.
- **Por que (UX):** quem chega entende o que a PIVA faz antes de rolar, e só tem um caminho principal.
- **Capturas:** `home-hero/`
- **Validação:** sem rolagem lateral em 320, 390, 430, 768 e 1440 px; título único e descrição da página preservados.
- **Status:** no endereço de teste, aguardando aprovação.
- **Pode publicar:** ainda não.

## CV-002 — O "P" da marca virou o caminho da página

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** três cartões de solução com ícones, selos e textos longos, mais uma seção só de problemas.
- **Decisão:** usar a Rota P do laboratório como o único efeito marcante da página.
- **O que foi feito:** o traço do "P" acompanha a rolagem e acende três etapas: site, sistema e automação, cada uma com uma frase. Na etapa de automação há o convite para testar a Lua no WhatsApp.
- **Por que (UX):** a marca conduz a leitura e mostra que as soluções são etapas de um mesmo caminho.
- **Capturas:** `whatsapp/` (par "solucoes")
- **Validação:** com movimento reduzido no aparelho, o caminho aparece completo e parado; o pulso tem botão de pausa.
- **Status:** no endereço de teste, aguardando aprovação. A Lua ainda não reconhece a mensagem de demonstração.
- **Pode publicar:** ainda não.

## CV-003 — Portfólio com destaques e galeria

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** carrossel lateral com filtros, contador, duas capturas por projeto e textos longos; não ficava claro o que estava no ar e o que era demonstração.
- **Decisão:** dois destaques e uma galeria separada por situação.
- **O que foi feito:** em destaque, os dois clientes com site publicado no endereço próprio (Karen Mathias e RG Performance). Depois, "Clientes em homologação" (Espaço Delicatto, Dominari Barber Club, FMil Sports e Fabiano) e "Produtos PIVA em demonstração" (PIVA Motors e PIVA Agenda). Os prints do PIVA Motors foram refeitos.
- **Por que (UX):** o visitante vê primeiro o que está no ar e entende, sem ler legenda, o que ainda é teste ou demonstração.
- **Capturas:** `portfolio/`
- **Validação:** os oito endereços responderam em 30/12/2026; cada imagem tem descrição própria.
- **Status:** no endereço de teste, aguardando aprovação.
- **Pode publicar:** ainda não. Antes, confirmar com cada cliente a autorização para aparecer em post.

## CV-004 — WhatsApp sempre à mão

- **Data:** 30/12/2026
- **Página:** todas
- **Problema original:** depois do botão da abertura, o WhatsApp só voltava seis telas abaixo; no celular o botão do topo ficava escondido.
- **Decisão:** um botão flutuante discreto e o mesmo convite em três pontos da página inicial.
- **O que foi feito:** botão flutuante com a marca do WhatsApp, no canto de baixo à direita, que aparece depois da abertura e some perto do rodapé. "Falar com a PIVA" na abertura, depois dos projetos e no fechamento. Toda conversa já chega com a frase "Vim pelo site da PIVA".
- **Por que (UX):** o caminho para conversar está sempre a um toque, sem pop-up e sem aviso falso de "online".
- **Capturas:** `whatsapp/`
- **Validação:** área de toque de 56 px; sem animação em laço; continua visível com movimento reduzido; foco de teclado visível.
- **Status:** no endereço de teste, aguardando aprovação. Falta testar em iPhone de verdade.
- **Pode publicar:** ainda não.

## CV-005 — Instagram visível

- **Data:** 30/12/2026
- **Página:** todas
- **Problema original:** o Instagram só aparecia no rodapé.
- **Decisão:** deixar o perfil acessível no topo, no contato e no rodapé, sem competir com o WhatsApp.
- **O que foi feito:** ícone no cabeçalho de todas as páginas e link "Instagram @pivasolutionss" no bloco de contato.
- **Por que (UX):** quem quer conhecer a PIVA antes de conversar encontra o perfil sem procurar.
- **Capturas:** `navegacao/`
- **Validação:** o perfil @pivasolutionss é o canal oficial registrado no projeto e o endereço respondeu em 30/12/2026.
- **Status:** no endereço de teste, aguardando aprovação.
- **Pode publicar:** ainda não.

## CV-006 — Por que confiar

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** as garantias estavam espalhadas em três seções (diferenciais, para quem é e perguntas frequentes).
- **Decisão:** juntar em um bloco curto, só com fatos.
- **O que foi feito:** duas linhas sobre a PIVA e três fatos: domínio e hospedagem no nome do cliente, código-fonte entregue em sites e landing pages, e a parte técnica por conta da PIVA.
- **Por que (UX):** responde "por que confiar?" sem depoimento inventado e sem número sem fonte.
- **Capturas:** `depois/390-home-06-confianca.png` (não há um "antes" equivalente; o conteúdo vinha de três seções)
- **Validação:** os três fatos vêm dos textos já aprovados do site.
- **Status:** no endereço de teste, aguardando aprovação.
- **Pode publicar:** ainda não.

## CV-007 — Uma página só, sem costuras

- **Data:** 30/12/2026
- **Página:** inicial e cores do site inteiro
- **Problema original:** cada seção tinha fundo, brilho, moldura e animação próprios; parecia uma coleção de blocos.
- **Decisão:** um fundo, uma cor de destaque, um tipo de botão e um efeito.
- **O que foi feito:** fundo contínuo, sem linhas entre as seções, sem brilhos nem cartões na página inicial. Saíram o anel de porcentagem, a barra de progresso e o mapa lateral.
- **Por que (UX):** menos coisas pedindo atenção ao mesmo tempo.
- **Capturas:** `mobile/` (página inteira no celular)
- **Validação:** ver a tabela de medidas no início.
- **Status:** no endereço de teste, aguardando aprovação. As páginas internas ainda têm os blocos do visual anterior.
- **Pode publicar:** ainda não.
