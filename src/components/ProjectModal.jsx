import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AppContext } from "../context/AppContext.js";

// Project detail modal. Rendered in a portal so parent overflow cannot clip it.
// Handles Escape, backdrop click, a simple focus trap, and scroll lock.
function ProjectModal({ project, onClose }) {
  const { t } = useContext(AppContext);
  const [zoomed, setZoomed] = useState(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const lightboxRef = useRef(null);
  const lightboxCloseRef = useRef(null);
  const zoomTriggerRef = useRef(null);
  const zoomedRef = useRef(null);
  zoomedRef.current = zoomed;
  const badgeKey = project.badge
    ? `projects.badge${project.badge.charAt(0).toUpperCase()}${project.badge.slice(1)}`
    : null;
  const badgeLabel = badgeKey ? t(badgeKey) : null;
  const gallery = (project.images || []).map((item) =>
    typeof item === "string" ? { src: item, captionKey: null } : item
  );
  const captionFor = (item, index) =>
    item.captionKey ? t(item.captionKey) : `${t("modal.previewAlt")} ${index + 1}`;

  const closeZoom = useCallback(() => {
    setZoomed(null);
    zoomTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (zoomedRef.current !== null) {
          closeZoom();
          return;
        }
        onClose();
        return;
      }

      const container =
        zoomedRef.current !== null ? lightboxRef.current : panelRef.current;
      if (event.key !== "Tab" || !container) return;

      // Focus trap: Tab must not escape the modal (or the image lightbox).
      const focusables = container.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousActive instanceof HTMLElement) previousActive.focus();
    };
  }, [onClose, closeZoom]);

  useEffect(() => {
    if (zoomed !== null) lightboxCloseRef.current?.focus();
  }, [zoomed]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 p-4 dark:border-zinc-800 sm:p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                id="project-modal-title"
                className="text-xl font-bold break-words text-zinc-900 dark:text-zinc-100"
              >
                {project.title}
              </h3>
              {badgeLabel ? (
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    project.badge === "personalLive"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-800/30 dark:text-emerald-400"
                      : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {badgeLabel}
                </span>
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies
                .split(",")
                .map((tech) => tech.trim())
                .filter(Boolean)
                .map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800 dark:bg-red-800/30 dark:text-red-500"
                  >
                    {tech}
                  </span>
                ))}
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors"
            aria-label={t("modal.close")}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5">
          {gallery.length ? (
            <div className="mb-5">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {t("modal.screenshots")}
              </h4>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {gallery.map((item, index) => (
                  <figure key={item.src} className="min-w-0">
                    <button
                      type="button"
                      onClick={(event) => {
                        zoomTriggerRef.current = event.currentTarget;
                        setZoomed(index);
                      }}
                      aria-label={`${t("modal.zoomImage")}: ${captionFor(item, index)}`}
                      className="group relative block w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-700 dark:focus:ring-red-500"
                    >
                      <img
                        src={item.src}
                        alt={`${project.title} — ${captionFor(item, index)}`}
                        loading="lazy"
                        decoding="async"
                        width="720"
                        height="1280"
                        className="w-full aspect-[9/16] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1.5 text-left text-[11px] font-medium text-white">
                        {captionFor(item, index)}
                      </span>
                    </button>
                  </figure>
                ))}
              </div>
            </div>
          ) : project.img ? (
            <img
              src={project.img}
              alt={`${project.title} ${t("modal.previewAlt")}`}
              className="mb-5 w-full h-auto rounded-lg"
              decoding="async"
            />
          ) : null}

          <p className="leading-7 text-zinc-600 dark:text-zinc-300">
            {project.description}
          </p>

          {project.role || project.year ? (
            <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.role ? (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    {t("modal.role")}
                  </dt>
                  <dd className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">
                    {project.role}
                  </dd>
                </div>
              ) : null}
              {project.year ? (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    {t("modal.year")}
                  </dt>
                  <dd className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">
                    {project.year}
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          {project.highlights?.length ? (
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {t("modal.highlights")}
              </h4>
              <ul className="mt-2 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <svg
                      className="shrink-0 size-4 mt-1 text-red-800 dark:text-red-500"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-900 transition-colors"
            >
              {t("modal.visitProject")}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          ) : null}
        </div>
      </div>

      {zoomed !== null && gallery[zoomed] ? (
        <div
          ref={lightboxRef}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${captionFor(gallery[zoomed], zoomed)}`}
          onClick={closeZoom}
        >
          <img
            src={gallery[zoomed].src}
            alt={`${project.title} — ${captionFor(gallery[zoomed], zoomed)}`}
            className="max-h-[92vh] max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            ref={lightboxCloseRef}
            type="button"
            onClick={closeZoom}
            aria-label={t("modal.closeZoom")}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>,
    document.body
  );
}

export default ProjectModal;
