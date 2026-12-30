const WA = "https://wa.me/5511912418550";
const MSG_DIGITAL = "?text=" + encodeURIComponent("Olá! Vim pelo site da PIVA e quero saber mais.");

module.exports = {
  links: {
    whatsapp: WA + MSG_DIGITAL,
    whatsappPlain: WA,
    // Entrada de demonstração: a Lua reconhece esta frase e mostra a automação funcionando.
    whatsappLua: WA + "?text=" + encodeURIComponent("Olá! Vim pelo site da PIVA e quero ver a automação no WhatsApp funcionando."),
    email: "mailto:contato@pivasolutions.com.br",
    emailAddress: "contato@pivasolutions.com.br",
    instagram: "https://instagram.com/pivasolutionss"
  },

  hero: {
    title: "Criação de sites,",
    titleAccent: "sistemas e automações",
    lead: "Tecnologia para negócios que precisam começar, organizar e evoluir.",
    second: "Conhecer nossos projetos"
  },

  path: {
    title: "O que a PIVA faz",
    steps: [
      { n: "01", label: "Site", text: "Seu negócio no digital, com uma presença profissional que leva o cliente até você.", link: "Criação de sites", href: "criacao-de-sites/" },
      { n: "02", label: "Sistema", text: "Quando a rotina pede mais do que um site, um sistema sob medida organiza a operação.", link: "Sistemas sob medida", href: "desenvolvimento-de-sistemas/" },
      { n: "03", label: "Automação", text: "Tarefas repetitivas passam a rodar sozinhas, integradas às ferramentas que você já usa.", link: "Automação de processos", href: "automacoes/", demo: "Veja uma funcionando: fale com a Lua, a assistente virtual da PIVA" }
    ]
  },

  work: {
    title: "Trabalho real",
    cta: "Quer um projeto assim?",
    more: "Ver projetos em São Paulo"
  },

  how: {
    title: "Como trabalhamos",
    steps: [
      ["Conversa", "Entendemos a necessidade antes de propor a solução."],
      ["Escopo", "O que será feito, prazo e investimento definidos antes de começar."],
      ["Entrega", "Você valida por etapas e recebe a solução pronta para usar."]
    ]
  },

  trust: {
    title: "Por que confiar",
    about: "A PIVA Solutions é uma empresa de tecnologia de São Paulo que atende pequenos negócios em todo o Brasil. Comunicação direta, do primeiro contato à entrega.",
    faqTitle: "Perguntas frequentes"
  },

  faq: [
    ["Preciso estar em São Paulo para contratar a PIVA?", "Não. Atendemos todo o Brasil por WhatsApp, e-mail ou telefone. Em São Paulo, também podemos ir até a sua empresa ou combinar um local de encontro. Você envia os materiais, revisa as entregas por etapas e aprova a versão final online. Se a equipe estiver em outro fuso horário, combinamos os horários de contato."],
    ["Preciso fornecer textos e fotos?", "Sim. As informações do seu negócio, como serviços, preços, contatos, fotos e materiais, vêm de você. A gente organiza, melhora a clareza e adapta para o site. Uma rodada de revisão textual está incluída e você aprova o conteúdo antes da publicação."],
    ["Domínio e hospedagem ficam no meu nome?", "Sim. O domínio e a hospedagem ficam no seu nome e são pagos diretamente por você aos fornecedores. A PIVA ajuda na escolha, configuração e publicação."],
    ["Eu recebo o código do meu site?", "Sim. Em sites e landing pages, o código-fonte está incluído por padrão e é entregue conforme as condições do projeto."],
    ["Quem faz alterações depois da entrega?", "A PIVA pode fazer. Você envia o pedido para {email}, a gente avalia e envia um orçamento. Depois da aprovação, a alteração é executada conforme o novo escopo."],
    ["Existe suporte depois da entrega?", "Se algo não funcionar como foi combinado no escopo, a PIVA avalia e corrige conforme as condições aplicáveis ao projeto. Novas alterações e evoluções são tratadas separadamente."],
    ["Eu preciso entender de tecnologia?", "Você não precisa entender de tecnologia. A gente cuida da parte técnica e trabalha com as informações que você conhece melhor: as do seu negócio."]
  ],

  contact: {
    title: "Vamos conversar sobre o seu projeto.",
    text: "Em São Paulo, o atendimento pode ser presencial: vamos até a sua empresa ou combinamos um local de encontro. Para o restante do Brasil, o atendimento é remoto, por WhatsApp, e-mail ou telefone. Conte o que você quer resolver e como sua equipe trabalha hoje."
  },

  coverage: "Em São Paulo, podemos atender na sua empresa ou em local combinado. No restante do Brasil, atendemos a distância.",
  footerServices: "Sites • Landing Pages • Sistemas • Automações",

  megaMenu: [
    { id: "solucoes", label: "Soluções", columns: [
      { heading: "Presença digital", items: [
        { title: "Criação de sites", text: "Sites institucionais e portfólios.", href: "criacao-de-sites/" },
        { title: "Landing pages", text: "Campanhas, inscrições e vendas.", href: "landing-pages/" },
        { title: "Sites para revendas", text: "Vitrine e estoque de veículos.", href: "sites-para-revendas/" }
      ]},
      { heading: "Operação", items: [
        { title: "Sistemas sob medida", text: "Cadastros, acessos e aprovações.", href: "desenvolvimento-de-sistemas/" },
        { title: "Automação de processos", text: "Tarefas repetitivas e integração de ferramentas.", href: "automacoes/" }
      ]},
      { heading: "Outras soluções", items: [
        { title: "Sites para barbearias", text: "Cortes, equipe e reservas.", href: "sites-para-barbearias/" },
        { title: "Sites para clínicas de estética", text: "Serviços, avaliações e agenda.", href: "sites-para-clinicas-de-estetica/" }
      ]}
    ], proposedTexts: true },
    { id: "produtos", label: "Produtos", proposed: true, columns: [
      { heading: "Plataformas PIVA", items: [
        { title: "PIVA Motors", text: "Plataforma para concessionárias e lojas de veículos.", href: "produtos.html#piva-motors", badge: "Em desenvolvimento" },
        { title: "PIVA Agenda", text: "Agendamento online dentro do site do cliente.", href: "piva-agenda/", badge: "Em demonstração" }
      ]},
      { heading: "Catálogo", items: [
        { title: "Catálogo de produtos", text: "Todos os produtos PIVA em um só lugar.", href: "produtos.html#catalogo" }
      ]}
    ]},
    { id: "processo", label: "Como trabalhamos", href: "./#processo" },
    { id: "faq", label: "FAQ", href: "./#faq" }
  ],

  products: {
    page: {
      label: "Produtos",
      title: "Produtos PIVA",
      titleAccent: "Estoque e agendamento online",
      lead: "Conheça o PIVA Motors para apresentar veículos em estoque e o PIVA Agenda para reservar horários no site da sua empresa.",
      proposed: true
    },
    catalog: [
      {
        id: "piva-motors",
        name: "PIVA Motors",
        segment: "Concessionárias e lojas de veículos",
        status: "Em desenvolvimento",
        summary: "Plataforma para concessionárias e lojas de veículos: site público com estoque pesquisável, administração operacional simples e, como add-on, um dashboard de inteligência comercial.",
        surfaces: [
          { name: "Site público", who: "Para o comprador", text: "Estoque pesquisável para o comprador encontrar o veículo.", included: "Incluído", shot: "pm-site" },
          { name: "Admin", who: "Para a equipe da loja", text: "Administração operacional simples do dia a dia da loja.", included: "Incluído", shot: "pm-admin" },
          { name: "Dashboard", who: "Para dono e gestão", text: "Inteligência comercial para acompanhar o negócio.", included: "Add-on", shot: "pm-dashboard" }
        ],
        principles: ["Cada loja tem seu ambiente isolado na plataforma.", "Segurança não é add-on: todas as lojas recebem a mesma base."],
        showcase: true,
        proposed: true
      },
      {
        id: "piva-agenda",
        url: "piva-agenda/",
        name: "PIVA Agenda",
        segment: "Negócios que atendem com hora marcada",
        status: "Em demonstração",
        summary: "O cliente agenda pelo site e recebe a confirmação por e-mail. A equipe gerencia horários, serviços, expediente e repasses no painel. A prévia usa dados fictícios.",
        proposed: true
      }
    ]
  },

  projects: {
    label: "Projetos",
    title: "Projetos feitos",
    titleAccent: "pela PIVA.",
    lead: "Sites, landing pages e plataformas: clique para visitar cada um.",
    items: [
      { id: "karen", shots: { desk: "Página inicial do portfólio de Karen Mathias no computador, com o título Portfólio e a foto dela gravando com um celular no tripé", mob: "Portfólio de Karen Mathias no celular, com a foto dela, os contatos e o botão Fale comigo" },
        name: "Karen Mathias", kind: "Portfólio", group: "clientes", status: "No ar",
        text: "Quem procura uma profissional de social media pode comparar projetos de design e assistir aos vídeos no próprio portfólio.",
        url: "https://karenmathias.com.br", host: "karenmathias.com.br" },
      { id: "rg", shots: { desk: "Página de venda do programa RG Performance no computador, com foto de jogo de futebol e botão para começar a treinar", mob: "Página do RG Performance no celular, com foto de jogo, a chamada do programa e a apresentação do treino" },
        name: "RG Performance", kind: "Landing page", group: "clientes", status: "No ar",
        text: "Página de venda do programa de treino baseado nos métodos que Renan Guedes usa como jogador profissional.",
        url: "https://renanguedes.com.br", host: "renanguedes.com.br" },
      { id: "delicatto", shots: { desk: "Site do Espaço Delicatto no computador, com a frase Cuidado que se sente na pele e os botões de agendamento e de serviços", mob: "Site do Espaço Delicatto no celular, com a frase de abertura e o botão Agendar online" },
        name: "Espaço Delicatto", kind: "Site + agenda", group: "clientes", status: "Em homologação",
        text: "Em Itaquera, São Paulo, a cliente consulta os valores dos serviços de depilação e escolhe um horário sem sair do site. Demonstração com horários fictícios.",
        url: "https://delicatto.pivasolutions.com.br", host: "delicatto.pivasolutions.com.br" },
      { id: "fabiano", shots: { desk: "Página de captação do Fabiano sobre o mercado do futebol, com formulário de e-mail e WhatsApp" },
        name: "Fabiano", kind: "Página de captação", group: "clientes", status: "Em homologação",
        text: "Página de captação sobre o mercado do futebol, com formulário de cadastro, quiz e painel de inscritos.",
        url: "https://fabiano.pivasolutions.com.br", host: "fabiano.pivasolutions.com.br" },
      { id: "fmil", shots: { desk: "Site da FMil Sports no computador, com a frase Carreiras que vão além dos 90 minutos e o botão Ver atletas", mob: "Site da FMil Sports no celular, com a frase de abertura e o botão Ver atletas" },
        name: "FMil Sports", kind: "Site institucional", group: "clientes", status: "Em homologação",
        text: "Agência de gerenciamento de carreira de atletas de futebol, com os atletas representados.",
        url: "https://fmil.pivasolutions.com.br", host: "fmil.pivasolutions.com.br" },
      { id: "dominari", shots: { desk: "Site da barbearia Dominari Barber Club no computador, com o logo dourado e o botão Agendar horário", mob: "Site da Dominari Barber Club no celular, com o logo dourado e os botões de agendamento e de serviços" },
        phoneSrcset: "assets/projetos/dominari-phone.png 1x, assets/projetos/dominari-phone@2x.png 2x, assets/projetos/dominari-mob.jpg 3x", name: "Dominari Barber Club", kind: "Site + agenda", group: "clientes", status: "Em homologação",
        text: "Barbearia na Penha, em São Paulo. Escolha de serviços e barbeiro, com horários fictícios na demonstração.",
        url: "https://dominari.pivasolutions.com.br", host: "dominari.pivasolutions.com.br" },
      { id: "piva-motors", shots: { desk: "Abertura da demonstração do PIVA Motors no computador, com o logo prateado e dourado sobre fundo escuro e o link Ver os carros", mob: "Abertura da demonstração do PIVA Motors no celular, com o logo prateado e dourado e o link Ver os carros" },
        name: "PIVA Motors", kind: "Produto PIVA", group: "produtos", status: "Demonstração",
        text: "Plataforma para concessionárias e lojas de veículos: estoque pesquisável, administração e dashboard.",
        url: "https://piva-motors.pivasolutions.com.br", host: "piva-motors.pivasolutions.com.br", more: "produtos.html#piva-motors" },
      { id: "agenda", shots: { desk: "Painel do PIVA Agenda no computador, com calendário de dezembro e horários fictícios do dia", mob: "Painel do PIVA Agenda no celular, com as abas do painel e o calendário de dezembro" },
        name: "PIVA Agenda", kind: "Produto PIVA", group: "produtos", status: "Demonstração",
        text: "Painel de agendamentos, serviços, equipe e repasses. A prévia mostra horários fictícios.",
        url: "https://agenda.pivasolutions.com.br/", host: "agenda.pivasolutions.com.br", more: "piva-agenda/" }
    ]
  }
};
