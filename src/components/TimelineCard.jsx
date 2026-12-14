import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Expand, Heart, MapPin, Sparkles } from "lucide-react";
import { getMemoryCategories, SPECIAL_CATEGORIES } from "../data/memories";
import { MemoryImage } from "./MemoryImage";

gsap.registerPlugin(ScrollTrigger);

function getFrameClasses(treatment) {
  switch (treatment) {
    case "polaroid":
      return "bg-[#FCFDF9] p-3.5 pb-12 sm:p-4 sm:pb-14 rounded-sm shadow-[0_14px_34px_-14px_rgba(103,6,38,0.18)] border border-[#BAD797]/75 -rotate-1 hover:rotate-0 transition-transform duration-250";
    case "gold-frame":
      return "bg-gradient-to-br from-[#F4F8EE] via-[#FCFDF9] to-[#DCEAC9] p-3.5 rounded-2xl border-2 border-[#BAD797] shadow-[0_16px_38px_-16px_rgba(103,6,38,0.2)]";
    case "film":
      return "bg-[#670626] p-3.5 rounded-xl border border-[#BAD797]/55 shadow-[0_18px_40px_-16px_rgba(69,3,25,0.4)]";
    case "postage":
      return "bg-[#FCFDF9] p-3.5 rounded-md border-2 border-dashed border-[#670626]/40 shadow-[0_14px_34px_-15px_rgba(103,6,38,0.16)]";
    case "locket":
      return "bg-[#FCFDF9] p-3.5 rounded-[28px] border border-[#BAD797] shadow-[0_14px_36px_-15px_rgba(103,6,38,0.16)]";
    case "portrait":
      return "bg-gradient-to-b from-[#FCFDF9] to-[#EAF3DF] p-3 rounded-t-[110px] rounded-b-2xl border-2 border-[#BAD797] shadow-[0_18px_40px_-16px_rgba(103,6,38,0.2)]";
    case "starlight":
      return "bg-gradient-to-br from-[#450319] via-[#670626] to-[#3A0215] p-3.5 rounded-2xl border border-[#BAD797]/75 shadow-[0_20px_44px_-14px_rgba(69,3,25,0.42)]";
    case "editorial":
    default:
      return "bg-[#FCFDF9] p-2.5 rounded-2xl border border-[#BAD797] shadow-[0_16px_38px_-16px_rgba(103,6,38,0.16)]";
  }
}

/* Pure GPU transform + opacity entrance variants (zero clipPath / blur stalls) */
function getImageVariants(animation) {
  switch (animation) {
    case "polaroid":
      return {
        hidden: { opacity: 0, y: 18, rotate: -3, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
        },
      };
    case "zoom":
      return {
        hidden: { opacity: 0, scale: 1.05 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        },
      };
    case "tilt3d":
    case "clipReveal":
    case "blurFocus":
    case "glow":
      return {
        hidden: { opacity: 0, scale: 0.97, y: 14 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
        },
      };
    case "float":
    case "parallax":
    default:
      return {
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
        },
      };
  }
}

