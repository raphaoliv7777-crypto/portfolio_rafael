import { ExternalLink, FolderGit2 } from "lucide-react";
import { stackColors, defaultBadge } from "../constants/stackColors";

export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm">
      <img
        src={project.imagem}
        alt={project.titulo}
        className="h-44 w-full object-cover"
      />

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          {project.titulo}
        </h2>

        <p className="text-sm text-gray-600 dark:text-gray-300 flex-1">
          {project.descricao}
        </p>

        {/* Badges coloridas */}
        <div className="flex flex-wrap gap-2">
          {project.stacks.map((stack) => (
            <span
              key={stack}
              className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                stackColors[stack] || defaultBadge
              }`}
            >
              {stack}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm hover:text-indigo-500 dark:hover:text-indigo-400"
            >
              <FolderGit2 size={16} />
              GitHub
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm hover:text-indigo-500 dark:hover:text-indigo-400"
            >
              <ExternalLink size={16} />
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
