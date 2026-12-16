import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

export default function FeaturedCarousel({ projects }) {
  const featured = projects.filter((p) => p.destaque);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    const updateState = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setScrollSnaps(emblaApi.scrollSnapList());
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };

    updateState();
    emblaApi.on("select", updateState);
    emblaApi.on("reInit", updateState);

    return () => {
      emblaApi.off("select", updateState);
      emblaApi.off("reInit", updateState);
    };
  }, [emblaApi]);

  if (featured.length === 0) return null;

  return (
    <section className="flex flex-col gap-4 my-6">
      {/* Cabeçalho: título à esquerda + setinhas à direita */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star size={20} className="text-amber-400 fill-amber-400" />
          <h2 className="text-xl font-semibold">Em Destaque</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Projeto anterior"
            className="p-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Próximo projeto"
            className="p-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Slides inteiros (sem cortar pela metade) */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {featured.map((project) => (
            <div
              key={project.id}
              className="min-w-0 flex-[0_0_100%] md:flex-[0_0_calc(50%-0.5rem)]"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      {/* Bolinhas indicadoras embaixo */}
      <div className="flex justify-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => emblaApi?.scrollTo(index)}
            aria-label={`Ir para slide ${index + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              index === selectedIndex
                ? "w-6 bg-indigo-600 dark:bg-indigo-400"
                : "w-2 bg-gray-400/50 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
