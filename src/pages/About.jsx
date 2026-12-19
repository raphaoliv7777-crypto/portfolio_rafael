import { Mail } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/seu-usuario",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/seu-usuario",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    ),
  },
  {
    name: "E-mail",
    href: "mailto:seu-email@exemplo.com",
    icon: <Mail size={16} />,
  },
];

export default function About() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <section className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-300">
          Quem sou eu
        </h1>
        <p className="max-w-xl text-gray-700 dark:text-gray-300">
          Um pouco sobre minha trajetória, meus interesses na área de tecnologia
          e como entrar em contato comigo.
        </p>
      </section>

      <article className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm p-6 sm:p-8">
        <img
          src="https://picsum.photos/seed/rafael/320/320"
          alt="Foto de Rafael Oliveira"
          className="size-36 sm:size-48 shrink-0 rounded-2xl object-cover border border-sky-200/70 dark:border-sky-800/50 bg-sky-100 dark:bg-gray-800"
        />

        <div className="flex flex-col gap-3 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Rafael Oliveira
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            Sou desenvolvedor em constante aprendizado, apaixonado por criar
            aplicações web bem estruturadas, rápidas e com boa experiência de
            uso. Gosto de trabalhar tanto no front-end com React e Tailwind CSS
            quanto explorando back-end e banco de dados SQL.
          </p>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            Neste portfólio reúno projetos práticos e experimentos que venho
            construindo para evoluir minhas habilidades técnicas e resolver
            problemas reais.
          </p>
        </div>
      </article>

      <section className="flex flex-col items-center gap-3 pt-2">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Minhas redes
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {socialLinks.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="flex items-center gap-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm px-4 py-2 text-sm font-medium transition-colors hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              {icon}
              <span>{name}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
