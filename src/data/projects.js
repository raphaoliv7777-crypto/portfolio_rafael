import lightbulbIcon from "../assets/Lightbulb_icon_vector_design_c4242fd5.webp";
import headphonesIcon from "../assets/Headphones_icon_b2b53f86.webp";
import megaphoneIcon from "../assets/Megaphone_vector_icon_37f7d179.webp";
import rocketIcon from "../assets/Rocket_vector_icon_design_50f6cd1b.webp";
import keyIcon from "../assets/Key_icon_vector_design_dd3a7d8b.webp";

const projects = [
  {
    id: 1,
    titulo: "dataView",
    descricao:
      "Dashboard interativo para visualização de métricas e relatórios com gráficos dinâmicos e consultas otimizadas.",
    imagem: lightbulbIcon,
    stacks: ["React", "Tailwind CSS", "SQL"],
    categoria: "sql",
    destaque: true,
    links: {
      github: "https://github.com/seu-usuario/dataview",
      demo: "https://dataview-demo.vercel.app",
    },
  },
  {
    id: 2,
    titulo: "GameHub",
    descricao:
      "Catálogo de jogos com busca em tempo real, filtros por gênero e página de detalhes para cada título.",
    imagem: headphonesIcon,
    stacks: ["React", "JavaScript", "Tailwind CSS"],
    categoria: "frontend",
    destaque: true,
    links: {
      github: "https://github.com/seu-usuario/gamehub",
      demo: "https://gamehub-demo.vercel.app",
    },
  },
  {
    id: 3,
    titulo: "ShopEase",
    descricao:
      "API e vitrine de e-commerce com carrinho de compras, controle de estoque e gerenciamento de pedidos.",
    imagem: megaphoneIcon,
    stacks: ["Node.js", "Express", "PostgreSQL"],
    categoria: "backend",
    destaque: true,
    links: {
      github: "https://github.com/seu-usuario/shopease",
      demo: "https://shopease-demo.vercel.app",
    },
  },
  {
    id: 4,
    titulo: "FitTrack",
    descricao:
      "Aplicação para acompanhamento de treinos, metas semanais e histórico de evolução física.",
    imagem: rocketIcon,
    stacks: ["React", "Tailwind CSS", "LocalStorage"],
    categoria: "frontend",
    destaque: false,
    links: {
      github: "https://github.com/seu-usuario/fittrack",
      demo: "https://fittrack-demo.vercel.app",
    },
  },
  {
    id: 5,
    titulo: "TaskFlow",
    descricao:
      "Sistema de organização de tarefas com autenticação de usuários, status por coluna e persistência em banco de dados.",
    imagem: keyIcon,
    stacks: ["Node.js", "SQL", "REST API"],
    categoria: "backend",
    destaque: false,
    links: {
      github: "https://github.com/seu-usuario/taskflow",
      demo: "https://taskflow-demo.vercel.app",
    },
  },
];

export default projects;
