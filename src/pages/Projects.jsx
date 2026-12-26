import { useState } from "react";
import { LayoutGrid, Server, Monitor, Database } from "lucide-react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import FeaturedCarousel from "../components/FeaturedCarousel";

const categories = [
  { id: "todos", label: "todos", icon: LayoutGrid },
  { id: "backend", label: "backend", icon: Server },
  { id: "frontend", label: "frontend", icon: Monitor },
  { id: "sql", label: "sql", icon: Database },
];

export default function Projects() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todos");
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      category === "todos" || project.categoria === category;

    const term = search.toLowerCase();
    const matchesSearch =
      project.titulo.toLowerCase().includes(term) ||
      project.descricao.toLowerCase().includes(term) ||
      project.stacks.some((stack) => stack.toLowerCase().includes(term));

    return matchesCategory && matchesSearch;
  });
  return (
    <div className="">
      <section>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-300">
            Projetos
          </h1>
          <p className="max-w-100">
            Aqui você encontra alguns dos meus projetos e experimentos em
            desenvolvimento
          </p>
        </div>
        <FeaturedCarousel projects={projects} />
      </section>
      <div className="flex-1 flex flex-col gap-4">
        <section className="flex flex-col gap-2">
          <input
            className="bg-gray-50 dark:bg-gray-800 border-1 border-gray-200 dark:border-gray-600 rounded-full px-4 py-1"
            type="text"
            placeholder="Buscar Projetos"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex flex-wrap gap-2">
            {categories.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setCategory(id)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1 border capitalize cursor-pointer transition-colors bg-gray-100 dark:bg-gray-800 ${
                  category === id
                    ? "border-sky-500 ring-1 ring-sky-500 text-sky-600 dark:text-sky-400 font-medium"
                    : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                }`}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </section>

        {filteredProjects.length > 0 ? (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </section>
        ) : (
          <section className="flex flex-col items-center gap-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm p-8 text-center">
            <p className="text-gray-600 dark:text-gray-300">
              Nenhum resultado encontrado.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("todos");
              }}
              className="rounded-full border border-sky-500 px-4 py-1 text-sm font-medium text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 cursor-pointer transition-colors"
            >
              Limpar filtros
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
