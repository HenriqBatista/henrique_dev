export const pt = {
  htmlLang: "pt-BR",
  languageName: "Português",
  meta: {
    title: "Henrique_dev",
    description:
      "Portfólio de Henrique Batista Veloso, desenvolvedor full stack em Belo Horizonte. Projetos em React, Vue, Node.js e PostgreSQL, do banco de dados ao deploy.",
  },
  nav: {
    label: "Seções",
    languages: "Idioma",
    skip: "Pular para o conteúdo",
    projects: "Projetos",
    experience: "Experiência",
    contact: "Contato",
  },
  hero: {
    lead: "Desenvolvedor full stack, do banco de dados ao deploy.",
    place: "Belo Horizonte, Brasil",
    portrait:
      "Retrato do Henrique sorrindo, impresso em retícula coral e verde",
    projects: "Ver projetos",
    contact: "Falar comigo",
  },
  financas: {
    name: "Finanças\ndo Casal",
    summary:
      "Mostra quanto ainda está livre para gastar no mês, contando o que ainda vai acontecer.",
    points: [
      "O número principal sai do dia mais apertado do futuro: contas previstas e faturas do cartão já entram na conta.",
      "O motor de previsão é feito de funções puras, sem banco nem rede, e coberto por testes.",
      "Dinheiro é sempre guardado em centavos inteiros, então parcelas e rateios fecham.",
    ],
    status:
      "No ar, com cadastro só por convite. As telas usam dados de exemplo.",
    code: "Ver o código",
    screens: {
      home: "Tela inicial no celular: valor livre para gastar, saldo total e lista de contas",
      entry: "Formulário de novo lançamento no celular",
      list: "Lista de lançamentos do mês no celular",
    },
  },
  dojo: {
    name: "DSA\nDojo",
    summary:
      "Para estudar estruturas de dados e algoritmos aprendendo o raciocínio, não só a resposta.",
    points: [
      "Cada problema é um cartão de sete passos, e cada passo só abre segurando o botão. O atrito é de propósito.",
      "O site roda na Vercel, a API em FastAPI no Render e o banco no Neon, com um teste automático diário.",
    ],
    status:
      "No ar com o primeiro problema completo. Rodar o código e o tutor de IA ainda estão em construção.",
    open: "Abrir o DSA Dojo",
    code: "Ver o código",
    screens: {
      problem:
        "Tela do problema Two Sum: passos à esquerda, editor de código e casos de teste à direita",
      phone:
        "O mesmo problema no celular, com um passo aberto e os próximos fechados",
    },
  },
  more: {
    title: "Outros projetos",
    items: {
      labeddit:
        "Rede social no estilo do Reddit, com posts, comentários e votos. Projeto final do bootcamp da Labenu.",
      banco:
        "Banco fictício em Node.js: criar conta, depositar, sacar e consultar saldo. Em andamento.",
      toughts: "Site para publicar pensamentos, feito em um curso de Node.js.",
    },
    all: "Todos os repositórios no GitHub",
  },
  experience: {
    title: "Experiência",
    role: "Desenvolvedor full stack",
    company: "Épora Educacional",
    summary:
      "Desenvolvo uma plataforma educacional em produção, da tela ao servidor.",
    areas: [
      ["Front-end", "Vue 3 e Pinia"],
      ["Back-end", "Node.js, Express, Sequelize e MySQL"],
      ["Infraestrutura", "Docker, GitHub Actions e AWS"],
      ["IA", "Integrações com a OpenAI"],
    ] as [string, string][],
    educationTitle: "Formação",
    education: [
      ["Engenharia de Software", "Graduação em andamento"],
      ["Desenvolvimento web full stack", "Bootcamp da Labenu"],
    ] as [string, string][],
    studyingTitle: "Estudando agora",
    studying: "Java, AWS DevOps e CI/CD",
  },
  contact: {
    title: "Vamos\nconversar?",
    summary: "Procuro vaga full stack e também aceito projetos freelancer.",
    email: "E-mail",
    cv: "Currículo em PDF",
    portrait: "Detalhe do retrato do Henrique",
    newTab: "(abre em nova aba)",
    send: "Enviar e-mail",
    copy: "Copiar",
    copied: "Endereço copiado",
    copyFailed: "Falha ao copiar o e-mail",
    top: "Voltar ao topo",
  },
  notFound: {
    title: "Página\nnão encontrada",
    text: "Este endereço não existe ou mudou.",
    back: "Voltar ao início",
  },
};

export type Dictionary = typeof pt;
