import { useState, useContext, useEffect, useRef } from "react";
import { getContent } from "../../data/user_info.js";
import { AppContext } from "../../context/AppContext.js";

import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FiCopy, FiCheck } from "react-icons/fi";

function Contact() {
  const { t, lang } = useContext(AppContext);
  const user_info = getContent(lang);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  // Clear the "Copied" timer if the component unmounts mid-countdown.
  useEffect(() => {
    return () => clearTimeout(copyTimer.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(user_info.main.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. non-HTTPS) — the mailto link still works.
    }
  };

  return (
    <section id="contact" className="mt-16 pt-10 px-4 sm:px-6 sm:pt-12 lg:px-24">
      {/* =========== TITLE =========== */}
      <h4 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100">
        {t("contact.title")}
        <span className="text-red-800 dark:text-red-500">
          {t("contact.titleAccent")}
        </span>
      </h4>

      {/* =========== DESCCRIPTION =========== */}
      <p className="mt-6 sm:mt-8 leading-7 text-base text-zinc-600 dark:text-zinc-300 font-light">
        {user_info.contact.description}
      </p>

      {/* =========== LINKS =========== */}
      <div className="mt-8 sm:mt-12">
        <a
          href={user_info.socials.github}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 hover:text-zinc-700 transition-all duration-300 mt-4"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub className="self-center text-lg text-red-800 dark:text-red-500" />
          <span className="self-center">{t("contact.github")}</span>
        </a>

        {/* =========== INSTAGRAM =========== */}
        <a
          href={user_info.socials.instagram}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 hover:text-zinc-700 transition-all duration-300 mt-4"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram className="self-center text-lg text-red-800 dark:text-red-500" />
          <span className="self-center">{t("contact.instagram")}</span>
        </a>

        {/* =========== LINKEDIN =========== */}
        <a
          href={user_info.socials.linkedin}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 hover:text-zinc-700 transition-all duration-300 mt-4"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin className="self-center text-lg text-red-800 dark:text-red-500" />
          <span className="self-center">{t("contact.linkedin")}</span>
        </a>
      </div>

      <hr className="mt-6 w-full border dark:border-zinc-800 sm:w-72" />

      {/* =========== EMAIL =========== */}
      <div className="flex flex-wrap items-center gap-3 mt-6">
        <a
          href={`mailto:${user_info.main.email}`}
          className="flex text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 gap-4 hover:text-zinc-700 transition-all duration-300"
        >
          <MdEmail className="self-center text-lg text-red-800 dark:text-red-500" />
          <span>{user_info.main.email}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label={t("contact.copyAria")}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-red-700 hover:text-red-800 dark:hover:border-red-500 dark:hover:text-red-500 transition-colors duration-200"
        >
          {copied ? (
            <>
              <FiCheck className="text-sm" aria-hidden="true" /> {t("contact.copied")}
            </>
          ) : (
            <>
              <FiCopy className="text-sm" aria-hidden="true" /> {t("contact.copy")}
            </>
          )}
        </button>
      </div>
    </section>
  );
}

export default Contact;
