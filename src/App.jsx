import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <div className="relative isolate flex flex-col min-h-dvh bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-100 before:content-[''] before:absolute before:inset-0 before:-z-10 before:bg-[url('./assets/background-light.jpg')] dark:before:bg-[url('./assets/background-night.jpg')] before:bg-cover before:bg-center before:bg-no-repeat before:opacity-100">
      <header className="sticky top-0 z-50 flex gap-4 place-content-between p-2 border-b-1 border-b-blue-500/30  bg-gray-100 lg:bg-gray-100/70 dark:bg-gray-800 dark:lg:bg-gray-800/70 backdrop-blur-xs">
        <span>Rafael Oliveira</span>
        <nav className="hidden lg:flex">
          <ul className="flex gap-3">
            <li>
              <a href="#">Projetos</a>
            </li>
            <li>
              <a href="#">Stacks</a>
            </li>
            <li>
              <a href="#">Sobre Mim</a>
            </li>
          </ul>
        </nav>
        <div className="flex gap-4">
          <button className="border-1 cursor-pointer">idioma</button>
          <button
            onClick={() => setIsDark(!isDark)}
            className="border-1 cursor-pointer"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>
      <section>
        <div className="flex flex-col gap-3 p-4">
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-300">
            Projetos
          </h1>
          <p className="max-w-100">
            Aqui você encontra alguns dos meus projetos e experimentos em
            desenvolvimento
          </p>
        </div>
        <div>/*aqui vão ficar os cards carrosel*/ teste</div>
      </section>
      <main className="p-4 flex-1">
        <section className="flex flex-col">
          <input className="border-4 border-blue-100" type="text" />
          <div className="flex gap-4">
            <button className="border-1 cursor-pointer">backend</button>
            <button className="border-1 cursor-pointer">frontend</button>
            <button className="border-1 cursor-pointer">sql</button>
          </div>
        </section>
        <section>
          /*aqui vão ficar os projetos na vertical*/
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
          teste
          <br />
        </section>
      </main>
      <footer>todos os direitos reservados</footer>
      <div className="lg:hidden sticky bottom-0 bg-gray-100 dark:bg-gray-800">
        <nav>
          <ul className="flex gap-3 place-content-around">
            <li>
              <a href="#">Projetos</a>
            </li>
            <li>
              <a href="#">Stacks</a>
            </li>
            <li>
              <a href="#">Sobre Mim</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default App;
