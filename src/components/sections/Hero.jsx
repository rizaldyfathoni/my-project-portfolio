import { useContext } from "react";
import { getContent } from "../../data/user_info.js";
import { AppContext } from "../../context/AppContext.js";
import { IoIosArrowForward } from "react-icons/io";

function Hero() {
  const { t, lang } = useContext(AppContext);
  const user_info = getContent(lang);

  return (
    <section
      id="hero"
      className="pb-16 sm:pb-24 md:pb-36 pt-16 sm:pt-24 md:pt-32 flex px-4 sm:px-6 lg:px-24"
    >
      <div className="self-center">
        {/* =========== FOTO MOBILE + TOOLTIP CSS-ONLY =========== */}
        <div className="group relative mb-6 w-20 lg:hidden">
          <img
            src={user_info.main.photo}
            className="w-20 h-20 rounded-full object-cover"
            alt={t("hero.photoAlt")}
            width="80"
            height="80"
            fetchpriority="high"
            decoding="async"
          />
          <span
            role="tooltip"
            className="pointer-events-none absolute left-full top-1/2 z-10 ml-2 -translate-y-1/2 whitespace-nowrap rounded border border-zinc-200 bg-white px-2 py-1 text-xs font-medium text-zinc-900 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          >
            {t("hero.greeting")}
          </span>
        </div>

        <div className="flex gap-2 items-center flex-wrap md:flex-nowrap">
          <div className="lg:w-[80%] text-zinc-900 dark:text-zinc-100 self-center">
            {/* Availability status — the first signal a recruiter looks for. */}
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-400">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {t("hero.available")}
            </span>

            <h1 className="font-black mt-4 text-4xl sm:text-5xl lg:w-[85%]">
              {user_info.main.name}
            </h1>

            <p className="mt-2 text-lg font-medium text-zinc-600 dark:text-zinc-400">
              {user_info.main.role}
            </p>

            <p className="mt-6 dark:text-zinc-300 text-base font-light lg:w-[87%] leading-7">
              {user_info.main.description}
            </p>

            <p className="mt-6 dark:text-zinc-300 text-base lg:w-[87%] leading-7 font-bold">
              {t("hero.tagline")}
            </p>

            {/* Core tech summary, scannable in about three seconds. */}
            <ul className="mt-6 flex flex-wrap gap-2 lg:w-[87%]" aria-label={t("hero.coreTech")}>
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Go",
                "Kotlin",
                "Jetpack Compose",
              ].map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 mt-8 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
              <a
                href="#projects"
                className="w-full px-6 py-3 rounded-lg border border-black text-center hover:bg-red-800 hover:text-white hover:border-red-800 dark:border-white font-medium transition-all duration-300 sm:w-auto"
              >
                {t("hero.viewProjects")}
              </a>
              <a
                href={user_info.main.resume}
                download="CV Rizaldy Fathoni.pdf"
                className="w-full px-6 py-3 rounded-lg bg-red-800 text-white text-center border border-red-800 hover:bg-red-900 hover:border-red-900 font-medium transition-all duration-300 sm:w-auto"
              >
                {t("hero.downloadCv")}
              </a>
              <a
                href="#contact"
                className="w-full px-6 py-3 justify-center hover:text-red-800 dark:hover:text-red-500 transition-all duration-300 flex gap-3 hover:gap-4 sm:w-auto"
              >
                <span className="self-center font-medium">{t("hero.contact")}</span>
                <IoIosArrowForward className="self-center" />
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:w-[340px] xl:w-[480px] shrink-0 self-center">
            <img
              className="rounded-[10%] transform rotate-3"
              src={user_info.main.photo}
              alt={t("hero.photoAlt")}
              width="480"
              height="480"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
