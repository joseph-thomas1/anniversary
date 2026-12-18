import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Expand } from "lucide-react";
import { memoryHasCategory, SPECIAL_CATEGORIES } from "../data/memories";
import { storyConfig } from "../data/storyConfig";
import { MemoryImage } from "./MemoryImage";

const TILTS = [-1.4, 1.2, -0.8, 1.4, -1.1, 0.9, -1.3, 1.2];

function useColumnCount() {
  const [cols, setCols] = useState(() => {
    if (typeof window === "undefined") return 3;
    return window.innerWidth >= 1024 ? 3 : 2;
  });

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      setCols(mqLg.matches ? 3 : 2);
    };

    mqLg.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
    };
  }, []);

  return cols;
}

export function GallerySection({ memories, onOpenLightbox }) {
  const [filter, setFilter] = useState("all");
  const columnCount = useColumnCount();

  const filteredMemories = useMemo(() => {
    if (filter === "all") return memories;
    return memories.filter((m) => memoryHasCategory(m, filter));
  }, [memories, filter]);

  // Static column buckets eliminate CSS `columns-*` layout rebalancing lag
  const columns = useMemo(() => {
    const buckets = Array.from({ length: columnCount }, () => []);
    filteredMemories.forEach((memory, idx) => {
      buckets[idx % columnCount].push({ memory, idx });
    });
    return buckets;
  }, [filteredMemories, columnCount]);

  if (!storyConfig.gallerySection.enabled) return null;

  const availableCategories = SPECIAL_CATEGORIES.filter(
    (c) => c.enabled && memories.some((m) => memoryHasCategory(m, c.id))
  );

  return (
    <section
      id="gallery"
      className="relative z-20 mx-auto max-w-6xl overflow-x-clip px-3 py-20 sm:px-8 sm:py-24"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.38 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-[#5F803E] uppercase">
          {storyConfig.gallerySection.eyebrow}
        </p>
        <h2 className="font-serif text-4xl font-normal text-[#670626] sm:text-5xl">
          {storyConfig.gallerySection.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#670626]/78 sm:text-base">
          {storyConfig.gallerySection.subtitle}
        </p>
      </motion.div>

      {/* Filter Pills */}
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
            filter === "all"
              ? "bg-[#670626] text-[#FCFDF9] shadow-md"
              : "border border-[#BAD797] bg-[#FCFDF9] text-[#670626] hover:bg-[#BAD797]/35"
          }`}
        >
          All ({memories.length})
        </button>
        {availableCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilter(cat.id)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
              filter === cat.id
                ? "bg-[#670626] text-[#FCFDF9] shadow-md"
                : "border border-[#BAD797] bg-[#FCFDF9] text-[#670626] hover:bg-[#BAD797]/35"
            }`}
          >
            {cat.shortLabel}
          </button>
        ))}
      </div>

      {/* Zero-Reflow Balanced Masonry Columns (2 cols on mobile/tablet, 3 on desktop) */}
      <div className="grid grid-cols-2 items-start gap-3 px-0.5 py-2 sm:gap-6 sm:px-1 lg:grid-cols-3">
        {columns.map((bucket, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-4 sm:gap-6">
            {bucket.map(({ memory, idx }) => {
              const tilt = TILTS[idx % TILTS.length];
              const aspectClass =
                memory.aspect === "landscape"
                  ? "aspect-[4/3]"
                  : memory.aspect === "square"
                    ? "aspect-square"
                    : memory.aspect === "tall"
                      ? "aspect-[3/4] sm:aspect-[3/5]"
                      : "aspect-[4/5]";

              return (
                <div
                  key={memory.id}
                  style={{ transform: `rotate(${tilt}deg)` }}
                  onClick={() => onOpenLightbox(memory)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenLightbox(memory);
                    }
                  }}
                  aria-label={`Open ${memory.title} in full screen`}
                  className="group relative cursor-pointer rounded-sm border border-[#BAD797]/85 bg-[#FCFDF9] p-2 pb-3 shadow-[0_12px_28px_-12px_rgba(103,6,38,0.18)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0! hover:shadow-[0_22px_46px_-12px_rgba(103,6,38,0.26)] sm:p-3.5 sm:pb-6 sm:shadow-[0_14px_34px_-14px_rgba(103,6,38,0.18)]"
                >
                  {/* Matcha Washi Tape Accent */}
                  <div
                    className="pointer-events-none absolute -top-1.5 left-1/2 h-3.5 w-10 -translate-x-1/2 rotate-1 rounded-[2px] bg-[#BAD797]/85 shadow-xs sm:-top-2.5 sm:h-5 sm:w-16"
                    aria-hidden="true"
                  />

                  <div
                    className={`relative overflow-hidden rounded-[2px] ${aspectClass}`}
                  >
                    <MemoryImage
                      src={memory.image}
                      alt={memory.title}
                      objectPosition={memory.objectPosition || "50% 30%"}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-350 group-hover:scale-[1.04]"
                    />

                    {/* Soft Hover Zoom Indicator */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#450319]/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCFDF9]/95 text-[#670626] shadow-lg sm:h-11 sm:w-11">
                        <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 px-0.5 text-center sm:mt-4 sm:px-1">
                    <h3 className="line-clamp-2 font-hand text-[17px] leading-tight text-[#670626] sm:text-2xl">
                      {memory.title}
                    </h3>
                    <p className="mt-1 inline-flex items-center justify-center gap-1 text-[9px] font-semibold tracking-wider text-[#5F803E] uppercase sm:gap-1.5 sm:text-[11px]">
                      <Calendar className="hidden h-3 w-3 shrink-0 text-[#670626] sm:inline" />
                      <span className="truncate">{memory.date}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
