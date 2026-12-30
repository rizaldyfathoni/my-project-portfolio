import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext.js";
import { FaSadTear } from "react-icons/fa";

function NotFound() {
    const { t } = useContext(AppContext);

    // 404 pages should not be indexed by search engines.
    useEffect(() => {
        const previousTitle = document.title;
        document.title = `${t("notFound.title")} — Rizaldy Fathoni`;

        const previousRobots = document
            .querySelector('meta[name="robots"]')
            ?.getAttribute("content");
        let robots = document.querySelector('meta[name="robots"]');
        if (!robots) {
            robots = document.createElement("meta");
            robots.setAttribute("name", "robots");
            document.head.appendChild(robots);
        }
        robots.setAttribute("content", "noindex, nofollow");

        return () => {
            document.title = previousTitle;
            if (previousRobots != null) {
                robots.setAttribute("content", previousRobots);
            } else {
                robots.remove();
            }
        };
    }, [t]);

    return (
        <div className="bg-zinc-50 dark:bg-zinc-900">
            <div className="md:max-w-[1200px] mx-auto h-full border-x border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                <div className='flex min-h-[100dvh] justify-center px-6 py-10'>
                    <div className='self-center text-zinc-900 dark:text-zinc-300'>
                        <div className='flex text-4xl sm:text-5xl justify-center font-bold gap-4'>
                            {t("notFound.title")} <FaSadTear aria-hidden="true" />
                        </div>
                        <div className="text-center leading-7 mt-6 text-lg font-light text-zinc-500 dark:text-zinc-400">
                            {t("notFound.description")}
                        </div>
                        <div className='text-center mt-6'>
                            <a href="/" className='inline-block bg-red-800 hover:bg-red-700 text-white px-6 py-4 rounded-xl'>
                                {t("notFound.back")}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotFound
