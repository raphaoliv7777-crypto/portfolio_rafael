import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  FileDown,
  FileText,
  FolderGit2,
  Info,
  Lightbulb,
  Sparkles,
  Wrench,
} from "lucide-react";
import projects from "../data/projects";
import { stackColors, defaultBadge } from "../constants/stackColors";

const sectionIcons = {
  info: Info,
  "file-text": FileText,
  sparkles: Sparkles,
  lightbulb: Lightbulb,
  wrench: Wrench,
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 py-12 text-center">
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Projeto não encontrado.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-sky-500 px-4 py-2 text-sm font-medium text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 transition-colors"
        >
          <ArrowLeft size={16} />
          Voltar para projetos
        </Link>
      </div>
    );
  }

  const activeSections =
    project.secoes?.filter((s) => s.ativo && s.conteudo) || [];

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <Link
        to="/"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
      >
        <ArrowLeft size={16} />
        Voltar para projetos
      </Link>

      {/* Cabeçalho / Capa do projeto */}
      <article className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm p-6">
        <div className="flex h-32 w-full sm:size-36 shrink-0 items-center justify-center rounded-xl border border-sky-200/70 dark:border-sky-800/50 bg-linear-to-b from-sky-100 to-gray-100 dark:from-sky-900/40 dark:to-gray-900/75 p-4">
          <img
            src={project.imagem}
            alt={project.titulo}
            className="size-24 object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-indigo-800 dark:text-indigo-300">
            {project.titulo}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            {project.descricao}
          </p>

          {/* Stacks */}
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
          <div className="flex flex-wrap gap-3 pt-2">
            {project.links?.github && (
              <a
                href={project.links.github}
                target={project.links.github === "#" ? undefined : "_blank"}
                rel={project.links.github === "#" ? undefined : "noreferrer"}
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 px-4 py-1.5 text-sm font-medium hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <FolderGit2 size={16} />
                GitHub
              </a>
            )}
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target={project.links.demo === "#" ? undefined : "_blank"}
                rel={project.links.demo === "#" ? undefined : "noreferrer"}
                className="inline-flex items-center gap-2 rounded-full border border-sky-600 bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 px-4 py-1.5 text-sm font-medium text-white transition-colors"
              >
                <ExternalLink size={16} />
                Ver Demo
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Seções dinâmicas ativas */}
      {activeSections.length > 0 && (
        <div className="flex flex-col gap-4">
          {activeSections.map((section) => {
            const SectionIcon = sectionIcons[section.icone] || Info;
            const hasImage = section.mostrarImagem && section.imagem;
            const hasPdf = section.mostrarPdf && section.pdf;

            return (
              <section
                key={section.titulo}
                className="flex flex-col md:flex-row gap-5 items-start rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm p-5"
              >
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <SectionIcon
                      size={18}
                      className="text-sky-500 dark:text-sky-400"
                    />
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {section.titulo}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    {section.conteudo}
                  </p>

                  {hasPdf && (
                    <div className="pt-1">
                      <a
                        href={section.pdf}
                        download={section.pdf !== "#" ? true : undefined}
                        target={section.pdf === "#" ? undefined : "_blank"}
                        rel={section.pdf === "#" ? undefined : "noreferrer"}
                        className="inline-flex items-center gap-2 rounded-full border border-sky-500 bg-sky-500/10 px-4 py-1.5 text-sm font-medium text-sky-700 dark:text-sky-300 hover:bg-sky-500 hover:text-white transition-colors"
                      >
                        <FileDown size={16} />
                        Baixar PDF
                      </a>
                    </div>
                  )}
                </div>

                {hasImage && (
                  <img
                    src={section.imagem}
                    alt={`Imagem de ${project.titulo}`}
                    className="w-full md:w-64 shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 object-cover"
                  />
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
