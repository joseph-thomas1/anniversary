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
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");

    const update = () => {
      if (mqLg.matches) setCols(3);
      else if (mqSm.matches) setCols(2);
      else setCols(1);
    };

    mqLg.addEventListener("change", update);
    mqSm.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqSm.removeEventListener("change", update);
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
      className="relative z-20 mx-auto max-w-6xl px-4 py-24 sm:px-8"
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

      {/* Zero-Reflow Balanced Masonry Columns */}
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {columns.map((bucket, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-6">
            {bucket.map(({ memory, idx }) => {
              const tilt = TILTS[idx % TILTS.length];
              const aspectClass =
                memory.aspect === "landscape"
                  ? "aspect-[4/3]"
                  : memory.aspect === "square"
                    ? "aspect-square"
                    : memory.aspect === "tall"
                      ? "aspect-[3/5]"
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
                  className="group relative cursor-pointer rounded-sm border border-[#BAD797]/85 bg-[#FCFDF9] p-3.5 pb-6 shadow-[0_14px_34px_-14px_rgba(103,6,38,0.18)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0! hover:shadow-[0_22px_46px_-12px_rgba(103,6,38,0.26)]"
                >
                  {/* Matcha Washi Tape Accent */}
                  <div
                    className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-1 rounded-[2px] bg-[#BAD797]/85 shadow-xs"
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
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCFDF9]/95 text-[#670626] shadow-lg">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 px-1 text-center">
                    <h3 className="font-hand text-2xl text-[#670626]">
                      {memory.title}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#5F803E] uppercase">
                      <Calendar className="h-3 w-3 text-[#670626]" />
                      {memory.date}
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
