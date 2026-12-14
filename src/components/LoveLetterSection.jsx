import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, MailOpen, RotateCcw, Sparkles } from "lucide-react";
import { storyConfig } from "../data/storyConfig";

export function LoveLetterSection() {
  const { loveLetter } = storyConfig;
  // "sealed" -> "opening" -> "opened"
  const [stage, setStage] = useState("sealed");
  const [typedChars, setTypedChars] = useState(0);
  const [skipTyping, setSkipTyping] = useState(false);

  const fullBlocks = useMemo(() => {
    return [
      loveLetter.salutation,
      ...loveLetter.paragraphs,
      `${loveLetter.signOff}\n${loveLetter.signature}`,
    ];
  }, [loveLetter]);

  const combinedText = useMemo(() => fullBlocks.join(""), [fullBlocks]);
  const totalChars = combinedText.length;

  useEffect(() => {
    if (stage !== "opening") return;
    const timer = setTimeout(() => {
      setStage("opened");
    }, 620);
    return () => clearTimeout(timer);
  }, [stage]);

  // Snappy natural typewriter progression
  useEffect(() => {
    if (stage !== "opened" || skipTyping) return;
    if (typedChars >= totalChars) return;

    const lastChar = combinedText[typedChars - 1] || "";
    const delay =
      lastChar === "." || lastChar === "!" || lastChar === "?"
        ? 95
        : lastChar === "," || lastChar === "—"
          ? 45
          : 16;

    const timer = setTimeout(() => {
      setTypedChars((prev) => Math.min(totalChars, prev + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [stage, skipTyping, typedChars, totalChars, combinedText]);

  if (!loveLetter.enabled) return null;

  const displayedBlocks = (() => {
    if (skipTyping) return fullBlocks;
    let remaining = typedChars;
    return fullBlocks.map((block) => {
      if (remaining <= 0) return "";
      const slice = block.slice(0, remaining);
      remaining -= block.length;
      return slice;
    });
  })();

  const isTypingFinished = skipTyping || typedChars >= totalChars;

  const handleOpenEnvelope = () => {
    if (stage !== "sealed") return;
    setTypedChars(0);
    setSkipTyping(false);
    setStage("opening");
  };

  const handleReplayTyping = () => {
    setSkipTyping(false);
    setTypedChars(0);
  };

  const handleReSeal = () => {
    setSkipTyping(false);
    setTypedChars(0);
    setStage("sealed");
  };

  return (
    <section
      id="letter"
      className="relative z-20 mx-auto max-w-4xl px-4 py-24 sm:px-8"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-[#5F803E] uppercase">
          {loveLetter.eyebrow}
        </p>
        <h2 className="font-serif text-4xl font-normal text-[#670626] sm:text-5xl">
          {loveLetter.heading}
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {stage !== "opened" ? (
          /* Sealed / Opening Envelope Stage */
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            exit={{
              opacity: 0,
              y: -18,
              scale: 0.97,
              transition: { duration: 0.3 },
            }}
            className="mx-auto max-w-xl"
            style={{ perspective: "1200px" }}
          >
            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage === "opening"}
              className="group relative block w-full cursor-pointer overflow-visible rounded-3xl border-2 border-[#BAD797] bg-gradient-to-br from-[#FCFDF9] via-[#F2F7EA] to-[#DCEAC9] p-10 text-center shadow-[0_24px_56px_-18px_rgba(103,6,38,0.22)] transition-transform duration-300 hover:-translate-y-1 sm:p-14"
            >
              {/* Inner letter peeking upward when opening */}
              <motion.div
                initial={false}
                animate={
                  stage === "opening"
                    ? { y: -42, opacity: 1, scale: 1 }
                    : { y: 8, opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-8 top-4 z-10 rounded-t-xl border border-[#BAD797] bg-[#FCFDF9] py-6 shadow-md"
                aria-hidden="true"
              >
                <p className="font-hand text-xl text-[#670626]">
                  {loveLetter.salutation}
                </p>
              </motion.div>

              {/* Animated 3D Top Flap */}
              <motion.div
                initial={false}
                animate={
                  stage === "opening"
                    ? { rotateX: 165, opacity: 0.65 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1/2 overflow-hidden rounded-t-3xl"
                aria-hidden="true"
              >
                <svg
                  className="h-full w-full"
                  viewBox="0 0 400 130"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0 L200 125 L400 0 Z"
                    fill="#EBF3DF"
                    stroke="#670626"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>

              {/* Envelope Bottom Fold Lines */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full rounded-3xl opacity-30"
                viewBox="0 0 400 260"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 260 L150 130 M400 260 L250 130"
                  fill="none"
                  stroke="#670626"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Cherry Wax Seal */}
              <motion.div
                animate={
                  stage === "opening"
                    ? { scale: 0.75, opacity: 0, rotate: -18 }
                    : { scale: 1, opacity: 1, rotate: 0 }
                }
                transition={{ duration: 0.28 }}
                className="relative z-30 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#8A1E41] via-[#670626] to-[#450319] text-[#FCFDF9] shadow-[0_10px_25px_rgba(103,6,38,0.4)] ring-4 ring-[#BAD797]/75 transition-transform duration-300 group-hover:scale-108 group-hover:rotate-6"
              >
                <Heart className="h-8 w-8 fill-[#BAD797] text-[#FCFDF9]" />
              </motion.div>

              <p className="relative z-30 font-hand text-3xl text-[#670626]">
                {storyConfig.coupleNames}
              </p>
              <p className="relative z-30 mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#5F803E] uppercase">
                <MailOpen className="h-3.5 w-3.5 text-[#670626]" />
                {stage === "opening"
                  ? "Unfolding your letter..."
                  : loveLetter.envelopePrompt}
              </p>
            </button>
          </motion.div>
        ) : (
          /* Opened Handwritten Letter Sheet */
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="letter-paper relative mx-auto max-w-2xl rounded-2xl border-2 border-[#BAD797] p-7 shadow-[0_26px_64px_-18px_rgba(103,6,38,0.2)] sm:p-12"
          >
            {/* Header Bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#BAD797]/65 pb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[#5F803E] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#670626]" />
                Handwritten Note
              </span>
              <div className="flex items-center gap-2">
                {!isTypingFinished ? (
                  <button
                    type="button"
                    onClick={() => setSkipTyping(true)}
                    className="cursor-pointer rounded-full border border-[#670626]/30 px-3 py-1 text-[11px] font-medium text-[#670626] transition-colors hover:bg-[#BAD797]/40"
                  >
                    Read Full Letter
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleReplayTyping}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#670626]/30 px-3 py-1 text-[11px] font-medium text-[#670626] transition-colors hover:bg-[#BAD797]/40"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Replay
                    </button>
                    <button
                      type="button"
                      onClick={handleReSeal}
                      className="cursor-pointer rounded-full border border-[#BAD797] bg-[#BAD797]/35 px-3 py-1 text-[11px] font-medium text-[#450319] transition-colors hover:bg-[#BAD797]/65"
                    >
                      Fold Envelope
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Letter Body */}
            <div className="space-y-5 font-hand text-2xl leading-[1.65] text-[#670626] sm:text-[26px]">
              <p className="text-[#450319]">{displayedBlocks[0]}</p>

              {loveLetter.paragraphs.map((_, idx) => {
                const text = displayedBlocks[idx + 1];
                if (!text) return null;
                return <p key={idx}>{text}</p>;
              })}

              {displayedBlocks[displayedBlocks.length - 1] && (
                <div className="pt-4 text-right whitespace-pre-line text-[#450319]">
                  {displayedBlocks[displayedBlocks.length - 1]}
                  {!isTypingFinished && (
                    <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-[#670626] align-middle" />
                  )}
                </div>
              )}

              {!isTypingFinished &&
                !displayedBlocks[displayedBlocks.length - 1] && (
                  <span className="inline-block h-6 w-0.5 animate-pulse bg-[#670626] align-middle" />
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
