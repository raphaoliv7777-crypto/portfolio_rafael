import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { Routes, Route, NavLink } from "react-router-dom";
import Projects from "./pages/Projects";
import Stacks from "./pages/Stacks";
import About from "./pages/About";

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

  const linkClass = ({ isActive }) =>
    isActive ? "text-indigo-400 font-semibold" : "hover:text-indigo-300";

  return (
    <div className="relative isolate flex flex-col min-h-dvh bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-100 before:content-[''] before:absolute before:inset-0 before:-z-10 before:bg-[url('./assets/background-light.jpg')] dark:before:bg-[url('./assets/background-night.jpg')] before:bg-cover before:bg-center before:bg-no-repeat before:opacity-100">
      <header className="sticky top-0 z-50 flex gap-4 place-content-between p-2 border-b-1 border-b-blue-500/30  bg-gray-100 lg:bg-gray-100/70 dark:bg-gray-800 dark:lg:bg-gray-800/70 backdrop-blur-xs">
        <span>Rafael Oliveira</span>
        <nav className="hidden lg:flex">
          <ul className="flex gap-3">
            <li>
              <NavLink to="/" className={linkClass}>
                Projetos
              </NavLink>
            </li>
            <li>
              <NavLink to="/stacks" className={linkClass}>
                Stacks
              </NavLink>
            </li>
            <li>
              <NavLink to="/sobre" className={linkClass}>
                Sobre Min
              </NavLink>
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
      <main className="p-4 flex-1">
        <Routes>
          <Route path="/" element={<Projects />}></Route>
          <Route path="/stacks" element={<Stacks />}></Route>
          <Route path="/sobre" element={<About />}></Route>
        </Routes>
      </main>
      <footer>todos os direitos reservados</footer>
      <div className="lg:hidden sticky bottom-0 bg-gray-100 dark:bg-gray-800">
        <nav>
          <ul className="flex gap-3 place-content-around">
            <li>
              <NavLink to="/" className={linkClass}>
                Projetos
              </NavLink>
            </li>
            <li>
              <NavLink to="/stacks" className={linkClass}>
                Stacks
              </NavLink>
            </li>
            <li>
              <NavLink to="/sobre" className={linkClass}>
                Sobre Min
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default App;
