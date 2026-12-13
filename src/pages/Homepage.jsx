import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext.js";

import NavBar from "../components/NavBar.jsx";
import Reveal from "../components/Reveal.jsx";

import Hero from "../components/sections/Hero.jsx";
import Projects from "../components/sections/Projects.jsx";
import Contact from "../components/sections/Contact.jsx";
import Footer from "../components/sections/Footer.jsx";
import EducationAndExperience from "../components/sections/EducationAndExperience.jsx";
import Skills from "../components/sections/Skills.jsx";

function Homepage() {
  const { t } = useContext(AppContext);
  const location = useLocation();

  // Scroll back to the top on route change so the user never lands mid-page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="relative bg-zinc-100 dark:bg-zinc-900">
      <div className="xl:w-[1200px] md:mx-auto h-full border-x border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        {/* Skip link: lets keyboard users jump straight to the content. */}
        <a href="#main-content" className="skip-link">
          {t("a11y.skipToContent")}
        </a>

        <NavBar />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Reveal>
            <Projects />
          </Reveal>
          <Reveal>
            <EducationAndExperience />
          </Reveal>
          <Reveal>
            <Skills />
          </Reveal>
          <Reveal>
            <Contact />
          </Reveal>
        </main>

        <hr className="mt-12 border border-zinc-300 dark:border-zinc-800" />
        <Footer />
      </div>
    </div>
  );
}

export default Homepage;
