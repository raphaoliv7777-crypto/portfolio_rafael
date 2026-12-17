import { ExternalLink, FolderGit2 } from "lucide-react";
import { stackColors, defaultBadge } from "../constants/stackColors";

export default function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col sm:flex-row sm:items-center gap-4 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm p-3 sm:p-4">
      <div className="flex h-32 w-full sm:size-32 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-sky-100 to-gray-100 dark:from-sky-900/40 dark:to-gray-900/75 p-4">
        <img
          src={project.imagem}
          alt={project.titulo}
          className="size-20 object-contain"
        />
      </div>

      <div className="flex flex-1 min-w-0 flex-col gap-2">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {project.titulo}
        </h2>

        <p className="text-sm text-gray-600 dark:text-gray-300 flex-1">
          {project.descricao}
        </p>

        {/* Badges coloridas */}
        <div className="flex flex-wrap gap-1.5">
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
        <div className="flex gap-3 pt-1.5 border-t border-gray-200 dark:border-gray-700">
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
