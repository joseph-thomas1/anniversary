import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, RotateCw, Volume2, VolumeX } from "lucide-react";
import { storyConfig } from "../data/storyConfig";

const KEEPSAKE_DECK = [
  {
    id: "cover",
    src: "/images/cover-photo.jpg",
    label: "Joseph & Ganga",
    note: "Every chapter begins with us.",
    objectPosition: "50% 26%",
  },
  {
    id: "first-date",
    src: "/images/01-cafe-warm-lights.jpg",
    label: "Our First Photo & Date",
    note: "Warm lights & effortless smiles.",
    objectPosition: "50% 25%",
  },
  {
    id: "favourite",
    src: "/images/11-ganga-by-the-river.jpg",
    label: "My Favourite of You",
    note: "The smile I never get tired of.",
    objectPosition: "50% 24%",
  },
  {
    id: "beach",
    src: "/images/12-beach-golden-hour.jpg",
    label: "Golden Hour by the Sea",
    note: "And a lifetime still ahead of us.",
    objectPosition: "50% 42%",
  },
];

export function OpeningScreen({
  onEnter,
  isMuted,
  isPlaying,
  onToggleMute,
  onTogglePlay,
}) {
  const { opening, coverPhoto, monogram, startDateDisplay } = storyConfig;
  const [deckIndex, setDeckIndex] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const cardRef = useRef(null);

  const floatingPetals = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        left: `${(i * 14.3 + 6) % 92}%`,
        delay: `-${(i * 2.1) % 10}s`,
        duration: `${13 + (i % 3) * 3}s`,
        size: 8 + (i % 3) * 3,
        sway: `${i % 2 === 0 ? 26 : -26}px`,
      })),
    []
  );

  const activeCard = KEEPSAKE_DECK[deckIndex];
  const nextCard = KEEPSAKE_DECK[(deckIndex + 1) % KEEPSAKE_DECK.length];
  const thirdCard = KEEPSAKE_DECK[(deckIndex + 2) % KEEPSAKE_DECK.length];

  // Lightweight direct-DOM 3D tilt (zero React state re-renders on mousemove)
  const handleCardPointerMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg) translateZ(0)`;
  }, []);

  const handleCardPointerLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)";
  }, []);

  const handleNextCard = () => {
    setDeckIndex((prev) => (prev + 1) % KEEPSAKE_DECK.length);
  };

  const handleBeginClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onEnter();
    }, 360);
  };

  const handleSoundButton = () => {
    if (!isPlaying && !isMuted && onTogglePlay) {
      onTogglePlay();
    } else {
      onToggleMute();
    }
  };

  return (
    <motion.section
      key="opening-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.35, ease: "easeOut" },
      }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#340213] via-[#670626] to-[#450319] px-5 py-6 text-[#FCFDF9] sm:px-10 sm:py-8"
    >
      {/* Subtle atmospheric cover backdrop */}
      {coverPhoto && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={coverPhoto}
            alt=""
            decoding="async"
            fetchPriority="high"
            className="h-full w-full scale-[1.03] object-cover object-[50%_28%] opacity-[0.16] saturate-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#340213]/95 via-[#670626]/82 to-[#340213]/92" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(186,215,151,0.12)_0%,transparent_60%)]" />
        </div>
      )}

      <div
        className="film-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Sparse delicate drifting botanical petals (GPU CSS) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden contain-layout contain-paint"
        aria-hidden="true"
      >
        {floatingPetals.map((petal) => (
          <div
            key={petal.id}
            style={{
              left: petal.left,
              width: petal.size * 1.25,
              height: petal.size * 0.72,
              "--petal-duration": petal.duration,
              "--petal-delay": petal.delay,
              "--petal-sway": petal.sway,
            }}
            className="animate-petal-fall absolute top-0 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#BAD797]/45 to-[#FCFDF9]/20"
          />
        ))}
      </div>

      {/* Editorial Top Masthead */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#BAD797]/20 pb-4"
      >
        <div className="flex items-center gap-3 text-[11px] tracking-[0.26em] text-[#BAD797] uppercase">
          <span className="font-serif text-sm font-semibold tracking-[0.18em] text-[#FCFDF9]">
            {monogram}
          </span>
          <span className="hidden h-px w-8 bg-[#BAD797]/45 sm:inline-block" />
          <span className="hidden text-[#DCEAC9]/85 sm:inline">
            Vol. I · Since {startDateDisplay}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSoundButton}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#BAD797]/35 bg-[#3D0316]/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#FCFDF9] uppercase transition-colors hover:border-[#BAD797] hover:bg-[#670626]"
          aria-label={
            isMuted
              ? "Unmute background music"
              : isPlaying
                ? "Mute background music"
                : "Preview romantic music"
          }
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#BAD797]" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#BAD797]" />
              <span>{isPlaying ? "Playing" : "Sound Ready"}</span>
            </>
          )}
        </button>
      </motion.header>

      {/* Main Editorial Two-Column Keepsake Composition */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 py-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Dedication & Open Action */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-5 flex items-center gap-3"
          >
            <Heart className="h-3.5 w-3.5 fill-[#BAD797] text-[#BAD797]" />
            <span className="text-[11px] font-medium tracking-[0.32em] text-[#BAD797] uppercase">
              {opening.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl leading-[1.18] font-normal tracking-tight text-[#FCFDF9] sm:text-5xl xl:text-[62px]"
          >
            {opening.quoteLine1}
            <br />
            <span className="italic text-[#BAD797]">{opening.quoteLine2}</span>
          </motion.h1>

          {/* Hairline ornament */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="my-6 flex items-center gap-3 origin-center lg:origin-left"
          >
            <span className="h-px w-16 bg-[#BAD797]/65" />
            <span className="text-[10px] tracking-[0.26em] text-[#DCEAC9]/80 uppercase">
              For Ganga
            </span>
            <span className="h-px w-10 bg-[#BAD797]/35" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="font-hand text-2xl text-[#BAD797] sm:text-3xl"
          >
            {opening.subtitle}
          </motion.p>

          {/* CTA + Interactive Hint */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
          >
            <button
              type="button"
              onClick={handleBeginClick}
              disabled={isOpening}
              className="group relative inline-flex cursor-pointer items-center gap-3.5 rounded-full border border-[#BAD797] bg-[#BAD797] px-8 py-4 text-xs font-semibold tracking-[0.22em] text-[#450319] uppercase shadow-[0_16px_38px_-10px_rgba(186,215,151,0.45)] transition-all duration-250 hover:bg-[#FCFDF9] hover:text-[#670626] active:scale-[0.98]"
            >
              <span>{opening.buttonText}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={handleNextCard}
              className="inline-flex cursor-pointer items-center gap-2 border-b border-[#BAD797]/45 pb-1 text-xs font-medium tracking-[0.16em] text-[#DCEAC9] uppercase transition-colors hover:border-[#BAD797] hover:text-[#BAD797]"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Flip Keepsake</span>
            </button>
          </motion.div>
        </div>

        {/* Right: Interactive Tactile Photo Keepsake Stack */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-[330px] flex-col items-center sm:max-w-[360px] lg:col-span-5"
        >
          <div
            className="relative w-full cursor-pointer select-none"
            onMouseMove={handleCardPointerMove}
            onMouseLeave={handleCardPointerLeave}
            onClick={handleNextCard}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleNextCard();
              }
            }}
            aria-label={`Viewing keepsake: ${activeCard.label}. Click to flip to next photo.`}
          >
            {/* Back Card #3 (layered depth) */}
            <div
              className="pointer-events-none absolute inset-0 translate-x-3.5 translate-y-3 rotate-[5deg] rounded-sm border border-[#BAD797]/40 bg-[#F4F8EE]/85 p-3 pb-12 opacity-60 shadow-xl"
              aria-hidden="true"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#DCEAC9]">
                <img
                  src={thirdCard.src}
                  alt=""
                  className="h-full w-full object-cover opacity-50"
                />
              </div>
            </div>

            {/* Back Card #2 */}
            <div
              className="pointer-events-none absolute inset-0 -translate-x-2.5 translate-y-2 -rotate-[4deg] rounded-sm border border-[#BAD797]/65 bg-[#FCFDF9]/95 p-3 pb-12 opacity-85 shadow-xl"
              aria-hidden="true"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#DCEAC9]">
                <img
                  src={nextCard.src}
                  alt=""
                  className="h-full w-full object-cover opacity-70"
                />
              </div>
            </div>

            {/* Front Interactive Card */}
            <div
              ref={cardRef}
              style={{
                transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative z-10 rounded-sm border-2 border-[#BAD797] bg-[#FCFDF9] p-3 pb-5 shadow-[0_28px_60px_-16px_rgba(20,0,7,0.75)] will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#EAF3DF]">
                    <img
                      src={activeCard.src}
                      alt={activeCard.label}
                      decoding="async"
                      fetchPriority="high"
                      style={{ objectPosition: activeCard.objectPosition }}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#340213]/30 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-3.5 flex items-end justify-between px-1 text-left">
                    <div>
                      <p className="font-hand text-2xl leading-none text-[#670626]">
                        {activeCard.label}
                      </p>
                      <p className="mt-1.5 text-[11px] font-medium text-[#5F803E]">
                        {activeCard.note}
                      </p>
                    </div>
                    <span className="font-serif text-xs tracking-[0.2em] text-[#670626]/65">
                      0{deckIndex + 1}/0{KEEPSAKE_DECK.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Deck Dots */}
          <div className="mt-5 flex items-center gap-2">
            {KEEPSAKE_DECK.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setDeckIndex(idx)}
                aria-label={`Show ${item.label}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                  idx === deckIndex
                    ? "w-7 bg-[#BAD797]"
                    : "w-2 bg-[#BAD797]/35 hover:bg-[#BAD797]/65"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Editorial Footer Signature */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.4 }}
        className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#BAD797]/20 pt-4 text-[10px] tracking-[0.24em] text-[#DCEAC9]/70 uppercase"
      >
        <span>A Digital Keepsake</span>
        <span>Tap Photo to Preview · Click Open to Begin</span>
      </motion.footer>

      {/* Velvet Curtain Transition Overlay when opening */}
      <AnimatePresence>
        {isOpening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.32 }}
            className="pointer-events-none fixed inset-0 z-50 bg-[#340213]"
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
