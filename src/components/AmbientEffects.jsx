import { useMemo } from "react";

/**
 * Pure GPU-composited floating petals & hearts with zero JS animation overhead
 * so scrolling remains locked at 60/120fps across desktop and mobile.
 */
export function AmbientEffects() {
  const petals = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: `${(i * 12.1 + 5) % 94}%`,
        size: 10 + (i % 3) * 4,
        duration: `${13 + (i % 4) * 3}s`,
        delay: `-${(i * 2.1) % 11}s`,
        sway: `${i % 2 === 0 ? 28 : -28}px`,
        isHeart: i % 3 === 0,
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden contain-layout contain-paint"
      aria-hidden="true"
    >
      {/* Subtle Film Grain */}
      <div className="film-grain absolute inset-0" />

      {/* Zero-blur Dreamy Light Leaks */}
      <div className="light-leak-warm absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-80" />
      <div className="light-leak-rose absolute -right-24 -bottom-32 h-[440px] w-[440px] rounded-full opacity-80" />

      {/* Floating Matcha & Cherry Petals / Hearts */}
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            left: p.left,
            "--petal-duration": p.duration,
            "--petal-delay": p.delay,
            "--petal-sway": p.sway,
          }}
          className="animate-petal-fall absolute top-0"
        >
          {p.isHeart ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="rgba(103,6,38,0.22)"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <div
              style={{
                width: p.size * 1.18,
                height: p.size * 0.72,
              }}
              className="rounded-tl-full rounded-br-full bg-gradient-to-br from-[#BAD797]/65 to-[#670626]/20"
            />
          )}
        </div>
      ))}
    </div>
  );
}
