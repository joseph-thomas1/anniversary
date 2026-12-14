import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { storyConfig } from "../data/storyConfig";
import { MemoryImage } from "./MemoryImage";

function computeDuration(startIso) {
  const parsed = new Date(startIso).getTime();
  const start = Number.isNaN(parsed) ? Date.now() : parsed;
  const now = Date.now();
  const diffMs = Math.max(0, now - start);

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export function FinaleSection({ memories, onReplay, onOpenLightbox }) {
  const { finale, startDate, startDateDisplay } = storyConfig;
  const [elapsed, setElapsed] = useState(() => computeDuration(startDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(computeDuration(startDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${(i * 9.5 + 5) % 92}%`,
        delay: `-${(i * 1.1) % 6}s`,
        duration: `${7 + (i % 4) * 1.5}s`,
        size: 14 + (i % 3) * 6,
      })),
    []
  );

  if (!finale.enabled) return null;

  const previewPhotos = memories.slice(0, 8);

  return (
    <section
      id="finale"
      className="relative z-20 mt-12 overflow-hidden bg-gradient-to-b from-[#450319] via-[#670626] to-[#330212] px-4 py-26 text-center text-[#FCFDF9] sm:px-8"
    >
      {/* Zero-blur radial Matcha & Cherry light leaks */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(186,215,151,0.18) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 bottom-10 h-[340px] w-[340px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(186,215,151,0.14) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="film-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Pure GPU Floating Glowing Hearts */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden contain-layout contain-paint"
        aria-hidden="true"
      >
        {floatingHearts.map((h) => (
          <div
            key={h.id}
            style={{
              left: h.left,
              "--heart-duration": h.duration,
              "--heart-delay": h.delay,
            }}
            className="animate-heart-rise absolute bottom-0"
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#BAD797]/40 text-[#BAD797]/75"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Animated Journey Collage Strip (GPU float) */}
        {previewPhotos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="mb-14 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            {previewPhotos.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onOpenLightbox?.(m)}
                aria-label={`View ${m.title}`}
                style={{
                  transform: `rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                  animationDelay: `${idx * 0.35}s`,
                }}
                className="animate-gentle-float h-24 w-20 cursor-pointer overflow-hidden rounded-sm border-2 border-[#BAD797] bg-[#FCFDF9] p-1 pb-3 shadow-2xl transition-transform duration-200 hover:scale-108 sm:h-32 sm:w-28"
              >
                <MemoryImage
                  src={m.image}
                  alt={m.title}
                  objectPosition={m.objectPosition || "50% 30%"}
                  className="h-full w-full"
                />
              </button>
            ))}
          </motion.div>
        )}

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.3em] text-[#BAD797] uppercase"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{finale.eyebrow}</span>
          <Sparkles className="h-3.5 w-3.5" />
        </motion.p>

        {/* Main Anniversary Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="font-serif text-4xl leading-tight font-normal text-[#FCFDF9] sm:text-6xl md:text-7xl"
        >
          {finale.headlineTop}
          <br />
          <span className="italic text-[#BAD797]">{finale.headlineBottom}</span>
        </motion.h2>

        {/* Live Relationship Duration Counter */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 max-w-2xl"
        >
          <p className="mb-1 text-[11px] font-medium tracking-[0.24em] text-[#BAD797] uppercase">
            {finale.counterLabel}
          </p>
          {startDateDisplay && (
            <p className="mb-4 font-hand text-xl text-[#DCEAC9]">
              Since {startDateDisplay}
            </p>
          )}
          <div className="glass-dark grid grid-cols-4 gap-2 rounded-3xl p-4 sm:gap-4 sm:p-6">
            {[
              { value: elapsed.days, label: "Days" },
              { value: String(elapsed.hours).padStart(2, "0"), label: "Hours" },
              {
                value: String(elapsed.minutes).padStart(2, "0"),
                label: "Minutes",
              },
              {
                value: String(elapsed.seconds).padStart(2, "0"),
                label: "Seconds",
              },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <span className="font-serif text-3xl font-semibold text-[#FCFDF9] tabular-nums sm:text-5xl">
                  {item.value}
                </span>
                <span className="mt-1 text-[10px] tracking-[0.2em] text-[#BAD797] uppercase sm:text-xs">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Final Heartfelt Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mt-10 max-w-xl font-serif text-lg leading-relaxed italic text-[#DCEAC9] sm:text-2xl"
        >
          "{finale.message}"
        </motion.p>

        {/* Replay Our Story Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#BAD797] bg-[#BAD797] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#450319] uppercase shadow-[0_14px_38px_-8px_rgba(186,215,151,0.45)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#DCEAC9]"
          >
            <RotateCcw className="h-4 w-4" />
            {finale.replayLabel}
          </button>
        </motion.div>

        <p className="mt-12 font-hand text-xl text-[#BAD797]">
          Made with love · {storyConfig.coupleNames}
        </p>
      </div>
    </section>
  );
}
