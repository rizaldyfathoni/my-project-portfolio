import { useContext } from "react";
import { AppContext } from "../context/AppContext.js";
import { CiLink } from "react-icons/ci";

function Project({ title, description, technologies, link, img, images, portrait, badge, onOpen }) {
  const { t } = useContext(AppContext);
  const screenshotCount = images?.length ?? 0;
  const badgeKey = badge
    ? `projects.badge${badge.charAt(0).toUpperCase()}${badge.slice(1)}`
    : null;
  const badgeLabel = badgeKey ? t(badgeKey) : null;
  return (
    <div className="group relative flex h-full flex-col p-4 transition-all duration-300 sm:p-6 md:rounded-xl hover:bg-zinc-100 hover:dark:bg-zinc-900">
      {/* =========== TECHNOLOGIES USED =========== */}
      <div className="flex flex-wrap gap-2 py-2">
        {(technologies || "")
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean)
          .map((tech) => (
            <span
              className="inline-flex items-center gap-x-1.5 py-1.5 px-3 whitespace-nowrap rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-800/30 dark:text-red-500"
              key={tech}
            >
              {tech}
            </span>
          ))}
      </div>

      {/* =========== PROJECT TITLE =========== */}
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <h5 className="font-bold text-lg text-zinc-700 dark:text-zinc-300">
          {title}
        </h5>
        {badgeLabel ? (
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
              badge === "personalLive"
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-800/30 dark:text-emerald-400"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {badgeLabel}
          </span>
        ) : null}
      </div>

      {/* =========== PROJECT IMAGE =========== */}
      {img ? (
        <div className="relative mt-4 overflow-hidden rounded-lg aspect-[16/10] bg-zinc-100 dark:bg-zinc-900">
          {portrait ? (
            <img
              src={img}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl opacity-70"
            />
          ) : null}
          <img
            src={img}
            alt={`${title} preview`}
            loading="lazy"
            decoding="async"
            width={portrait ? "720" : "1600"}
            height={portrait ? "1280" : "1000"}
            className={
              portrait
                ? "relative z-10 h-full w-full object-contain object-top p-2 rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
                : "w-full h-full object-cover object-top rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
            }
          />
          {screenshotCount > 1 ? (
            <span className="absolute right-2 top-2 z-20 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {screenshotCount} {t("projects.screenshots")}
            </span>
          ) : null}
        </div>
      ) : null}

      {/* =========== PROJECT DESCRIPTION =========== */}
      <p className="leading-7 text-zinc-500 dark:text-zinc-300 font-light text-base mt-4">
        {description}
      </p>

      {/* mt-auto keeps the action row pinned to the bottom of the card even
          when descriptions differ in length. */}
      <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 text-zinc-600 dark:text-zinc-300 font-medium sm:gap-6">
        {onOpen ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${t("projects.viewDetailsFor")} ${title}`}
            className="flex items-center gap-2 hover:text-red-800 hover:dark:text-red-500 cursor-pointer transition-all duration-300"
          >
            <span className="text-xs">{t("projects.detail")}</span>
          </button>
        ) : null}

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t("projects.openInNewTab")} — ${title}`}
            className="flex gap-2 hover:text-red-800 hover:dark:text-red-500 cursor-pointer transition-all duration-300"
          >
            <CiLink className="text-2xl self-center" aria-hidden="true" />
            <span className="text-xs self-center">{t("projects.viewProject")}</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}

export default Project;
