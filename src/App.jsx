import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Home, Layers, User } from "lucide-react";
import { Routes, Route, NavLink } from "react-router-dom";
import Projects from "./pages/Projects";
import Stacks from "./pages/Stacks";
import About from "./pages/About";
import bgLight from "./assets/background-light.jpg";
import bgVideo from "./assets/movimento_suave_natural,_loop_3f9f66dd_1080p.mp4";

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

  // --- Efeito Parallax do Background ---
  const bgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const maxOffset = window.innerHeight * 0.12;
      const offset = Math.min(window.scrollY * 0.15, maxOffset);
      bgRef.current.style.transform = `translateY(-${offset}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // -------------------------------------

  const linkClass = ({ isActive }) =>
    isActive ? "text-indigo-400 font-semibold" : "hover:text-indigo-300";

  const mobileLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 text-xs px-3 py-1 rounded-lg transition-colors ${
      isActive
        ? "text-indigo-600 dark:text-indigo-400 font-semibold"
        : "text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-gray-200 dark:hover:bg-gray-700"
    }`;

  return (
    <div className="relative isolate flex flex-col min-h-dvh bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-100">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          ref={bgRef}
          className="h-full w-full scale-125 will-change-transform"
        >
          {isDark ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={bgVideo} type="video/mp4" />
            </video>
          ) : (
            <img
              src={bgLight}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>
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
                Sobre Mim
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="flex gap-4 items-center">
          <button className="border-1 border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 cursor-pointer">
            idioma
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            className="border-1 border-sky-600 dark:border-sky-500 bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-full p-1.5 cursor-pointer"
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
      <div className="lg:hidden sticky bottom-0 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 py-2">
        <nav>
          <ul className="flex gap-3 place-content-around">
            <li>
              <NavLink to="/" className={mobileLinkClass}>
                <Home size={18} />
                <span>Projetos</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/stacks" className={mobileLinkClass}>
                <Layers size={18} />
                <span>Stacks</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/sobre" className={mobileLinkClass}>
                <User size={18} />
                <span>Sobre Mim</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default App;
