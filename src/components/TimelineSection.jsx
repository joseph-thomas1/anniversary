import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { storyConfig } from "../data/storyConfig";
import { TimelineCard } from "./TimelineCard";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection({ memories, onOpenLightbox }) {
  const lineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!lineRef.current || !containerRef.current || memories.length === 0) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          force3D: true,
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [memories.length]);

  return (
    <section
      id="timeline"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-[#5F803E] uppercase">
          {storyConfig.timelineIntro.eyebrow}
        </p>
        <h2 className="font-serif text-4xl font-normal text-[#670626] sm:text-5xl">
          {storyConfig.timelineIntro.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#670626]/78 sm:text-base">
          {storyConfig.timelineIntro.subtitle}
        </p>
      </motion.div>

      {/* Vertical Timeline Spine + Cards */}
      <div ref={containerRef} className="relative">
        <div
          className="absolute top-0 bottom-0 left-[15px] w-[2px] bg-[#BAD797]/60 md:left-1/2 md:-translate-x-1/2"
          aria-hidden="true"
        />
        <div
          ref={lineRef}
          className="absolute top-0 bottom-0 left-[15px] w-[2px] bg-gradient-to-b from-[#BAD797] via-[#8A1E41] to-[#670626] will-change-transform md:left-1/2 md:-translate-x-1/2"
          aria-hidden="true"
        />

        <div className="space-y-18 md:space-y-24">
          {memories.map((memory, index) => (
            <TimelineCard
              key={memory.id}
              memory={memory}
              index={index}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
