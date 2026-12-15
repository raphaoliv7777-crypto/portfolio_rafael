import { Sun, Moon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../constants/navLinks";

export default function Header({ isDark, onToggleTheme }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-indigo-600 dark:text-indigo-400 font-semibold"
      : "text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-300";

  return (
    <header className="sticky top-0 z-50 flex gap-4 place-content-between p-2 border-b-1 border-b-blue-500/30 bg-gray-100 lg:bg-gray-100/70 dark:bg-gray-800 dark:lg:bg-gray-800/70 backdrop-blur-xs">
      <span>Rafael Oliveira</span>
      <nav className="hidden lg:flex">
        <ul className="flex gap-3">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex gap-4 items-center">
        <button className="border-1 border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 cursor-pointer">
          idioma
        </button>
        <button
          onClick={onToggleTheme}
          aria-label={isDark ? "Ativar modo claro" : "Ativar modo noturno"}
          className="border-1 border-sky-600 dark:border-sky-500 bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white rounded-full p-1.5 cursor-pointer"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
