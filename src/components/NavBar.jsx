import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext.js";
import ToggleTheme from "./ToggleTheme.jsx";
import ToggleLanguage from "./ToggleLanguage.jsx";

// `key` menunjuk ke kamus terjemahan, bukan teks langsung.
const navItems = [
  { href: "#projects", key: "nav.projects" },
  { href: "#education-and-experience", key: "nav.experience" },
  { href: "#skills", key: "nav.skills" },
  { href: "#contact", key: "nav.contact" },
];

function NavBar() {
  const { switchTheme, t } = useContext(AppContext);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Progres baca halaman 0-100%.
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);

      // Section aktif = section terakhir yang top-nya sudah lewat ambang.
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          current = id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-white/85 dark:bg-zinc-950/85 backdrop-blur border-b border-zinc-200 dark:border-zinc-800"
          : "bg-transparent border-b border-transparent"
      }`}
      aria-label={t("nav.home")}
    >
      <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3">
        <ul className="flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto text-sm no-scrollbar sm:gap-1">
          {navItems.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`inline-block whitespace-nowrap px-2.5 py-2 rounded-lg font-medium transition-colors duration-200 sm:px-3 sm:py-1.5 ${
                    isActive
                      ? "bg-red-100 text-red-800 dark:bg-red-800/30 dark:text-red-500"
                      : "text-zinc-600 hover:text-red-800 dark:text-zinc-400 dark:hover:text-red-500"
                  }`}
                >
                  {t(item.key)}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <ToggleLanguage />
          <ToggleTheme switchTheme={switchTheme} label={t("nav.toggleTheme")} />
        </div>
      </div>

      {/* =========== SCROLL PROGRESS =========== */}
      <div
        className="absolute bottom-0 start-0 h-0.5 bg-red-700 dark:bg-red-500 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-label={t("nav.progress")}
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </nav>
  );
}

export default NavBar;
