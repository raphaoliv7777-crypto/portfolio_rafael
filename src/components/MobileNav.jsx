import { NavLink } from "react-router-dom";
import { navLinks } from "../constants/navLinks";

export default function MobileNav() {
  const mobileLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 text-xs px-3 py-1 rounded-lg transition-colors ${
      isActive
        ? "text-indigo-600 dark:text-indigo-400 font-semibold"
        : "text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-gray-200 dark:hover:bg-gray-700"
    }`;

  return (
    <div className="lg:hidden sticky bottom-0 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 py-2">
      <nav>
        <ul className="flex gap-3 place-content-around">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} className={mobileLinkClass}>
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
