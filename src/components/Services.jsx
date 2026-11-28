import { useCallback, useEffect, useRef, useState } from "react";
import { Monitor, Server, Database, ClipboardCheck } from "lucide-react";

export default function Services() {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const services = [
    {
      name: "Diseño Web",
      icon: <Monitor size={32} className="text-zinc-900" />,
      description:
        "Diseño y maquetación de páginas web a medida. Transformo ideas en layouts visuales funcionales, optimizados para ofrecer la mejor experiencia en cualquier dispositivo.",
      link: "#",
    },
    {
      name: "Backend y APIs",
      icon: <Server size={32} className="text-zinc-900" />,
      description:
        "Desarrollo de la lógica del servidor y creación de APIs RESTful. Construyo la estructura que hace que tu aplicación funcione de forma segura y eficiente.",
      link: "#",
    },
    {
      name: "Gestión de Bases de Datos",
      icon: <Database size={32} className="text-zinc-900" />,
      description:
        "Diseño, estructuración y conexión de bases de datos. Manejo la persistencia de datos para que la información de tus usuarios esté siempre organizada y segura.",
      link: "#",
    },
    {
      name: "Análisis de Requerimientos",
      icon: <ClipboardCheck size={32} className="text-zinc-900" />,
      description:
        "Traduzco tus ideas en soluciones técnicas. Analizo requerimientos funcionales y no funcionales para asegurar que el software cumpla exactamente con lo que tu negocio necesita.",
      link: "#",
    },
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
    const carousel = carouselRef.current;
    if (!carousel) return;

    updateScrollState();
    carousel.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      carousel.removeEventListener("scroll", updateScrollState);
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

  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-courier text-lightAccent dark:text-primary">
        ¿Qué ofrezco?
      </h4>
      <h2 className="text-center text-5xl font-semibold tracking-tight">
        Mis Servicios
      </h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 text-zinc-600 dark:text-zinc-300">
        Ofrezco desarrollo web completo, desde la conceptualización hasta el
        despliegue. Combino análisis de requerimientos, diseño UX y programación
        Fullstack para crear aplicaciones que resuelven problemas reales.
      </p>

      <div className="relative my-10">
        <button
          type="button"
          onClick={() => scrollCarousel(-1)}
          disabled={!canScrollLeft}
          aria-label="Ver servicios anteriores"
          className="absolute left-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-secondary bg-primary text-darkTheme transition-colors hover:bg-buttonHover disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {"<"}
        </button>

        <div
          ref={carouselRef}
          role="region"
          aria-label="Carrusel de servicios"
          tabIndex={0}
          onScroll={updateScrollState}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="overflow-x-auto scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div data-carousel-track className="flex w-max gap-6 py-2">
            {services.map((service) => (
              <div
                key={service.name}
                data-carousel-card
                className="w-[min(60vw,320px)] shrink-0 snap-start sm:w-[min(42vw,320px)] lg:w-[320px]"
              >
                <div className="border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-2xl px-8 py-4 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-700/70 hover:-translate-y-1 hover:shadow-md duration-500">
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-xl bg-primary">
                    {service.icon}
                  </div>
                  <h3 className="text-lg my-4 font-semibold text-zinc-800 dark:text-zinc-50">
                    {service.name}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-5 dark:text-zinc-300">
                    {service.description}
                  </p>                              
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollCarousel(1)}
          disabled={!canScrollRight}
          aria-label="Ver más servicios"
          className="absolute right-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-secondary bg-primary text-darkTheme transition-colors hover:bg-buttonHover disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {">"}
        </button>
      </div>
    </div>
  );
}