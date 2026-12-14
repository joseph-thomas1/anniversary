import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import { getMemoryCategories, SPECIAL_CATEGORIES } from "../data/memories";
import { MemoryImage } from "./MemoryImage";

export function LightboxModal({ memories, activeIndex, onClose, onNavigate }) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && memories[activeIndex];
  const memory = isOpen ? memories[activeIndex] : null;
  const categories = memory
    ? getMemoryCategories(memory)
        .map((id) => SPECIAL_CATEGORIES.find((c) => c.id === id))
        .filter(Boolean)
    : [];
  const touchStartX = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "ArrowRight") onNavigate(1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || memories.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const deltaX = endX - touchStartX.current;
    if (Math.abs(deltaX) > 48) {
      onNavigate(deltaX > 0 ? -1 : 1);
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && memory && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E0210]/94 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={memory.title}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#BAD797]/45 bg-[#450319]/90 text-[#FCFDF9] transition-colors hover:bg-[#670626] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Desktop Previous */}
          {memories.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(-1);
              }}
              aria-label="Previous memory"
              className="absolute top-1/2 left-6 z-50 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#BAD797]/40 bg-[#450319]/85 text-[#FCFDF9] transition-transform hover:scale-105 hover:border-[#BAD797] sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Desktop Next */}
          {memories.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(1);
              }}
              aria-label="Next memory"
              className="absolute top-1/2 right-6 z-50 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#BAD797]/40 bg-[#450319]/85 text-[#FCFDF9] transition-transform hover:scale-105 hover:border-[#BAD797] sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Main Lightbox Card */}
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-dark relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12"
          >
            {/* Image Container */}
            <div className="relative flex max-h-[48vh] items-center justify-center bg-[#23010D] p-4 lg:col-span-7 lg:max-h-[85vh] lg:p-6">
              <MemoryImage
                src={memory.image}
                alt={memory.title}
                className="max-h-full w-full rounded-2xl"
                imgClassName="max-h-[44vh] lg:max-h-[75vh] object-contain"
              />
            </div>

            {/* Caption & Story */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 text-[#FCFDF9] sm:p-8 lg:col-span-5">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(categories.length > 0
                      ? categories
                      : [{ id: "memory", label: "Memory" }]
                    ).map((cat) => (
                      <span
                        key={cat.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#BAD797]/45 bg-[#BAD797]/15 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-[#BAD797] uppercase"
                      >
                        <Sparkles className="h-3 w-3" />
                        {cat.label}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-[#DCEAC9]/75">
                    {activeIndex + 1} / {memories.length}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-normal text-[#FCFDF9] sm:text-4xl">
                  {memory.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#BAD797]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {memory.date}
                  </span>
                  {memory.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {memory.location}
                    </span>
                  )}
                </div>

                <div className="my-5 h-px w-16 bg-gradient-to-r from-[#BAD797] to-transparent" />

                <p className="text-sm leading-relaxed text-[#FCFDF9]/90 sm:text-base">
                  {memory.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#BAD797]/20 pt-4">
                {memories.length > 1 && (
                  <div className="mb-3 flex items-center justify-between sm:hidden">
                    <button
                      type="button"
                      onClick={() => onNavigate(-1)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#BAD797]/40 bg-[#FCFDF9]/10 px-4 py-1.5 text-xs font-medium text-[#FCFDF9]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(1)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#BAD797]/40 bg-[#FCFDF9]/10 px-4 py-1.5 text-xs font-medium text-[#FCFDF9]"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-[#DCEAC9]/70">
                  <span className="hidden sm:inline">
                    Use ← / → keys to browse
                  </span>
                  <span className="sm:hidden">Swipe photo to browse</span>
                  <span className="font-hand text-base text-[#BAD797]">
                    Our Story ❤️
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
