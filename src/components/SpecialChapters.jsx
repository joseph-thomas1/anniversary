import { motion } from "framer-motion";
import {
  Camera,
  Compass,
  Film,
  Heart,
  Sparkles,
  Star,
  Sun,
  Wine,
} from "lucide-react";
import { memoryHasCategory, SPECIAL_CATEGORIES } from "../data/memories";
import { storyConfig } from "../data/storyConfig";

const CATEGORY_ICONS = {
  "first-meeting": Sparkles,
  "first-photo": Camera,
  "first-date": Wine,
  "favourite-moments": Film,
  adventures: Compass,
  "little-things": Sun,
  "favourite-picture": Heart,
  "most-special-day": Star,
};

export function SpecialChapters({
  memories,
  activeCategory,
  onSelectCategory,
}) {
  if (!storyConfig.chaptersSection.enabled) return null;

  const enabledCategories = SPECIAL_CATEGORIES.filter((cat) => cat.enabled);
  if (enabledCategories.length === 0) return null;

  return (
    <section
      id="chapters"
      className="relative z-20 mx-auto max-w-6xl px-4 pt-18 pb-12 sm:px-8"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-[#5F803E] uppercase">
          {storyConfig.chaptersSection.eyebrow}
        </p>
        <h2 className="font-serif text-4xl font-normal text-[#670626] sm:text-5xl">
          {storyConfig.chaptersSection.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#670626]/78 sm:text-base">
          {storyConfig.chaptersSection.subtitle}
        </p>
      </motion.div>

      {/* Filter Reset + Chapter Cards */}
      <div className="mb-6 flex justify-center">
        <button
          type="button"
          onClick={() => onSelectCategory("all")}
          className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
            activeCategory === "all"
              ? "bg-[#670626] text-[#FCFDF9] shadow-md"
              : "border border-[#BAD797] bg-[#FCFDF9] text-[#670626] hover:bg-[#BAD797]/35"
          }`}
        >
          All Memories ({memories.length})
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {enabledCategories.map((cat, idx) => {
          const Icon = CATEGORY_ICONS[cat.id] || Heart;
          const count = memories.filter((m) =>
            memoryHasCategory(m, cat.id)
          ).length;
          const isActive = activeCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(isActive ? "all" : cat.id)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
              whileHover={{ y: -3 }}
              className={`group relative flex cursor-pointer flex-col items-start rounded-2xl p-5 text-left transition-colors duration-200 ${
                isActive
                  ? "border border-[#BAD797] bg-gradient-to-br from-[#670626] to-[#450319] text-[#FCFDF9] shadow-xl"
                  : "glass-romantic hover:border-[#670626]/40"
              }`}
            >
              <div className="mb-3 flex w-full items-center justify-between">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-[#BAD797]/25 text-[#BAD797]"
                      : "bg-[#BAD797]/55 text-[#670626] group-hover:bg-[#670626] group-hover:text-[#BAD797]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
                    isActive ? "text-[#BAD797]" : "text-[#5F803E]"
                  }`}
                >
                  {count === 0
                    ? "Optional slot"
                    : `${count} ${count === 1 ? "memory" : "memories"}`}
                </span>
              </div>

              <h3
                className={`font-serif text-xl font-medium ${
                  isActive ? "text-[#FCFDF9]" : "text-[#670626]"
                }`}
              >
                {cat.label}
              </h3>
              <p
                className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                  isActive ? "text-[#DCEAC9]" : "text-[#670626]/72"
                }`}
              >
                {cat.subtitle}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
