import { stackGroup } from "../data/stacks";

export default function Stacks() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-300">
          Stacks
        </h1>
        <p className="max-w-xl text-gray-700 dark:text-gray-300">
          Tecnologias, ferramentas e práticas que utilizo no desenvolvimento dos
          meus projetos.
        </p>
      </section>

      {stackGroup.map(({ title, icon: GroupIcon, items }) => (
        <section key={title} className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <GroupIcon size={20} className="text-sky-500 dark:text-sky-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map(({ nome, icon: ItemIcon, nivel }) => (
              <article
                key={nome}
                className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-sky-200/70 dark:border-sky-800/50 bg-linear-to-b from-sky-100 to-gray-100 dark:from-sky-900/40 dark:to-gray-900/75 text-sky-600 dark:text-sky-400">
                    <ItemIcon size={20} />
                  </div>
                  <span className="font-medium text-gray-900 dark:text-gray-100 truncate">
                    {nome}
                  </span>
                </div>

                <span
                  className={`shrink-0 text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                    nivel === "Principal"
                      ? "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30"
                      : "bg-gray-500/15 text-gray-700 dark:text-gray-300 border-gray-500/30"
                  }`}
                >
                  {nivel}
                </span>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
