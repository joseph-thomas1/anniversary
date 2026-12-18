import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { storyConfig } from "../data/storyConfig";

const NAV_LINKS = [
  {
    href: "#timeline",
    id: "timeline",
    numeral: "I",
    label: "Journey",
    fullLabel: "Our Journey",
    note: "Every memory in order",
  },
  {
    href: "#gallery",
    id: "gallery",
    numeral: "II",
    label: "Gallery",
    fullLabel: "Photo Gallery",
    note: "Polaroid keepsakes",
  },
  {
    href: "#letter",
    id: "letter",
    numeral: "III",
    label: "Letter",
    fullLabel: "Love Letter",
    note: "A handwritten note",
  },
  {
    href: "#finale",
    id: "finale",
    numeral: "IV",
    label: "One Year",
    fullLabel: "One Year Together",
    note: "Counter & surprise",
  },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerOffset = 72;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export function Navbar({ onReplay }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("timeline");
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef(null);
  const scrolledRef = useRef(false);
  const activeIdRef = useRef("timeline");

  const activeLink =
    NAV_LINKS.find((link) => link.id === activeId) || NAV_LINKS[0];

  // Zero-re-render rAF-throttled scroll progress + accurate active chapter tracking
  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      const nextScrolled = current > 36;

      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (progressBarRef.current) {
        const ratio = totalHeight > 0 ? Math.min(1, current / totalHeight) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      // Reliable scroll-position active section tracking (works across tall sections on mobile)
      const probe = current + Math.min(220, window.innerHeight * 0.32);
      let currentActive = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probe) {
          currentActive = link.id;
        }
      }
      if (currentActive !== activeIdRef.current) {
        activeIdRef.current = currentActive;
        setActiveId(currentActive);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock body scroll and listen for Escape while mobile Table of Contents drawer is open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  const handleDesktopNavClick = useCallback((e, id) => {
    e.preventDefault();
    activeIdRef.current = id;
    setActiveId(id);
    scrollToSection(id);
  }, []);

  const handleMobileNavClick = useCallback((e, id) => {
    e.preventDefault();
    activeIdRef.current = id;
    setActiveId(id);
    setMobileOpen(false);
    // Wait one tick so body scroll lock is released before smooth-scrolling on iOS/Android
    window.setTimeout(() => {
      document.body.style.overflow = "";
      scrollToSection(id);
    }, 60);
  }, []);

  const handleReplayClick = useCallback(() => {
    setMobileOpen(false);
    document.body.style.overflow = "";
    onReplay();
  }, [onReplay]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#670626]/12 bg-[#FCFDF9]/97 shadow-[0_8px_28px_-18px_rgba(103,6,38,0.28)]"
            : "border-b border-[#670626]/8 bg-[#F4F8EE]/75"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          {/* Left: Editorial Monogram Seal */}
          <button
            type="button"
            onClick={handleReplayClick}
            className="group flex cursor-pointer items-center gap-3 text-left"
            aria-label="Return to cover page"
          >
            <span className="font-serif text-lg font-semibold tracking-[0.2em] text-[#670626] transition-opacity group-hover:opacity-75">
              {storyConfig.monogram}
            </span>
            <span
              className="hidden h-4 w-px bg-[#670626]/20 sm:block"
              aria-hidden="true"
            />
            <span className="hidden font-serif text-xs tracking-[0.22em] text-[#5F803E] uppercase lg:inline">
              Vol. I
            </span>
          </button>

          {/* Desktop Center: Fine-Stationery Roman Numeral Chapter Index */}
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Story chapters"
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeId === link.id;
              return (
                <div key={link.id} className="flex items-center">
                  <a
                    href={link.href}
                    onClick={(e) => handleDesktopNavClick(e, link.id)}
                    className={`group relative flex items-baseline gap-1.5 px-3 py-2 transition-colors ${
                      isActive
                        ? "text-[#670626]"
                        : "text-[#670626]/55 hover:text-[#670626]"
                    }`}
                  >
                    <span
                      className={`font-serif text-[10px] tracking-[0.14em] transition-colors ${
                        isActive
                          ? "text-[#5F803E]"
                          : "text-[#670626]/40 group-hover:text-[#5F803E]"
                      }`}
                    >
                      {link.numeral}.
                    </span>
                    <span
                      className={`text-[11px] tracking-[0.16em] uppercase transition-all ${
                        isActive
                          ? "font-serif text-[15px] font-semibold tracking-[0.04em] normal-case italic"
                          : "font-medium"
                      }`}
                    >
                      {link.label}
                    </span>

                    {isActive && (
                      <motion.span
                        layoutId="editorial-chapter-dot"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute right-3 -bottom-[1px] left-3 h-[1.5px] bg-[#670626]"
                      />
                    )}
                  </a>

                  {idx < NAV_LINKS.length - 1 && (
                    <span
                      className="h-1 w-1 rotate-45 bg-[#BAD797]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Desktop Signature / Mobile Live Chapter + Index Button */}
          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end leading-none md:flex">
              <span className="font-hand text-[19px] text-[#670626]">
                {storyConfig.coupleNames}
              </span>
              {storyConfig.startDateDisplay && (
                <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] text-[#5F803E] uppercase">
                  Since {storyConfig.startDateDisplay}
                </span>
              )}
            </div>

            {/* Mobile live chapter indicator */}
            <div className="flex items-center gap-2 md:hidden">
              <span className="font-serif text-[11px] tracking-[0.16em] text-[#5F803E]">
                {activeLink.numeral}
              </span>
              <span className="h-1 w-1 rotate-45 bg-[#BAD797]" aria-hidden="true" />
              <span className="max-w-[125px] truncate font-serif text-sm italic text-[#670626]">
                {activeLink.fullLabel}
              </span>
            </div>

            {/* Mobile Bespoke Index Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open story chapters menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-toc-drawer"
              className="flex h-9 cursor-pointer items-center gap-2 border border-[#670626]/25 bg-[#FCFDF9] px-3 text-[10px] font-semibold tracking-[0.2em] text-[#670626] uppercase transition-colors hover:border-[#670626] hover:bg-[#BAD797]/30 md:hidden"
            >
              <span>Index</span>
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className="block h-[1.5px] w-3.5 bg-[#670626]" />
                <span className="block h-[1.5px] w-2.5 bg-[#5F803E]" />
              </span>
            </button>
          </div>
        </div>

        {/* Hairline reading-progress thread */}
        <div className="h-[2px] w-full bg-[#BAD797]/30">
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-[#BAD797] via-[#8A1E41] to-[#670626] will-change-transform"
          />
        </div>
      </header>

      {/* Mobile Editorial Table-of-Contents Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-toc-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#340213] px-6 py-7 text-[#FCFDF9] md:hidden"
            role="dialog"
            aria-modal="true"
            id="mobile-toc-drawer"
            aria-label="Story Table of Contents"
          >
            {/* Top Drawer Header */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-b border-[#BAD797]/25 pb-5"
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-medium tracking-[0.28em] text-[#BAD797] uppercase">
                  Table of Contents
                </span>
                <span className="mt-1 font-hand text-2xl text-[#FCFDF9]">
                  {storyConfig.coupleNames}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close chapters menu"
                className="flex h-10 cursor-pointer items-center gap-2 border border-[#BAD797]/45 px-3.5 text-[10px] font-semibold tracking-[0.22em] text-[#BAD797] uppercase transition-colors active:bg-[#670626]"
              >
                <span>Close</span>
              </button>
            </div>

            {/* Chapter Rows */}
            <nav
              onClick={(e) => e.stopPropagation()}
              className="my-auto flex flex-col divide-y divide-[#BAD797]/15 py-4"
              aria-label="Mobile story chapters"
            >
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 + idx * 0.045,
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={(e) => handleMobileNavClick(e, link.id)}
                    className="group flex items-center justify-between py-4 active:opacity-75"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="w-7 font-serif text-sm tracking-[0.14em] text-[#BAD797]">
                        {link.numeral}
                      </span>
                      <div className="flex flex-col">
                        <span
                          className={`font-serif text-3xl leading-tight font-normal transition-colors ${
                            isActive
                              ? "italic text-[#BAD797]"
                              : "text-[#FCFDF9]"
                          }`}
                        >
                          {link.fullLabel}
                        </span>
                        <span className="mt-0.5 text-[11px] tracking-[0.12em] text-[#DCEAC9]/65">
                          {link.note}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        isActive
                          ? "text-[#BAD797]"
                          : "text-[#BAD797]/40 group-active:translate-x-0.5"
                      }`}
                    />
                  </motion.a>
                );
              })}
            </nav>

            {/* Drawer Footer */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-t border-[#BAD797]/25 pt-5"
            >
              <span className="text-[10px] tracking-[0.22em] text-[#DCEAC9]/65 uppercase">
                {storyConfig.startDateDisplay
                  ? `Since ${storyConfig.startDateDisplay}`
                  : "Vol. I"}
              </span>

              <button
                type="button"
                onClick={handleReplayClick}
                className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#BAD797] uppercase active:opacity-75"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Cover</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
