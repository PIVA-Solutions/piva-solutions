# Changelog visual do site da PIVA

Registro das mudanças visuais do site, com o antes e o depois, para virar conteúdo do Instagram.

Regras deste arquivo:
- Uma entrada por mudança, com as capturas nas mesmas dimensões (celular 390 px e computador 1440 px).
- Nada de número inventado. Só entra métrica que foi medida, e está dito como foi medida.
- "Pode publicar" só vira **sim** depois da aprovação do Paulo. Print de cliente só com autorização.
- Status possíveis: IMPLEMENTADO EM STAGING, EM REVISÃO, APROVADO, PUBLICADO EM PRODUÇÃO, e REJEITADO para o que foi testado e descartado. Passar nos testes não é aprovação.
- As capturas completas ficam em `antes/` (site oficial em 28/12/2026) e `depois/` (endereço de teste em 30/12/2026). Para refazer: `capturar.cjs`.

Estado geral em 30/12/2026: tudo abaixo está **no endereço de teste** (https://staging.pivasolutions.com.br), aguardando aprovação. O site oficial não mudou.

## Medidas da página inicial (celular, 390 x 844)

| Medida | Antes (28/12) | Depois (30/12) | Como foi medido |
|---|---|---|---|
| Telas de rolagem | 11,6 | 6,0 | altura da página dividida pela altura da tela |
| Palavras no conteúdo | cerca de 1.000 | 564 | contagem do texto visível |
| Seções | 9 | 6 | seções com título |
| Animações em laço na página | 7 | 0 | contagem no código |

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
- **Status:** IMPLEMENTADO EM STAGING.
- **Pode publicar:** ainda não.

## CV-002 — Soluções em três etapas

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** três cartões de solução com ícones, selos e textos longos, mais uma seção só de problemas.
- **Decisão:** mostrar as soluções como etapas de um mesmo caminho.
- **O que foi feito:** site, sistema e automação, cada um com uma frase e um link. Na etapa de automação há o convite para testar a Lua no WhatsApp. A primeira versão desta seção usava o "P" da marca como desenho; ela foi substituída (ver CV-008).
- **Por que (UX):** o visitante lê três ideias curtas, na ordem em que um negócio costuma precisar delas.
- **Capturas:** `whatsapp/` (par "solucoes")
- **Validação:** com movimento reduzido no aparelho, as três etapas já aparecem acesas.
- **Status:** IMPLEMENTADO EM STAGING. A Lua ainda não reconhece a mensagem de demonstração.
- **Pode publicar:** ainda não.

## CV-003 — Portfólio em destaques e galeria (REJEITADO)

- **Data:** 30/12/2026
- **Página:** inicial
- **O que foi testado:** trocar o carrossel por dois destaques e uma galeria separada por situação.
- **Resultado:** rejeitado pela PIVA. A apresentação ficou "solta": imagem, nome e descrição pareciam peças separadas. A organização da produção era melhor.
- **O que entrou no lugar:** ver CV-009.
- **Capturas:** `projetos-carrossel/staging-anterior-*`
- **Status:** REJEITADO. Não foi para a produção e não deve ser apresentado como melhoria.
- **Pode publicar:** não.

## CV-004 — WhatsApp sempre à mão

- **Data:** 30/12/2026
- **Página:** todas
- **Problema original:** depois do botão da abertura, o WhatsApp só voltava seis telas abaixo; no celular o botão do topo ficava escondido.
- **Decisão:** um botão flutuante discreto e o mesmo convite em três pontos da página inicial.
- **O que foi feito:** botão flutuante com a marca do WhatsApp, no canto de baixo à direita, que aparece depois da abertura e some perto do rodapé. "Falar com a PIVA" na abertura, depois dos projetos e no fechamento. Toda conversa já chega com a frase "Vim pelo site da PIVA".
- **Por que (UX):** o caminho para conversar está sempre a um toque, sem pop-up e sem aviso falso de "online".
- **Capturas:** `whatsapp/`
- **Validação:** área de toque de 56 px; sem animação em laço; continua visível com movimento reduzido; foco de teclado visível.
- **Status:** IMPLEMENTADO EM STAGING. Falta testar em iPhone de verdade.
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
- **Status:** IMPLEMENTADO EM STAGING.
- **Pode publicar:** ainda não.

## CV-006 — Por que confiar, com as perguntas frequentes

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** as garantias estavam espalhadas em três seções (diferenciais, para quem é e perguntas frequentes).
- **Decisão:** um bloco só, com fatos, sem depoimento inventado.
- **O que foi feito:** duas linhas sobre a PIVA e, ao lado, as sete perguntas frequentes já aprovadas, fechadas, em lista simples com linhas finas. Uma versão intermediária tinha tirado as perguntas e deixado só três fatos; elas voltaram porque o menu aprovado tem o item "FAQ" e porque o conteúdo é útil para quem pesquisa no Google.
- **Por que (UX):** responde "por que confiar?" sem ocupar tela: o visitante abre só a pergunta que interessa.
- **Capturas:** `depois/390-home-06-confianca.png` e `depois/1440-home-06-confianca.png` (o "antes" equivalente é `antes/390-home-10-faq.png`)
- **Verificação:** celular e computador, abrir e fechar pergunta, foco de teclado.
- **Status:** IMPLEMENTADO EM STAGING.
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
- **Status:** IMPLEMENTADO EM STAGING. As páginas internas ainda têm os blocos do visual anterior.
- **Pode publicar:** ainda não.

## CV-008 — Saiu o "P" decorativo

- **Data:** 30/12/2026
- **Página:** inicial
- **Problema original:** excesso de protagonismo do "P" decorativo. O desenho do "P" ocupava metade da abertura no computador e ficava preso no topo da tela no celular, tirando espaço do texto.
- **Decisão (aprovada pela PIVA):** remover o elemento, que não tinha função essencial. O logotipo oficial não foi alterado.
- **O que foi feito:** saíram o desenho do "P", o pulso que corria por ele e o botão de pausar. No lugar ficou uma linha reta e fina que acompanha a rolagem e acende as três etapas, uma de cada vez. O título da abertura cresceu e passou a ser o protagonista.
- **Objetivo:** mais clareza e mais sofisticação, com menos decoração.
- **Por que (UX):** no celular, o texto das etapas ganhou a tela inteira; a página deixou de ter qualquer animação em laço.
- **Capturas:** `p-decorativo/` (abertura e soluções, em 390 e 1440 px)
- **Resultado da validação:** sem rolagem lateral em 320, 390, 430, 768 e 1440 px; as três etapas acendem até o fim da seção; com movimento reduzido já aparecem acesas; a página inicial no celular foi de 7,3 para 6,7 telas. A avaliação visual do Paulo ainda não aconteceu.
- **Status:** EM REVISÃO. A decisão de remover foi aprovada pela PIVA; o resultado visual ainda não foi avaliado.
- **Pode publicar:** ainda não. O material de antes × depois só será preparado depois da aprovação.

## CV-009 — O carrossel de projetos voltou, com acabamento mais sóbrio

- **Data:** 30/12/2026
- **Componente:** projetos e produtos, na página inicial
- **Problema relatado:** a versão em galeria ficou "solta" (CV-003). A PIVA aprovou a organização que está na produção.
- **Decisão:** recuperar a estrutura da produção e refinar só o acabamento.
- **O que foi feito:** voltaram o carrossel horizontal, os filtros Todos, Clientes e Produtos PIVA, as setas, o contador de posição e o card único com a tela de computador e a de celular, tipo do projeto, situação real, nome, descrição e o link "Visitar". No acabamento: card com borda fina e canto discreto, sem a grade de fundo, sem brilho no filtro ativo, etiqueta de situação sem pisca-pisca, e o contador agora chega ao último número no fim da lista.
- **Captura antes:** `projetos-carrossel/producao-390-projetos.png` e `producao-1440-projetos.png` (site oficial, 30/12/2026)
- **Captura depois:** `projetos-carrossel/staging-novo-390-projetos.png` e `staging-novo-1440-projetos.png` (build local, 30/12/2026, mesmas dimensões)
- **Verificação no celular (320, 390, 430 px):** os oito projetos; filtros mostram 6 clientes e 2 produtos; setas desabilitam no começo e no fim; contador acompanha; rolagem por toque nativa; nenhum card cortado.
- **Verificação no computador (768, 1024, 1440 px):** os mesmos pontos, mais as setas do teclado.
- **Resultado observado:** estrutura igual à da produção, com menos elementos decorativos. A avaliação visual do Paulo ainda não aconteceu.
- **Status:** IMPLEMENTADO EM STAGING.
- **Pode publicar:** ainda não. Print de cliente em post só com autorização de cada um.

## CV-010 — Menu do celular: mesma estrutura, linhas mais finas

- **Data:** 30/12/2026
- **Componente:** menu em tela cheia do celular, em todas as páginas
- **Problema relatado:** a estrutura está aprovada; as linhas horizontais podiam ser mais premium.
- **Decisão:** não mexer na estrutura. Refinar só as divisórias e os estados.
- **O que foi feito:** divisórias de 1 px com degradê metálico discreto, que ganham um toque de ciano só no item aberto ou em foco. Voltaram os cinco itens da produção (Soluções, Produtos, Projetos, Como trabalhamos, FAQ). O anel de porcentagem saiu do cabeçalho. O botão flutuante do WhatsApp some enquanto o menu está aberto. O botão "voltar" do aparelho fecha o menu.
- **Captura antes:** `menu-mobile/producao-390-menu.png` e `producao-390-menu-aberto.png` (site oficial, 30/12/2026)
- **Captura depois:** `menu-mobile/staging-novo-390-menu.png` e `staging-novo-390-menu-aberto.png`
- **Verificação no celular (320, 390, 430, 768 px):** abre e fecha; submenus expandem e recolhem com o estado anunciado ao leitor de tela; a página de trás não rola; o último item é alcançável com os dois submenus abertos; Esc fecha e devolve o foco ao botão; o link FAQ leva à seção.
- **Verificação no computador:** o menu do computador não mudou.
- **Resultado observado:** mesma organização da produção. A avaliação visual do Paulo ainda não aconteceu. Não testado em iPhone de verdade.
- **Status:** IMPLEMENTADO EM STAGING.
- **Pode publicar:** ainda não.

