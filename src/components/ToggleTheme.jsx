import { CgDarkMode } from "react-icons/cg";

// Rendered inside NavBar, so it stays inline without extra positioning.
// `label` comes from the translation dictionary so the tooltip switches too.
function ToggleTheme({ switchTheme, label = "Toggle theme" }) {
  return (
    <div className="group relative inline-block shrink-0">
      <button
        type="button"
        onClick={switchTheme}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-xl text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors duration-300"
        aria-label={label}
        title={label}
      >
        <CgDarkMode />
      </button>

      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full mt-2 z-50 whitespace-nowrap rounded border border-zinc-200 bg-white px-2 py-1 text-xs font-medium text-zinc-800 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
      >
        {label}
      </span>
    </div>
  );
}

export default ToggleTheme;
