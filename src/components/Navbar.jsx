import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { storyConfig } from "../data/storyConfig";

const NAV_LINKS = [
  { href: "#timeline", id: "timeline", label: "Our Journey" },
  { href: "#chapters", id: "chapters", label: "Chapters" },
  { href: "#gallery", id: "gallery", label: "Gallery" },
  { href: "#letter", id: "letter", label: "Love Letter" },
  { href: "#finale", id: "finale", label: "One Year" },
];

export function Navbar({ onReplay }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("timeline");
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef(null);
  const scrolledRef = useRef(false);

  // Zero-re-render rAF-throttled scroll progress update
  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      const nextScrolled = current > 40;

      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (progressBarRef.current) {
        const ratio = totalHeight > 0 ? Math.min(1, current / totalHeight) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sectionEls = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-250 ${
        scrolled || mobileOpen
          ? "border-b border-[#BAD797]/75 bg-[#FCFDF9]/96 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-8">
        <button
          type="button"
          onClick={onReplay}
          className="group flex cursor-pointer items-center gap-2 text-left"
          aria-label="Return to opening screen"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#670626]/20 bg-[#BAD797]/75 transition-transform group-hover:scale-105">
            <Heart className="h-4 w-4 fill-[#670626] text-[#670626]" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-wide text-[#670626]">
            Our Story
          </span>
        </button>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Story sections"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative py-1 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? "text-[#670626]"
                    : "text-[#670626]/65 hover:text-[#670626]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#670626] to-[#BAD797]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="font-hand text-base text-[#670626] sm:text-lg">
            {storyConfig.coupleNames}
          </span>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#BAD797] bg-[#FCFDF9] text-[#670626] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#BAD797]/50 bg-[#FCFDF9]/96 px-4 md:hidden"
            aria-label="Mobile story sections"
          >
            <div className="flex flex-col gap-1 py-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`rounded-xl px-3 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                    activeId === link.id
                      ? "bg-[#BAD797]/45 text-[#670626]"
                      : "text-[#670626]/75 hover:bg-[#BAD797]/25"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* GPU-transformed Cherry & Matcha scroll progress bar */}
      <div className="h-[2.5px] w-full bg-[#DCEAC9]/50">
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)", transformOrigin: "left" }}
          className="h-full w-full bg-gradient-to-r from-[#BAD797] via-[#8A1E41] to-[#670626] will-change-transform"
        />
      </div>
    </header>
  );
}
