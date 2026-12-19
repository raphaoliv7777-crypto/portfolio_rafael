import { socialLinks } from "../constants/socialLinks";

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
