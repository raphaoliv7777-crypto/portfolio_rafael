import lightbulbIcon from "../assets/Lightbulb_icon_vector_design_c4242fd5.webp";
import headphonesIcon from "../assets/Headphones_icon_b2b53f86.webp";
import megaphoneIcon from "../assets/Megaphone_vector_icon_37f7d179.webp";
import rocketIcon from "../assets/Rocket_vector_icon_design_50f6cd1b.webp";
import keyIcon from "../assets/Key_icon_vector_design_dd3a7d8b.webp";
import captura1 from "../assets/Captura1.png";
import captura2 from "../assets/Captura2.png";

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
        mostrarImagem: true,
        imagem: captura1,
        conteudo:
          "O dataView foi criado para centralizar métricas e relatórios em uma interface simples, facilitando a análise de dados sem depender de planilhas manuais.",
      },
      {
        titulo: "Engenharia de requisitos",
        icone: "file-text",
        ativo: true,
        mostrarPdf: true,
        pdf: "#",
        conteudo:
          "Levantamento de requisitos funcionais e não funcionais, definição de indicadores prioritários e modelagem das consultas para os painéis.",
      },
      {
        titulo: "Uso de IA",
        icone: "sparkles",
        ativo: true,
        conteudo:
          "Utilizei IA como apoio na revisão de queries SQL, geração de dados fictícios para testes e sugestões de organização dos componentes.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Aprendi a estruturar consultas SQL mais rápidas, organizar componentes reutilizáveis em React e apresentar dados de forma responsiva.",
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
        mostrarImagem: true,
        imagem: captura2,
        conteudo:
          "O GameHub reúne títulos em um catálogo navegável com busca instantânea e filtros combinados para encontrar jogos rapidamente.",
      },
      {
        titulo: "Engenharia de requisitos",
        icone: "file-text",
        ativo: true,
        mostrarPdf: true,
        pdf: "#",
        conteudo:
          "Mapeamento da jornada de busca do usuário, regras de filtragem por gênero e critérios de usabilidade para mobile e desktop.",
      },
      {
        titulo: "Uso de IA",
        icone: "sparkles",
        ativo: true,
        conteudo:
          "A IA ajudou a estruturar textos de exemplo do catálogo e a revisar boas práticas de acessibilidade nos filtros e cards.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Pratiquei gerenciamento de estado para filtros combinados, rotas dinâmicas e criação de interfaces modernas com Tailwind CSS.",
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
        mostrarImagem: false,
        imagem: null,
        conteudo:
          "O ShopEase simula o fluxo completo de uma loja virtual, conectando uma API REST ao banco relacional para gerenciar produtos e pedidos.",
      },
      {
        titulo: "Engenharia de requisitos",
        icone: "file-text",
        ativo: true,
        mostrarPdf: true,
        pdf: "#",
        conteudo:
          "Especificação dos casos de uso de carrinho, baixa de estoque, regras de validação de pedidos e diagrama relacional do banco.",
      },
      {
        titulo: "Uso de IA",
        icone: "sparkles",
        ativo: true,
        conteudo:
          "Usei IA para revisar validações de rotas, explorar cenários de erro na API e melhorar a clareza da documentação dos endpoints.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Aprofundei o uso de rotas no Express, modelagem de tabelas no PostgreSQL e consistência no controle de estoque por pedido.",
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
        mostrarImagem: false,
        imagem: null,
        conteudo:
          "O FitTrack permite registrar treinos diários, acompanhar metas semanais e manter o histórico salvo diretamente no navegador.",
      },
      {
        titulo: "Engenharia de requisitos",
        icone: "file-text",
        ativo: true,
        mostrarPdf: false,
        pdf: "#",
        conteudo:
          "Definição das telas principais, fluxo de cadastro rápido de treinos e requisitos de funcionamento offline via LocalStorage.",
      },
      {
        titulo: "Uso de IA",
        icone: "sparkles",
        ativo: false,
        conteudo: "",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Trabalhei com persistência no LocalStorage, formulários controlados em React e layout pensado primeiro para celular.",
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
        mostrarImagem: false,
        imagem: null,
        conteudo:
          "O TaskFlow organiza tarefas por status em colunas, permitindo que cada usuário gerencie seu próprio fluxo de atividades.",
      },
      {
        titulo: "Engenharia de requisitos",
        icone: "file-text",
        ativo: true,
        mostrarPdf: true,
        pdf: "#",
        conteudo:
          "Documentação das regras de autenticação, permissões por usuário e transições válidas entre colunas de status.",
      },
      {
        titulo: "Uso de IA",
        icone: "sparkles",
        ativo: true,
        conteudo:
          "Apoio de IA na revisão de segurança da autenticação e na organização das consultas SQL de filtro por status.",
      },
      {
        titulo: "O que eu aprendi",
        icone: "lightbulb",
        ativo: true,
        conteudo:
          "Aprendi a estruturar autenticação de usuários, endpoints REST claros e manter atualizações de status previsíveis na API.",
      },
    ],
  },
];

export default projects;
