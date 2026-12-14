import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { isImageCached, markImageLoaded } from "../utils/preloadImages";

/**
 * Eager, zero-flicker image component.
 * Renders cached/preloaded images at full opacity immediately on mount.
 */
export function MemoryImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  objectPosition = "50% 30%",
}) {
  const [loadedSrc, setLoadedSrc] = useState(() =>
    isImageCached(src) ? src : null
  );
  const [erroredSrc, setErroredSrc] = useState(null);

  const loaded = loadedSrc === src || isImageCached(src);
  const errored = erroredSrc === src;

  const handleLoad = () => {
    markImageLoaded(src);
    setLoadedSrc(src);
  };

  return (
    <div className={`relative overflow-hidden bg-[#EAF3DF] ${className}`}>
      {!loaded && !errored && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#F4F8EE] via-[#DCEAC9] to-[#BAD797]/55"
          aria-hidden="true"
        />
      )}

      {!errored ? (
        <img
          key={src}
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          onLoad={handleLoad}
          onError={() => setErroredSrc(src)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-opacity duration-200 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F4F8EE] via-[#DCEAC9] to-[#BAD797] p-6 text-center">
          <ImagePlus className="h-8 w-8 text-[#670626]" />
          <p className="font-serif text-lg italic text-[#670626]">{alt}</p>
          <p className="max-w-xs text-xs text-[#670626]/75">
            Photo not found at <code className="rounded bg-white/70 px-1.5 py-0.5">{src}</code>
          </p>
        </div>
      )}
    </div>
  );
}
