import { useContext } from "react";
import { AppContext } from "../../context/AppContext.js";
import { BiLogoTypescript } from "react-icons/bi";
import { CgVercel } from "react-icons/cg";
import { DiBitbucket, DiGithubAlt } from "react-icons/di";
import { FaFigma, FaNodeJs, FaNpm } from "react-icons/fa";
import { FaCss3Alt, FaGitAlt, FaGitlab, FaHtml5, FaReact, FaLaravel, FaJira } from "react-icons/fa6";
import { IoLogoJavascript } from "react-icons/io";
import {
  SiEslint,
  SiJest,
  SiPostman,
  SiTailwindcss,
  SiVisualstudiocode,
  SiWebpack,
  SiCypress,
  SiStyledcomponents,
  SiPrettier,
  SiKotlin,
  SiJetpackcompose,
  SiAndroidstudio,
  SiFirebase,
  SiOpenai,
  SiGo,
  SiMongodb,
  SiDocker,
  SiPlaywright,
  SiGithubactions,
  SiStorybook,
} from "react-icons/si";

// ============ SKILL GROUPS ============
// To add a skill, drop one object into the matching group.
// `icon` may be null when there is no suitable icon.
// `labelKey` points at the translation dictionary, so group headers
// switch language together with the rest of the page.
const skillGroups = [
  {
    labelKey: "skills.groupFrontend",
    skills: [
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: IoLogoJavascript },
      { name: "TypeScript", icon: BiLogoTypescript },
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: null },
      { name: "Redux", icon: null },
      { name: "Vite", icon: null },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Styled Components", icon: SiStyledcomponents },
      { name: "Nivo Core", icon: null },
      { name: "Axios", icon: null },
      { name: "Yup", icon: null },
    ],
  },
  {
    labelKey: "skills.groupAndroid",
    skills: [
      { name: "Kotlin", icon: SiKotlin },
      { name: "Jetpack Compose", icon: SiJetpackcompose },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "Retrofit", icon: null },
      { name: "Firebase", icon: SiFirebase },
      { name: "Material Design", icon: null },
    ],
  },
  {
    labelKey: "skills.groupBackend",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Go", icon: SiGo },
      { name: "Laravel", icon: FaLaravel },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: null },
      { name: "REST API", icon: SiPostman },
    ],
  },
  {
    labelKey: "skills.groupTesting",
    skills: [
      { name: "Jest", icon: SiJest },
      { name: "Playwright", icon: SiPlaywright },
      { name: "Cypress", icon: SiCypress },
      { name: "ESLint", icon: SiEslint },
      { name: "Prettier", icon: SiPrettier },
      { name: "Light House", icon: null },
      { name: "Storybook", icon: SiStorybook },
      { name: "Webpack", icon: SiWebpack },
    ],
  },
  {
    labelKey: "skills.groupTools",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: DiGithubAlt },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "GitLab", icon: FaGitlab },
      { name: "Bitbucket", icon: DiBitbucket },
      { name: "Docker", icon: SiDocker },
      { name: "Jira", icon: FaJira },
      { name: "Figma", icon: FaFigma },
      { name: "VS Code", icon: SiVisualstudiocode },
      { name: "npm", icon: FaNpm },
      { name: "Vercel", icon: CgVercel },
      { name: "AI-Assisted Dev", icon: SiOpenai },
    ],
  },
];

function SkillChip({ name, icon: Icon }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-x-1.5 py-2 px-2.5 rounded-xl font-medium bg-red-100 text-red-800 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:bg-red-800/30 dark:text-red-500 sm:gap-x-2 sm:py-3 sm:px-3">
      {Icon ? <Icon className="shrink-0 text-base sm:text-xl" aria-hidden="true" /> : null}
      <span className="text-xs leading-snug sm:text-sm">{name}</span>
    </span>
  );
}

function Skills() {
  const { t } = useContext(AppContext);

  return (
    <section id="skills" className="mx-4 lg:mx-20">
      {/* =========== SKILLS TITLE =========== */}
      <h4 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mt-14 sm:mt-20">
        {t("skills.title")}{" "}
        <span className="text-red-800 dark:text-red-500">
          {t("skills.titleAccent")}
        </span>
      </h4>
      <p className="mt-3 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-400">
        {t("skills.intro")}
      </p>

      {/* =========== SKILL GROUPS =========== */}
      <div className="flex flex-col gap-8 mt-8">
        {skillGroups.map((group) => (
          <div key={group.labelKey}>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
              {t(group.labelKey)}
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
              {group.skills.map((skill) => (
                <SkillChip key={skill.name} name={skill.name} icon={skill.icon} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* =========== HIGHLIGHT: AI-ASSISTED WORKFLOW =========== */}
      <div className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-6">
        <h5 className="flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-zinc-100">
          <SiOpenai className="text-xl text-red-800 dark:text-red-500" aria-hidden="true" />
          {t("skills.aiTitle")}
        </h5>
        <p className="mt-2 leading-7 text-sm text-zinc-600 dark:text-zinc-400">
          {t("skills.aiSubtitle")}
        </p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          {[
            "skills.aiPoint1",
            "skills.aiPoint2",
            "skills.aiPoint3",
            "skills.aiPoint4",
          ].map((key) => (
            <li key={key} className="flex gap-2.5">
              <svg
                className="shrink-0 size-4 mt-1 text-red-800 dark:text-red-500"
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
              <span className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {t(key)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skills;
