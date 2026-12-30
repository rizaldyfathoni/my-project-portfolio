import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../context/AppContext.js";

// Pure React carousel. Supports click, keyboard (left/right arrows),
// and touch swipe.
// `label` must be unique when a page renders more than one carousel,
// so screen readers can tell them apart.
function Carousel({ items, label }) {
  const { t } = useContext(AppContext);
  const [index, setIndex] = useState(0);
  const total = items.length;
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (next) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total]
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    // 50px threshold so vertical scrolling does not trigger a slide change.
    if (Math.abs(delta) < 50) return;
    goTo(delta > 0 ? index - 1 : index + 1);
  };

  // Keep the index valid when the item count changes (e.g. after filtering).
  useEffect(() => {
    if (index > total - 1) setIndex(0);
  }, [index, total]);

  if (total === 0) return null;

  return (
    <div className="mt-2">
      <div className="relative">
        <div
          className="relative w-full overflow-hidden bg-white dark:bg-gray-800 rounded-lg"
          role="region"
          aria-roledescription="carousel"
          aria-label={label || t("carousel.region")}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex flex-nowrap transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {items.map((item, i) => (
              <div
                className="w-full shrink-0 grow-0 basis-full"
                key={`${item.title}-${i}`}
                aria-hidden={i !== index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} ${t("carousel.slideOf")} ${total}`}
              >
                <div className="h-full bg-gray-100 p-2 dark:bg-black hover:dark:bg-zinc-900 sm:p-3">
                  <div className="flex-row p-2 text-zinc-500 dark:text-zinc-300 sm:p-4">
                    <div className="flex flex-wrap gap-2 py-2">
                      {(item.tech || "")
                        .split(",")
                        .map((tech) => tech.trim())
                        .filter(Boolean)
                        .map((tech) => (
                          <span
                            className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-full text-xs font-medium whitespace-nowrap bg-red-100 text-red-800 dark:bg-red-800/30 dark:text-red-500"
                            key={tech}
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                    <div className="font-bold py-4 text-zinc-900 dark:text-white sm:py-6">
                      {item.title}
                    </div>
                    <img
                      src={item.img}
                      alt={`${item.title} ${t("modal.previewAlt")}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded"
                    />
                    <div className="mt-4 text-sm sm:mt-6 sm:text-base">{item.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* =========== PENANDA POSISI =========== */}
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white tabular-nums">
            {index + 1}/{total}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goTo(index - 1)}
          className="absolute top-1/2 -translate-y-1/2 start-2 inline-flex justify-center items-center size-9 sm:size-10 rounded-full bg-white/90 text-gray-800 shadow-md hover:bg-white dark:bg-zinc-900/90 dark:text-white dark:hover:bg-zinc-900"
        >
          <svg
            className="flex-shrink-0 size-5"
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
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span className="sr-only">{t("carousel.prev")}</span>
        </button>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          className="absolute top-1/2 -translate-y-1/2 end-2 inline-flex justify-center items-center size-9 sm:size-10 rounded-full bg-white/90 text-gray-800 shadow-md hover:bg-white dark:bg-zinc-900/90 dark:text-white dark:hover:bg-zinc-900"
        >
          <span className="sr-only">{t("carousel.next")}</span>
          <svg
            className="flex-shrink-0 size-5"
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
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-1">
        {items.map((_, i) => (
          <button
            type="button"
            key={i}
            onClick={() => goTo(i)}
            aria-label={`${t("carousel.goToSlide")} ${i + 1}`}
            aria-current={i === index}
            className="p-1.5"
          >
            <span
              className={`block size-2.5 rounded-full border transition-colors ${
                i === index
                  ? "bg-red-700 border-red-700 dark:bg-red-500 dark:border-red-500"
                  : "bg-transparent border-gray-500 dark:border-neutral-400"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
