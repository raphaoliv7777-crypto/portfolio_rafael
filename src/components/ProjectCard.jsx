import { Link } from "react-router-dom";
import { stackColors, defaultBadge } from "../constants/stackColors";

export default function ProjectCard({ project, hideImageBoxOnMobile = false }) {
  return (
    <Link to={`/projetos/${project.slug}`} className="block h-full group">
      <article className="flex h-full flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm p-2.5 sm:p-4 transition-colors group-hover:border-sky-500/60 dark:group-hover:border-sky-400/60">
        <div
          className={`flex shrink-0 items-center justify-center rounded-xl ${
            hideImageBoxOnMobile
              ? "w-full py-0 sm:size-24 sm:p-3 sm:border sm:border-sky-200/70 sm:dark:border-sky-800/50 sm:bg-linear-to-b sm:from-sky-100 sm:to-gray-100 sm:dark:from-sky-900/40 sm:dark:to-gray-900/75"
              : "h-24 w-full sm:size-24 border border-sky-200/70 dark:border-sky-800/50 bg-linear-to-b from-sky-100 to-gray-100 dark:from-sky-900/40 dark:to-gray-900/75 p-1 sm:p-3"
          }`}
        >
          <img
            src={project.imagem}
            alt={project.titulo}
            className="size-22 sm:size-16 object-contain"
          />
        </div>

        <div className="flex flex-1 min-w-0 flex-col gap-2">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 transition-colors group-hover:text-sky-600 dark:group-hover:text-sky-400">
            {project.titulo}
          </h2>

          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
            {project.descricao}
          </p>

          {/* Badges coloridas */}
          <div className="mt-auto flex flex-wrap gap-1.5">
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
        </div>
      </article>
    </Link>
  );
}
