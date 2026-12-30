import { useContext } from "react";
import { getContent } from "../../data/user_info.js";
import { AppContext } from "../../context/AppContext.js";
import { FaLandmark } from "react-icons/fa";
import { FaBuildingUser } from "react-icons/fa6";

function BulletList({ items }) {
  if (!items?.length) return null;

  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li className="flex gap-2.5" key={item}>
          <svg
            className="shrink-0 size-4 mt-0.5 text-red-800 dark:text-red-500"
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
          <span className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function RoleItem({ role, t }) {
  const typeLabel =
    role.type === "primary"
      ? t("edu.rolePrimary")
      : role.type === "secondary"
        ? t("edu.roleSecondary")
        : null;

  return (
    <div className="mt-4 first:mt-0">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h6 className="font-semibold text-zinc-800 dark:text-white">
          {role.position}
        </h6>
        {typeof role.percent === "number" ? (
          <span className="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-800 dark:border-red-900 dark:bg-red-900/30 dark:text-red-400">
            {role.percent}% {t("edu.focus")}
          </span>
        ) : null}
        {typeLabel ? (
          <span className="text-[11px] italic text-zinc-500 dark:text-zinc-400">
            ({typeLabel})
          </span>
        ) : null}
      </div>
      {role.duration ? (
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          {role.duration}
        </p>
      ) : null}
      <BulletList items={role.descriptions} />
    </div>
  );
}

function TimelineItem({ topLabel, image, heading, subheading, items, roles }) {
  const { t } = useContext(AppContext);

  return (
    <div>
      <div className="ps-2 mb-2">
        <h5 className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
          {topLabel}
        </h5>
      </div>

      <div className="flex gap-x-3 relative group rounded-lg">
        <div className="relative last:after:hidden after:absolute after:top-0 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-zinc-200 dark:after:bg-zinc-700 dark:group-hover:after:bg-zinc-600">
          <div className="relative z-10 size-7 flex justify-center items-center">
            <div className="size-2 rounded-full bg-white border-2 border-zinc-300 group-hover:border-zinc-600 dark:bg-zinc-800 dark:border-zinc-600 dark:group-hover:border-zinc-600" />
          </div>
        </div>

        <div className="grow p-2 pb-8 min-w-0">
          <div className="flex items-center gap-x-2 font-semibold text-zinc-800 dark:text-white">
            <img
              className="size-9 shrink-0 rounded-full object-cover"
              src={image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width="36"
              height="36"
            />
            <div className="leading-5 min-w-0">
              <h5 className="font-semibold text-zinc-800 dark:text-white">
                {heading}
              </h5>
              {subheading ? (
                <p className="font-normal text-xs text-zinc-600 dark:text-zinc-400">
                  {subheading}
                </p>
              ) : null}
            </div>
          </div>

          {roles?.length
            ? roles.map((role) => (
                <RoleItem key={role.position} role={role} t={t} />
              ))
            : <BulletList items={items} />}
        </div>
      </div>
    </div>
  );
}

function EducationAndExperience() {
  const { t, lang } = useContext(AppContext);
  const user_info = getContent(lang);

  return (
    <section
      id="education-and-experience"
      className="mt-14 sm:mt-20 mx-4 lg:mx-20"
    >
      <h4 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-8 sm:mb-10">
        {t("edu.title")}{" "}
        <span className="text-red-800 dark:text-red-500">
          {t("edu.titleAccent")}
        </span>
      </h4>

      <div className="flex flex-col md:flex-row gap-8 md:gap-10">
        {/* =========== EXPERIENCE =========== */}
        <div className="w-full md:w-1/2">
          <h5 className="text-lg text-zinc-900 dark:text-white mb-4 font-bold flex gap-2 items-center">
            <FaBuildingUser className="text-xl text-red-800 dark:text-red-500" />
            {t("edu.experience")}
          </h5>

          {user_info.experience.map((exp) => (
            <TimelineItem
              key={`${exp.company}-${exp.position ?? exp.roles?.[0]?.position}`}
              topLabel={exp.duration}
              image={exp.image}
              heading={exp.company}
              subheading={exp.position}
              items={exp.descriptions}
              roles={exp.roles}
            />
          ))}
        </div>

        {/* =========== EDUCATION =========== */}
        <div className="w-full md:w-1/2">
          <h5 className="text-lg text-zinc-900 dark:text-white mb-4 font-bold flex gap-2 items-center">
            <FaLandmark className="text-xl text-red-800 dark:text-red-500" />
            {t("edu.education")}
          </h5>

          {user_info.education.map((edu) => (
            <TimelineItem
              key={`${edu.school}-${edu.degree}`}
              topLabel={edu.duration}
              image={edu.image}
              heading={edu.school}
              subheading={edu.degree}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default EducationAndExperience;
