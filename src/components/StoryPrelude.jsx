import { motion } from "framer-motion";
import { ChevronDown, Heart, Sparkles } from "lucide-react";
import { storyConfig } from "../data/storyConfig";

export function StoryPrelude() {
  const { coverPhoto, coupleNames, opening } = storyConfig;

  const handleScrollDown = (e) => {
    e.preventDefault();
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative z-20 mx-auto flex min-h-[68vh] max-w-6xl flex-col items-center justify-center px-4 pt-28 pb-10 sm:px-8"
      aria-label="Our Story Introduction"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Framed Cover Photo */}
        {coverPhoto && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5"
          >
            {/* Zero-blur soft Matcha & Cherry radial aura */}
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[44px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(186,215,151,0.55) 0%, rgba(103,6,38,0.12) 55%, transparent 75%)",
              }}
              aria-hidden="true"
            />

            <div className="relative rounded-t-[150px] rounded-b-3xl border-2 border-[#BAD797] bg-[#FCFDF9] p-3.5 shadow-[0_26px_64px_-18px_rgba(103,6,38,0.24)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[136px] rounded-b-2xl bg-[#EAF3DF]">
                <img
                  src={coverPhoto}
                  alt={coupleNames}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_26%] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#450319]/25 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="pt-3.5 pb-1 text-center">
                <p className="font-hand text-2xl text-[#670626]">
                  {coupleNames} ❤️
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.22em] text-[#5F803E] uppercase">
                  365 Days of Us
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Editorial Title & Welcome Copy */}
        <div
          className={`flex flex-col items-center text-center ${
            coverPhoto
              ? "lg:col-span-7 lg:items-start lg:text-left"
              : "lg:col-span-12"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#BAD797] bg-[#FCFDF9] px-4 py-1.5 text-[11px] font-semibold tracking-[0.24em] text-[#670626] uppercase shadow-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#5F803E]" />
            <span>{opening.eyebrow}</span>
            <Sparkles className="h-3.5 w-3.5 text-[#5F803E]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-5xl font-normal tracking-tight text-[#670626] sm:text-7xl"
          >
            OUR STORY{" "}
            <Heart className="inline-block h-8 w-8 -translate-y-1 fill-[#670626] text-[#670626] sm:h-11 sm:w-11" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-hand text-3xl text-[#5F803E] sm:text-4xl"
          >
            A Journey Through Us
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="my-6 h-px w-28 bg-gradient-to-r from-[#670626] via-[#BAD797] to-transparent"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="max-w-xl text-sm leading-relaxed text-[#670626]/82 sm:text-base"
          >
            {opening.quoteLine1}{" "}
            <span className="font-serif italic text-[#450319]">
              {opening.quoteLine2}
            </span>{" "}
            Scroll slowly through the chapters, photographs, and quiet little
            moments that made our first year unforgettable.
          </motion.p>

          <motion.a
            href="#timeline"
            onClick={handleScrollDown}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#670626]/20 bg-[#BAD797]/75 px-5 py-2.5 text-[11px] font-semibold tracking-[0.22em] text-[#450319] uppercase shadow-xs transition-colors hover:bg-[#BAD797]"
          >
            <span>Begin Reading</span>
            <ChevronDown className="h-4 w-4 text-[#670626]" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
