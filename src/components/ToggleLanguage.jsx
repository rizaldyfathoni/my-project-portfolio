import { useContext } from "react";
import { AppContext } from "../context/AppContext.js";

// Tombol ganti bahasa. Menampilkan kode bahasa TUJUAN (bukan yang aktif),
// karena itu yang akan terjadi kalau diklik — pola yang sama dengan
// tombol tema di sebelahnya.
function ToggleLanguage() {
  const { lang, switchLang, t } = useContext(AppContext);
  const label = t("nav.toggleLanguage");
  const short = t("nav.languageShort");

  return (
    <div className="group relative inline-block shrink-0">
      <button
        type="button"
        onClick={switchLang}
        aria-label={label}
        title={label}
        lang={lang === "en" ? "id" : "en"}
        className="flex h-9 min-w-[2.25rem] items-center justify-center rounded-lg border border-zinc-300 px-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 transition-colors duration-300 hover:border-red-700 hover:text-red-800 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-red-500 dark:hover:text-red-500"
      >
        {short}
      </button>

      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-50 mt-2 whitespace-nowrap rounded border border-zinc-200 bg-white px-2 py-1 text-xs font-medium text-zinc-800 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
      >
        {label}
      </span>
    </div>
  );
}

export default ToggleLanguage;
