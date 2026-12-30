import { useContext, useMemo, useState } from "react";
import { getContent } from "../../data/user_info.js";
import { AppContext } from "../../context/AppContext.js";
import Project from "../Project.jsx";
import Carousel from "../Carousel.jsx";
import ProjectModal from "../ProjectModal.jsx";

const INITIAL_COUNT = 4;
const TECH_CHIP_LIMIT = 8;

function Projects() {
  const { t, lang } = useContext(AppContext);
  const user_info = getContent(lang);
  const [seeAll, setSeeAll] = useState(false);
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showAllTechs, setShowAllTechs] = useState(false);

  const projects = user_info.projects;

  // Unique technology list for the filter chips, derived from every project.
  const allTechs = useMemo(() => {
    const set = new Set();
    projects.forEach((project) => {
      project.technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean)
        .forEach((tech) => set.add(tech));
    });
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [projects]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTech =
        activeTech === "All" ||
        project.technologies
          .split(",")
          .map((tech) => tech.trim().toLowerCase())
          .includes(activeTech.toLowerCase());

      if (!matchesTech) return false;
      if (!needle) return true;

      return (
        project.title.toLowerCase().includes(needle) ||
        project.description.toLowerCase().includes(needle) ||
        project.technologies.toLowerCase().includes(needle)
      );
    });
  }, [projects, query, activeTech]);

  const isFiltering = query.trim() !== "" || activeTech !== "All";
  const isPersonal = (project) =>
    project.badge === "personalLive" || project.badge === "personal";

  const personalProjects = filtered.filter(isPersonal);
  const companyProjects = filtered.filter((project) => !isPersonal(project));

  const hiddenCompanyCount = isFiltering
    ? 0
    : Math.max(companyProjects.length - INITIAL_COUNT, 0);
  const visibleCompanyProjects =
    seeAll || isFiltering
      ? companyProjects
      : companyProjects.slice(0, INITIAL_COUNT);

  const renderProject = (project, index) => (
    <Project
      key={`${project.title}-${index}`}
      title={project.title}
      description={project.description}
      technologies={project.technologies}
      link={project.link}
      img={project.img}
      images={project.images}
      portrait={project.portrait}
      badge={project.badge}
      onOpen={() => setSelected(project)}
    />
  );

  // Trim the chip row so it does not turn into a wall of tags.
  // The active technology is always kept visible, even beyond the limit.
  const visibleTechs = useMemo(() => {
    if (showAllTechs) return allTechs;
    const head = allTechs.slice(0, TECH_CHIP_LIMIT);
    if (activeTech !== "All" && !head.includes(activeTech)) {
      head[head.length - 1] = activeTech;
    }
    return head;
  }, [allTechs, showAllTechs, activeTech]);

  const hiddenTechCount = allTechs.length - visibleTechs.length;

  const resetFilters = () => {
    setQuery("");
    setActiveTech("All");
    setSeeAll(false);
  };

  return (
    <section id="projects" className="px-4 sm:px-6 lg:px-16">
      <h4 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-2">
        {t("projects.title")}{" "}
        <span className="text-red-800 dark:text-red-500">
          {t("projects.titleAccent")}
        </span>
      </h4>
      <p className="text-zinc-600 dark:text-zinc-400 leading-7 mb-8">
        {t("projects.intro")}
      </p>

      {/* =========== CAROUSEL ROW =========== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-3">
            {t("projects.chartsLabel")}
          </h5>
          <Carousel
            items={user_info.certificates}
            label={t("projects.chartsAria")}
          />
        </div>
        <div>
          <h5 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-3">
            {t("projects.uiLabel")}
          </h5>
          <Carousel
            items={user_info.usage_examples}
            label={t("projects.uiAria")}
          />
        </div>
      </div>

      {/* =========== FILTER & PENCARIAN =========== */}
      <div className="mt-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {t("projects.allProjects")}
            <span className="ml-2 font-normal normal-case text-zinc-400 dark:text-zinc-500">
              ({filtered.length} {t("projects.countOf")} {projects.length})
            </span>
          </p>

          <div className="relative w-full sm:max-w-xs">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("projects.searchPlaceholder")}
              aria-label={t("projects.searchAria")}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 placeholder:text-zinc-400 focus:border-red-700 focus:outline-none focus:ring-1 focus:ring-red-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:placeholder:text-zinc-500"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {visibleTechs.map((tech) => {
            const isActive = tech === activeTech;
            return (
              <button
                type="button"
                key={tech}
                onClick={() => setActiveTech(tech)}
                aria-pressed={isActive}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-red-800 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {tech}
              </button>
            );
          })}

          {(hiddenTechCount > 0 || showAllTechs) && (
            <button
              type="button"
              onClick={() => setShowAllTechs((prev) => !prev)}
              aria-expanded={showAllTechs}
              className="rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:border-red-700 hover:text-red-800 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-red-500 dark:hover:text-red-500 transition-colors"
            >
              {showAllTechs
                ? t("projects.toggleTechs")
                : `+${hiddenTechCount} ${t("projects.more")}`}
            </button>
          )}
        </div>
      </div>

      {/* =========== PROJECT GRID =========== */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
          <p className="text-zinc-500 dark:text-zinc-400">
            {t("projects.empty")}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-red-900 transition-colors"
          >
            {t("projects.resetFilters")}
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {personalProjects.length > 0 && (
            <div>
              <div className="flex items-baseline justify-between gap-3 border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <h5 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {t("projects.personalGroup")}
                </h5>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {personalProjects.length}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-12 mt-8 items-stretch">
                {personalProjects.map(renderProject)}
              </div>
            </div>
          )}

          {companyProjects.length > 0 && (
            <div>
              <div className="flex items-baseline justify-between gap-3 border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <h5 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {t("projects.companyGroup")}
                </h5>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {companyProjects.length}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-12 mt-8 items-stretch">
                {visibleCompanyProjects.map(renderProject)}
              </div>

              {hiddenCompanyCount > 0 && (
                <div className="flex justify-center mt-10">
                  <button
                    type="button"
                    onClick={() => setSeeAll((prev) => !prev)}
                    aria-expanded={seeAll}
                    className="w-full max-w-xs sm:max-w-sm px-8 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium hover:bg-red-800 hover:text-white hover:border-red-800 dark:hover:bg-red-800 dark:hover:border-red-800 transition-all duration-300"
                  >
                    {seeAll
                      ? t("projects.showLess")
                      : `${t("projects.showAll")} (${hiddenCompanyCount} ${t("projects.more")})`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

export default Projects;
