import { socialLinks } from "../constants/socialLinks";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="flex items-center justify-between gap-4 border-t border-gray-200 dark:border-gray-700/70 bg-gray-100/70 dark:bg-gray-900/60 backdrop-blur-xs px-4 py-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
      <p>© {currentYear} Rafael Oliveira. Todos os direitos reservados.</p>

      <div className="flex items-center gap-3 shrink-0">
        {socialLinks.map(({ name, href, icon }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
            className="p-1.5 rounded-full transition-colors hover:text-sky-600 dark:hover:text-sky-400 hover:bg-gray-200/70 dark:hover:bg-gray-800"
          >
            {icon}
          </a>
        ))}
      </div>
    </footer>
  );
}
