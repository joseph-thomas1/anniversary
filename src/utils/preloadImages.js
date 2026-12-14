/**
 * Lightweight in-memory image cache & background preloader.
 * Ensures every photograph in the story is fetched and decoded cleanly
 * so scrolling through the timeline and gallery never shows blank frames.
 */
const loadedImages = new Set();

export function isImageCached(src) {
  return loadedImages.has(src);
}

export function markImageLoaded(src) {
  if (src) loadedImages.add(src);
}

export function preloadAllImages(urls, concurrency = 4) {
  const uniqueUrls = Array.from(new Set(urls.filter(Boolean))).filter(
    (url) => !loadedImages.has(url)
  );
  if (uniqueUrls.length === 0) return () => {};

  let cancelled = false;
  let cursor = 0;

  const loadNext = () => {
    if (cancelled || cursor >= uniqueUrls.length) return;
    const url = uniqueUrls[cursor++];
    const img = new Image();
    img.decoding = "async";
    img.src = url;

    const finish = () => {
      if (img.naturalWidth > 0) {
        loadedImages.add(url);
      }
      if (!cancelled) loadNext();
    };

    if (typeof img.decode === "function") {
      img.decode().then(finish).catch(() => {
        img.onload = finish;
        img.onerror = finish;
      });
    } else {
      img.onload = finish;
      img.onerror = finish;
    }
  };

  for (let i = 0; i < Math.min(concurrency, uniqueUrls.length); i += 1) {
    loadNext();
  }

  return () => {
    cancelled = true;
  };
}
