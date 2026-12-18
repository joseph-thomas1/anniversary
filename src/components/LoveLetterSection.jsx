import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, MailOpen, RotateCcw } from "lucide-react";
import { storyConfig } from "../data/storyConfig";

export function LoveLetterSection() {
  const { loveLetter, coverPhoto, monogram, startDateDisplay } = storyConfig;
  // "sealed" -> "opening" -> "opened"
  const [stage, setStage] = useState("sealed");
  const [typedChars, setTypedChars] = useState(0);
  const [skipTyping, setSkipTyping] = useState(false);

  const fullBlocks = useMemo(() => {
    return [
      loveLetter.salutation,
      ...loveLetter.paragraphs,
      loveLetter.signOff,
      loveLetter.signature,
    ];
  }, [loveLetter]);

  const combinedText = useMemo(() => fullBlocks.join(""), [fullBlocks]);
  const totalChars = combinedText.length;

  useEffect(() => {
    if (stage !== "opening") return;
    const timer = setTimeout(() => {
      setStage("opened");
    }, 640);
    return () => clearTimeout(timer);
  }, [stage]);

  // Smooth natural typewriter cadence
  useEffect(() => {
    if (stage !== "opened" || skipTyping) return;
    if (typedChars >= totalChars) return;

    const lastChar = combinedText[typedChars - 1] || "";
    const delay =
      lastChar === "." || lastChar === "!" || lastChar === "?"
        ? 90
        : lastChar === "," || lastChar === "—"
          ? 42
          : 15;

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
  const firstParagraphText = displayedBlocks[1] || "";
  const hasFirstPara = firstParagraphText.length > 0;
  const dropCap = hasFirstPara ? firstParagraphText.charAt(0) : "";
  const restOfFirstPara = hasFirstPara ? firstParagraphText.slice(1) : "";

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
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.42 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 text-[11px] font-semibold tracking-[0.3em] text-[#5F803E] uppercase">
          {loveLetter.eyebrow}
        </p>
        <h2 className="font-serif text-4xl font-normal text-[#670626] sm:text-5xl">
          {loveLetter.heading}
        </h2>
        <div className="mx-auto mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#BAD797]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#670626]" />
          <span className="h-px w-12 bg-[#BAD797]" />
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {stage !== "opened" ? (
          /* Sealed / Opening Heirloom Linen Envelope */
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            exit={{
              opacity: 0,
              y: -16,
              scale: 0.98,
              transition: { duration: 0.28 },
            }}
            className="mx-auto max-w-xl"
            style={{ perspective: "1200px" }}
          >
            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage === "opening"}
              aria-label={loveLetter.envelopePrompt}
              className="group relative block w-full cursor-pointer overflow-visible rounded-sm border border-[#BAD797] bg-gradient-to-br from-[#FCFDF9] via-[#F2F7EB] to-[#E2EDD4] p-7 text-left shadow-[0_26px_60px_-20px_rgba(103,6,38,0.25)] transition-transform duration-300 hover:-translate-y-1 sm:p-11"
            >
              {/* Subtle inner frame */}
              <span
                className="pointer-events-none absolute inset-2.5 border border-[#670626]/12"
                aria-hidden="true"
              />

              {/* Inner letter peeking upward on open */}
              <motion.div
                initial={false}
                animate={
                  stage === "opening"
                    ? { y: -44, opacity: 1 }
                    : { y: 8, opacity: 0 }
                }
                transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-7 top-4 z-10 border border-[#BAD797] bg-[#FCFDF9] px-6 py-5 text-center shadow-md"
                aria-hidden="true"
              >
                <p className="font-letter text-sm font-medium tracking-wide text-[#670626]">
                  {loveLetter.salutation}
                </p>
              </motion.div>

              {/* Animated 3D Top Flap */}
              <motion.div
                initial={false}
                animate={
                  stage === "opening"
                    ? { rotateX: 165, opacity: 0.55 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[52%] overflow-hidden"
                aria-hidden="true"
              >
                <svg
                  className="h-full w-full"
                  viewBox="0 0 400 130"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0 L200 124 L400 0 Z"
                    fill="#EBF3DF"
                    stroke="#670626"
                    strokeOpacity="0.18"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>

              {/* Diagonal fold creases */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                viewBox="0 0 400 260"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 260 L155 128 M400 260 L245 128"
                  fill="none"
                  stroke="#670626"
                  strokeWidth="1"
                />
              </svg>

              {/* Top Row: Return label + Postage Stamp */}
              <div className="relative z-30 mb-8 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-semibold tracking-[0.26em] text-[#5F803E] uppercase">
                    Personal Dispatch · Vol. I
                  </p>
                  <p className="mt-1 font-letter text-xs text-[#670626]/75">
                    From Joseph
                  </p>
                </div>

                {/* Perforated Vintage Matcha Stamp */}
                <div className="relative flex flex-col items-center">
                  <div className="flex h-16 w-14 flex-col items-center justify-center border border-dashed border-[#670626]/40 bg-[#FCFDF9] p-1 text-center shadow-xs">
                    <div className="flex h-full w-full flex-col items-center justify-center border border-[#BAD797] bg-[#EAF3DF]/70">
                      <Heart className="h-3.5 w-3.5 fill-[#670626] text-[#670626]" />
                      <span className="mt-1 font-serif text-[9px] font-semibold tracking-wider text-[#670626]">
                        DEC 19
                      </span>
                      <span className="text-[7px] tracking-[0.14em] text-[#5F803E]">
                        2025
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Wax Seal embossed with Monogram */}
              <div className="relative z-30 flex flex-col items-center text-center">
                <motion.div
                  animate={
                    stage === "opening"
                      ? { scale: 0.72, opacity: 0, rotate: -14 }
                      : { scale: 1, opacity: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#BAD797]/70 bg-gradient-to-br from-[#8A1E41] via-[#670626] to-[#3B0215] shadow-[0_12px_28px_-6px_rgba(69,3,25,0.55)] ring-4 ring-[#670626]/12 transition-transform duration-300 group-hover:scale-106 group-hover:rotate-3"
                >
                  <span className="font-serif text-base font-semibold tracking-[0.12em] text-[#BAD797]">
                    {monogram}
                  </span>
                </motion.div>

                <p className="text-[10px] font-medium tracking-[0.28em] text-[#5F803E] uppercase">
                  Addressed To
                </p>
                <p className="mt-1 font-serif text-3xl font-medium tracking-wide text-[#670626] sm:text-4xl">
                  {storyConfig.coupleNames}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 border-b border-[#670626]/30 pb-1 text-[11px] font-semibold tracking-[0.2em] text-[#670626] uppercase transition-colors group-hover:border-[#670626]">
                  <MailOpen className="h-3.5 w-3.5 text-[#5F803E]" />
                  <span>
                    {stage === "opening"
                      ? "Breaking the seal..."
                      : loveLetter.envelopePrompt}
                  </span>
                </div>
              </div>
            </button>
          </motion.div>
        ) : (
          /* Opened Heirloom Editorial Stationery Letter */
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="letter-paper relative mx-auto max-w-2xl rounded-sm border border-[#BAD797] p-6 shadow-[0_28px_68px_-22px_rgba(103,6,38,0.24)] sm:p-12"
          >
            {/* Inner Double-Rule Stationery Frame */}
            <div
              className="pointer-events-none absolute inset-3 border border-[#670626]/12 sm:inset-4"
              aria-hidden="true"
            />
            {/* Delicate Corner Ornaments */}
            <span
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#670626]/55 sm:top-4 sm:left-4"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#670626]/55 sm:top-4 sm:right-4"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#670626]/55 sm:bottom-4 sm:left-4"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[#670626]/55 sm:right-4 sm:bottom-4"
              aria-hidden="true"
            />

            {/* Letterhead Bar */}
            <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#670626]/14 pb-5">
              <div>
                <p className="font-serif text-sm font-semibold tracking-[0.22em] text-[#670626] uppercase">
                  {monogram}
                </p>
                <p className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-[#5F803E] uppercase">
                  {startDateDisplay ? `Since ${startDateDisplay}` : "First Anniversary"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!isTypingFinished ? (
                  <button
                    type="button"
                    onClick={() => setSkipTyping(true)}
                    className="cursor-pointer border border-[#670626]/30 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#670626] uppercase transition-colors hover:bg-[#BAD797]/40"
                  >
                    Read All
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleReplayTyping}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#670626]/28 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#670626] uppercase transition-colors hover:bg-[#BAD797]/35"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Replay
                    </button>
                    <button
                      type="button"
                      onClick={handleReSeal}
                      className="cursor-pointer border border-[#BAD797] bg-[#BAD797]/40 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#450319] uppercase transition-colors hover:bg-[#BAD797]/70"
                    >
                      Seal
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Letter Body — Crisp Non-Cursive Editorial Lora */}
            <div className="relative z-10 font-letter text-[15.5px] leading-[1.92] text-[#450319] sm:text-[17px]">
              {/* Salutation */}
              <p className="mb-6 font-serif text-2xl font-medium tracking-wide text-[#670626] sm:text-[26px]">
                {displayedBlocks[0]}
              </p>

              {/* Paragraphs with illuminated drop cap on Paragraph 1 */}
              <div className="space-y-5 border-l border-[#BAD797]/80 pl-5 sm:pl-6">
                {hasFirstPara && (
                  <p>
                    <span className="float-left mr-2.5 mt-1 font-serif text-5xl leading-[0.82] font-semibold text-[#670626]">
                      {dropCap}
                    </span>
                    {restOfFirstPara}
                  </p>
                )}

                {loveLetter.paragraphs.slice(1).map((_, idx) => {
                  const text = displayedBlocks[idx + 2];
                  if (!text) return null;
                  return <p key={idx}>{text}</p>;
                })}
              </div>

              {/* Typing cursor before signature block appears */}
              {!isTypingFinished &&
                !displayedBlocks[displayedBlocks.length - 2] &&
                !displayedBlocks[displayedBlocks.length - 1] && (
                  <span className="mt-4 inline-block h-5 w-[1.5px] animate-pulse bg-[#670626]" />
                )}

              {/* Closing Signature + Tucked Keepsake Mini-Photo */}
              {(displayedBlocks[displayedBlocks.length - 2] ||
                displayedBlocks[displayedBlocks.length - 1]) && (
                <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#670626]/12 pt-7 sm:flex-row sm:items-end">
                  {/* Tucked mini polaroid keepsake */}
                  {coverPhoto && isTypingFinished && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, rotate: -4 }}
                      animate={{ opacity: 1, y: 0, rotate: -3 }}
                      transition={{ duration: 0.45 }}
                      className="flex items-center gap-3"
                    >
                      <div className="h-16 w-14 overflow-hidden border border-[#BAD797] bg-white p-1 pb-2.5 shadow-md">
                        <img
                          src={coverPhoto}
                          alt={storyConfig.coupleNames}
                          className="h-full w-full object-cover object-[50%_26%]"
                        />
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold tracking-[0.22em] text-[#5F803E] uppercase">
                          P.S.
                        </p>
                        <p className="mt-0.5 max-w-[170px] font-letter text-xs italic text-[#670626]/85">
                          Every ordinary day with you feels like home.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Signature block */}
                  <div className="ml-auto text-right">
                    <p className="font-letter text-sm italic text-[#5F803E]">
                      {displayedBlocks[displayedBlocks.length - 2]}
                    </p>
                    <p className="mt-1.5 font-serif text-2xl font-semibold tracking-wide text-[#670626] sm:text-3xl">
                      {displayedBlocks[displayedBlocks.length - 1]}
                      {!isTypingFinished && (
                        <span className="ml-1 inline-block h-5 w-[1.5px] animate-pulse bg-[#670626] align-middle" />
                      )}
                    </p>
                    <div className="mt-3 flex items-center justify-end gap-2">
                      <span className="h-px w-8 bg-[#BAD797]" />
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#670626] text-[8px] font-semibold tracking-widest text-[#BAD797]">
                        {monogram.replace(/\s*&\s*/, "")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
