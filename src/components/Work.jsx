import { useCallback, useEffect, useRef, useState } from "react";

export default function Work() {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const work = [
    {
      name: "Ventas y Logística - Modepsa",
      icon: "./img/modepsa.png",
      description: "Servicio Web",
      link: "https://modepsa.netlify.app/login", 
    },
    {
      name: "Portal de Noticias - El Patriota",
      icon: "./img/elpatriota.png",
      description: "Diseño Web",
      link: "https://calledmediego.github.io/el-patriota-portal-noticias/inicio/", 
    },
    {
      name: "App de Músicas y Podcasts",
      icon: "./img/soundwave.png",
      description: "MVP",
      link: "https://soundwave-zig9.onrender.com/",
    },
    {
      name: "E-commerce Skinet",
      icon: "./img/skinet.jpg",
      description: "App Fullstack",
      link: "https://skinet-portfolio-diego-a0gdfhfccpfcgafd.chilecentral-01.azurewebsites.net/",
    },
    {
      name: "Sitio Web Blog Personal",
      icon: "./img/blog.jpg",
      description: "App Fullstack",
      link: "https://github.com/calledmeDiego/Blog-Code-Pulse",
    },
    {
      name: "Sistema de gestión de información",
      icon: "./img/archivoregional.jpg",
      description: "Mini-ERP",
      link: "https://github.com/calledmeDiego/aspPrueba",
    }
  ];

  const updateScrollState = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    setCanScrollLeft(carousel.scrollLeft > 1);
    setCanScrollRight(
      carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1
    );
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector("[data-carousel-card]");
    const track = carousel.querySelector("[data-carousel-track]");
    const gap = track
      ? Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
      : 0;
    const distance =
      (firstCard?.getBoundingClientRect().width ?? carousel.clientWidth * 0.8) +
      gap;

    carousel.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  const cardClasses =
    "rounded-2xl p-4 border border-lightBorder dark:border-white/10 bg-lightCard dark:bg-darkCard hover:bg-lightBg2 dark:hover:bg-white/5 duration-300 transition-colors group";

  const demoButtonClasses =
    "shrink-0 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-darkTheme transition duration-200 hover:bg-buttonHover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <div id="work" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-sm font-code uppercase tracking-widest text-lightAccent dark:text-primary dark:text-brand">
        Mi portafolio
      </h4>

      <h2 className="text-center text-4xl sm:text-5xl font-semibold tracking-tight">
        Lo que he construido
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 text-lightMuted dark:text-darkMuted">
       Trabajos independientes que logré como desarrollador Fullstack.
        Aplicaciones web completas, APIs y soluciones digitales construidas de
        principio a fin.
      </p>

      <div className="relative my-10">
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label="Previous projects"
            aria-controls="work-carousel"
            className="absolute left-0 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-secondary bg-primary text-darkTheme transition duration-200 hover:bg-buttonHover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {"<"}
          </button>
        )}

        <div
          id="work-carousel"
          ref={carouselRef}
          role="region"
          aria-label="Portfolio projects"
          tabIndex={0}
          onScroll={updateScrollState}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="overflow-x-auto scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div data-carousel-track className="flex w-max gap-5 py-2">
            {work.map((project) => {
              // Acepta href y mantiene link para los datos existentes.
              const href = project.href || project.link || "";
              const isExternal = /^https?:\/\//i.test(href);
              const target =
                project.target ?? (isExternal ? "_blank" : undefined);
              const rel =
                target === "_blank" ? "noopener noreferrer" : undefined;

              return (
                <article
                  key={project.name}
                  data-carousel-card
                  className={`w-[min(62vw,320px)] shrink-0 snap-start sm:w-[min(42vw,340px)] lg:w-[340px] ${cardClasses}`}
                >
                  <div
                    aria-hidden="true"
                    className="aspect-square bg-no-repeat bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: `url(${project.icon})` }}
                  />

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-semibold text-lightText dark:text-darkText">
                        {project.name}
                      </h2>

                      <p className="inline-block mt-2 px-3 py-0.5 rounded-lg bg-lightBg2 dark:bg-white/5 font-code text-xs text-lightMuted dark:text-darkMuted">
                        {project.description}
                      </p>
                    </div>

                    {href ? (
                      <a
                        href={href}
                        target={target}
                        rel={rel}
                        aria-label={`Open demo: ${project.name}${
                          target === "_blank" ? " (opens in a new tab)" : ""
                        }`}
                        className={`${demoButtonClasses} cursor-pointer`}
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-5 w-5"
                        >
                          <path
                            d="M7 17 17 7M7 7h10v10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Add a demo URL to activate this button"
                        aria-label={`Demo URL not set for ${project.name}`}
                        className={`${demoButtonClasses} cursor-not-allowed`}
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-5 w-5"
                        >
                          <path
                            d="M7 17 17 7M7 7h10v10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label="Next projects"
            aria-controls="work-carousel"
            className="absolute right-0 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-secondary bg-primary text-darkTheme transition duration-200 hover:bg-buttonHover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {">"}
          </button>
        )}
      </div>
    </div>
  );
}