export function TimelineCard({ memory, index, onOpenLightbox }) {
  const isEven = index % 2 === 0;
  const parallaxTriggerRef = useRef(null);
  const parallaxInnerRef = useRef(null);
  const tiltRef = useRef(null);

  const categoryIds = getMemoryCategories(memory);
  const categoryList = categoryIds
    .map((id) => SPECIAL_CATEGORIES.find((c) => c.id === id))
    .filter(Boolean);
  const categoryMeta =
    SPECIAL_CATEGORIES.find((c) => c.id === memory.category) || categoryList[0];
  const treatment = categoryMeta?.treatment || "editorial";
  const animationType = memory.animation || "blurFocus";
  const isDarkFrame = treatment === "film" || treatment === "starlight";

  // GSAP ScrollTrigger GPU parallax depth
  useEffect(() => {
    if (
      animationType !== "parallax" ||
      !parallaxTriggerRef.current ||
      !parallaxInnerRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxInnerRef.current,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: parallaxTriggerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );
    }, parallaxTriggerRef);

    return () => ctx.revert();
  }, [animationType]);

  // Direct-DOM 3D tilt (zero React state re-renders on hover)
  const handleMouseMove = useCallback(
    (e) => {
      if (animationType !== "tilt3d" || !tiltRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      tiltRef.current.style.transform = `perspective(1000px) rotateY(${x.toFixed(2)}deg) rotateX(${y.toFixed(2)}deg) translateZ(0)`;
    },
    [animationType]
  );

  const resetTilt = useCallback(() => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transform =
      "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)";
  }, []);

  const aspectClass =
    memory.aspect === "landscape"
      ? "aspect-[4/3]"
      : memory.aspect === "square"
        ? "aspect-square"
        : memory.aspect === "tall"
          ? "mx-auto aspect-[3/5] max-h-[540px]"
          : "aspect-[4/5]";

  return (
    <article className="relative grid grid-cols-1 items-center gap-8 pl-10 md:grid-cols-2 md:gap-14 md:pl-0">
      {/* Timeline Center / Left Node */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25 }}
        className="absolute top-8 left-0 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#BAD797] bg-[#FCFDF9] shadow-[0_0_12px_rgba(186,215,151,0.7)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
      >
        <Heart className="h-3.5 w-3.5 fill-[#670626] text-[#670626]" />
      </motion.div>

      {/* Photo Column */}
      <div className={isEven ? "md:order-1 md:pr-6" : "md:order-2 md:pl-6"}>
        <motion.div
          variants={getImageVariants(animationType)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
        >
          <div
            ref={tiltRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={
              animationType === "tilt3d"
                ? { transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)" }
                : undefined
            }
            className={`group relative cursor-pointer ${
              animationType === "float" ? "animate-gentle-float" : ""
            }`}
            onClick={() => onOpenLightbox(memory)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenLightbox(memory);
              }
            }}
            aria-label={`Open ${memory.title} memory`}
          >
            {/* Zero-blur radial Matcha halo */}
            {(animationType === "glow" || treatment === "starlight") && (
              <div
                className="pointer-events-none absolute -inset-5 -z-10 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(186,215,151,0.48) 0%, rgba(103,6,38,0.1) 55%, transparent 74%)",
                }}
                aria-hidden="true"
              />
            )}

            <div className={`relative ${getFrameClasses(treatment)}`}>
              {treatment === "gold-frame" && (
                <>
                  <span
                    className="pointer-events-none absolute top-2 left-2 h-4 w-4 rounded-tl-md border-t-2 border-l-2 border-[#670626]"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute right-2 bottom-2 h-4 w-4 rounded-br-md border-r-2 border-b-2 border-[#670626]"
                    aria-hidden="true"
                  />
                </>
              )}

              {treatment === "postage" && (
                <div
                  className="pointer-events-none absolute -top-3 -right-3 z-20 flex h-12 w-12 rotate-12 flex-col items-center justify-center rounded-full border border-[#670626]/50 bg-[#BAD797] text-[8px] font-bold tracking-widest text-[#450319] uppercase shadow-sm"
                  aria-hidden="true"
                >
                  <span>Air</span>
                  <span className="text-[#670626]">♥</span>
                  <span>Mail</span>
                </div>
              )}

              {treatment === "film" && (
                <div
                  className="mb-2 flex justify-between px-2 opacity-65"
                  aria-hidden="true"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-3 rounded-[2px] bg-[#BAD797]"
                    />
                  ))}
                </div>
              )}

              <div
                ref={parallaxTriggerRef}
                className={`relative overflow-hidden ${
                  treatment === "portrait"
                    ? "rounded-t-[98px] rounded-b-xl"
                    : "rounded-xl"
                } ${aspectClass}`}
              >
                <div
                  ref={parallaxInnerRef}
                  className={`h-full w-full ${
                    animationType === "parallax"
                      ? "scale-[1.1] will-change-transform"
                      : ""
                  }`}
                >
                  <MemoryImage
                    src={memory.image}
                    alt={memory.title}
                    objectPosition={memory.objectPosition || "50% 30%"}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-350 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Hover View Overlay */}
                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#450319]/45 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCFDF9]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#670626] shadow-md">
                    <Expand className="h-3 w-3" />
                    View Memory
                  </span>
                </div>
              </div>

              {treatment === "polaroid" && (
                <div className="pt-3 text-center">
                  <p className="font-hand text-xl text-[#670626]">
                    {memory.title}
                  </p>
                </div>
              )}

              {treatment === "locket" && (
                <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#5F803E] uppercase">
                  <Heart className="h-2.5 w-2.5 fill-[#670626] text-[#670626]" />
                  <span>Everyday Magic</span>
                  <Heart className="h-2.5 w-2.5 fill-[#670626] text-[#670626]" />
                </div>
              )}

              {treatment === "film" && (
                <div
                  className="mt-2 flex justify-between px-2 opacity-65"
                  aria-hidden="true"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-3 rounded-[2px] bg-[#BAD797]"
                    />
                  ))}
                </div>
              )}

              {isDarkFrame && (
                <div className="mt-2.5 flex items-center justify-between px-1 text-[10px] tracking-[0.2em] text-[#BAD797] uppercase">
                  <span>{categoryMeta?.frameBadge}</span>
                  <span>
                    {treatment === "starlight" ? "Starlight" : "35mm Keepsake"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Story Text Column */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 14 : -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className={`${
          isEven
            ? "md:order-2 md:pl-6 md:text-left"
            : "md:order-1 md:pr-6 md:text-right"
        }`}
      >
        <div
          className={`glass-romantic rounded-3xl p-6 sm:p-8 ${
            isEven ? "" : "md:ml-auto"
          }`}
        >
          {/* Chapter Pills */}
          <div
            className={`mb-3 flex flex-wrap items-center gap-2 ${
              isEven ? "justify-start" : "md:justify-end"
            }`}
          >
            {(categoryList.length > 0
              ? categoryList
              : [{ id: "memory", label: "Memory" }]
            ).map((cat) => (
              <span
                key={cat.id}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#BAD797]/55 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#450319] uppercase"
              >
                <Sparkles className="h-3 w-3 text-[#670626]" />
                {cat.label}
              </span>
            ))}
          </div>

          {/* Date & Location */}
          <div
            className={`mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5F803E] ${
              isEven ? "justify-start" : "md:justify-end"
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Calendar className="h-3.5 w-3.5 text-[#670626]" />
              {memory.date}
            </span>
            {memory.location && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="h-3.5 w-3.5 text-[#670626]" />
                {memory.location}
              </span>
            )}
          </div>

          <h3 className="font-serif text-3xl font-medium text-[#670626] sm:text-4xl">
            {memory.title}
          </h3>

          <div
            className={`my-4 h-px w-16 bg-gradient-to-r from-[#670626] via-[#BAD797] to-transparent ${
              isEven ? "" : "md:ml-auto md:bg-gradient-to-l"
            }`}
          />

          <p className="text-sm leading-relaxed text-[#670626]/82 sm:text-base">
            {memory.description}
          </p>
        </div>
      </motion.div>
    </article>
  );
}
