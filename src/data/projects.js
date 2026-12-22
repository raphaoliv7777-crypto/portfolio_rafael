import lightbulbIcon from "../assets/Lightbulb_icon_vector_design_c4242fd5.webp";
import headphonesIcon from "../assets/Headphones_icon_b2b53f86.webp";
import megaphoneIcon from "../assets/Megaphone_vector_icon_37f7d179.webp";
import rocketIcon from "../assets/Rocket_vector_icon_design_50f6cd1b.webp";
import keyIcon from "../assets/Key_icon_vector_design_dd3a7d8b.webp";

const projects = [
  {
    id: 1,
    slug: "dataview",
    titulo: "dataView",
    descricao:
      "Dashboard interativo para visualização de métricas e relatórios com gráficos dinâmicos e consultas otimizadas.",
    imagem: lightbulbIcon,
    stacks: ["React", "Tailwind CSS", "SQL"],
    categoria: "sql",
    destaque: true,
    links: {
      github: "#",
      demo: "#",
    },
    secoes: [
      {
        titulo: "Sobre o projeto",
        icone: "info",
        ativo: true,
        conteudo:
          "O dataView foi criado para centralizar métricas e relatórios em uma interface simples, facilitando a análise de dados sem depender de planilhas manuais.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Aprendi a estruturar consultas SQL mais rápidas, organizar componentes reutilizáveis em React e apresentar dados de forma responsiva.",
      },
      {
        titulo: "Desafios técnicos",
        icone: "wrench",
        ativo: false,
        conteudo: "",
      },
    ],
  },
  {
    id: 2,
    slug: "gamehub",
    titulo: "GameHub",
    descricao:
      "Catálogo de jogos com busca em tempo real, filtros por gênero e página de detalhes para cada título.",
    imagem: headphonesIcon,
    stacks: ["React", "JavaScript", "Tailwind CSS"],
    categoria: "frontend",
    destaque: true,
    links: {
      github: "#",
      demo: "#",
    },
    secoes: [
      {
        titulo: "Sobre o projeto",
        icone: "info",
        ativo: true,
        conteudo:
          "O GameHub reúne títulos em um catálogo navegável com busca instantânea e filtros combinados para encontrar jogos rapidamente.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Pratiquei gerenciamento de estado para filtros combinados, rotas dinâmicas e criação de interfaces modernas com Tailwind CSS.",
      },
      {
        titulo: "Desafios técnicos",
        icone: "wrench",
        ativo: true,
        conteudo:
          "Manter a busca e os filtros sincronizados sem perder fluidez na renderização da lista de cards.",
      },
    ],
  },
  {
    id: 3,
    slug: "shopease",
    titulo: "ShopEase",
    descricao:
      "API e vitrine de e-commerce com carrinho de compras, controle de estoque e gerenciamento de pedidos.",
    imagem: megaphoneIcon,
    stacks: ["Node.js", "Express", "PostgreSQL"],
    categoria: "backend",
    destaque: true,
    links: {
      github: "#",
      demo: "#",
    },
    secoes: [
      {
        titulo: "Sobre o projeto",
        icone: "info",
        ativo: true,
        conteudo:
          "O ShopEase simula o fluxo completo de uma loja virtual, conectando uma API REST ao banco relacional para gerenciar produtos e pedidos.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Aprofundei o uso de rotas no Express, modelagem de tabelas no PostgreSQL e validação de dados nas requisições.",
      },
      {
        titulo: "Desafios técnicos",
        icone: "wrench",
        ativo: true,
        conteudo:
          "Garantir consistência no controle de estoque ao registrar múltiplos itens em um mesmo pedido.",
      },
    ],
  },
  {
    id: 4,
    slug: "fittrack",
    titulo: "FitTrack",
    descricao:
      "Aplicação para acompanhamento de treinos, metas semanais e histórico de evolução física.",
    imagem: rocketIcon,
    stacks: ["React", "Tailwind CSS", "LocalStorage"],
    categoria: "frontend",
    destaque: false,
    links: {
      github: "#",
      demo: "#",
    },
    secoes: [
      {
        titulo: "Sobre o projeto",
        icone: "info",
        ativo: true,
        conteudo:
          "O FitTrack permite registrar treinos diários, acompanhar metas semanais e manter o histórico salvo diretamente no navegador.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Trabalhei com persistência no LocalStorage, formulários controlados em React e layout pensado primeiro para celular.",
      },
      {
        titulo: "Desafios técnicos",
        icone: "wrench",
        ativo: false,
        conteudo: "",
      },
    ],
  },
  {
    id: 5,
    slug: "taskflow",
    titulo: "TaskFlow",
    descricao:
      "Sistema de organização de tarefas com autenticação de usuários, status por coluna e persistência em banco de dados.",
    imagem: keyIcon,
    stacks: ["Node.js", "SQL", "REST API"],
    categoria: "backend",
    destaque: false,
    links: {
      github: "#",
      demo: "#",
    },
    secoes: [
      {
        titulo: "Sobre o projeto",
        icone: "info",
        ativo: true,
        conteudo:
          "O TaskFlow organiza tarefas por status em colunas, permitindo que cada usuário gerencie seu próprio fluxo de atividades.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Aprendi a estruturar autenticação de usuários, endpoints REST claros e consultas SQL para filtrar tarefas por status.",
      },
      {
        titulo: "Desafios técnicos",
        icone: "wrench",
        ativo: true,
        conteudo:
          "Separar permissões por usuário e manter as atualizações de status seguras e previsíveis na API.",
      },
    ],
  },
];

export default projects;
