import {
  Atom,
  Box,
  CheckCircle2,
  Code2,
  Database,
  FileCode,
  GitBranch,
  Globe,
  Layers,
  Lightbulb,
  Server,
  Smartphone,
  Terminal,
  Wind,
  Workflow,
  Wrench,
} from "lucide-react";

export const stackGroup = [
  {
    title: "Linguagens de Programação",
    icon: Code2,
    items: [
      { nome: "JavaScript", icon: Code2, nivel: "Principal" },
      { nome: "HTML5 & CSS3", icon: FileCode, nivel: "Principal" },
      { nome: "SQL", icon: Database, nivel: "Básico" },
    ],
  },
  {
    title: "Frameworks e Bibliotecas",
    icon: Layers,
    items: [
      { nome: "React", icon: Atom, nivel: "Principal" },
      { nome: "Tailwind CSS", icon: Wind, nivel: "Principal" },
      { nome: "Node.js", icon: Server, nivel: "Básico" },
      { nome: "Express", icon: Layers, nivel: "Básico" },
    ],
  },
  {
    title: "Ferramentas e Plataformas",
    icon: Wrench,
    items: [
      { nome: "Git & GitHub", icon: GitBranch, nivel: "Principal" },
      { nome: "PostgreSQL", icon: Database, nivel: "Básico" },
      { nome: "Vite", icon: Box, nivel: "Principal" },
      { nome: "VS Code & Terminal", icon: Terminal, nivel: "Principal" },
    ],
  },
  {
    title: "Conceitos e Práticas",
    icon: Lightbulb,
    items: [
      { nome: "Design Responsivo", icon: Smartphone, nivel: "Principal" },
      { nome: "APIs REST", icon: Globe, nivel: "Básico" },
      { nome: "Componentização", icon: Workflow, nivel: "Principal" },
      { nome: "Boas Práticas & Clean Code", icon: CheckCircle2, nivel: "Básico" },
    ],
  },
];

export default stackGroup;
