import { useContext } from "react";
import { getContent } from "../../data/user_info.js";
import { AppContext } from "../../context/AppContext.js";
import { FaArrowCircleUp } from "react-icons/fa";

function Footer() {
  const { t, lang } = useContext(AppContext);
  const user_info = getContent(lang);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="p-4 py-6 text-center md:flex md:items-center md:justify-between gap-4">
      {/* =========== USER COPYRIGHT =========== */}
      <p className="text-zinc-600 self-center mt-2 md:mt-0 dark:text-zinc-300 text-sm font-light">
        © {new Date().getFullYear()} {user_info.main.name}. {t("footer.rights")}
      </p>
      {/* =========== SCROLL ON TOP BUTTON =========== */}
      <button
        type="button"
        onClick={scrollToTop}
        className="text-zinc-600 self-center mt-2 md:mt-0 dark:text-zinc-300 mx-auto md:mx-0 text-sm font-light inline-flex items-center gap-2 hover:text-red-800 dark:hover:text-red-500 transition-colors duration-200"
      >
        <FaArrowCircleUp className="self-center text-red-800 dark:text-red-500" aria-hidden="true" />
        {t("footer.backToTop")}
      </button>
    </footer>
  );
}

export default Footer;
