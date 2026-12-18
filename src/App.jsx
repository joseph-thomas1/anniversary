import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AmbientEffects } from "./components/AmbientEffects";
import { FinaleSection } from "./components/FinaleSection";
import { GallerySection } from "./components/GallerySection";
import { LightboxModal } from "./components/LightboxModal";
import { LoveLetterSection } from "./components/LoveLetterSection";
import { MusicPlayer } from "./components/MusicPlayer";
import { Navbar } from "./components/Navbar";
import { OpeningScreen } from "./components/OpeningScreen";
import { StoryPrelude } from "./components/StoryPrelude";
import { TimelineSection } from "./components/TimelineSection";
import {
  getMemoryCategories,
  MEMORIES,
  SPECIAL_CATEGORIES,
} from "./data/memories";
import { storyConfig } from "./data/storyConfig";
import { useRomanticAudio } from "./hooks/useRomanticAudio";
import { preloadAllImages } from "./utils/preloadImages";

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const audio = useRomanticAudio();

  // Only include enabled memories belonging to enabled categories (or unmapped)
  const enabledMemories = useMemo(() => {
    const enabledCategoryIds = new Set(
      SPECIAL_CATEGORIES.filter((c) => c.enabled).map((c) => c.id)
    );
    return MEMORIES.filter((m) => {
      if (m.enabled === false) return false;
      const cats = getMemoryCategories(m);
      if (cats.length === 0) return true;
      return cats.some(
        (catId) =>
          enabledCategoryIds.has(catId) ||
          !SPECIAL_CATEGORIES.some((c) => c.id === catId)
      );
    });
  }, []);

  // Preload & decode every photograph in the background as soon as the app opens
  useEffect(() => {
    const urls = [storyConfig.coverPhoto, ...enabledMemories.map((m) => m.image)];
    return preloadAllImages(urls, 5);
  }, [enabledMemories]);

  const handleOpenStory = useCallback(() => {
    audio.startOnInteraction();
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [audio]);

  const handleReplayStory = useCallback(() => {
    setLightboxIndex(null);
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleOpenLightbox = useCallback(
    (memory) => {
      const idx = enabledMemories.findIndex((m) => m.id === memory.id);
      if (idx !== -1) {
        setLightboxIndex(idx);
      }
    },
    [enabledMemories]
  );

  const handleNavigateLightbox = useCallback(
    (delta) => {
      setLightboxIndex((prev) => {
        if (prev === null || enabledMemories.length === 0) return null;
        return (
          (prev + delta + enabledMemories.length) % enabledMemories.length
        );
      });
    },
    [enabledMemories.length]
  );

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <div className="relative min-h-screen bg-[#F4F8EE] text-[#670626]">
      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <OpeningScreen key="opening" onEnter={handleOpenStory} />
        ) : (
          <motion.div
            key="main-story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative"
          >
            <AmbientEffects />
            <Navbar onReplay={handleReplayStory} />

            <main>
              <StoryPrelude />

              <TimelineSection
                memories={enabledMemories}
                onOpenLightbox={handleOpenLightbox}
              />

              <GallerySection
                memories={enabledMemories}
                onOpenLightbox={handleOpenLightbox}
              />

              <LoveLetterSection />

              <FinaleSection
                memories={enabledMemories}
                onReplay={handleReplayStory}
                onOpenLightbox={handleOpenLightbox}
              />
            </main>

            <MusicPlayer
              isPlaying={audio.isPlaying}
              isMuted={audio.isMuted}
              volume={audio.volume}
              onTogglePlay={audio.togglePlay}
              onToggleMute={audio.toggleMute}
              onVolumeChange={audio.setVolume}
            />

            <LightboxModal
              memories={enabledMemories}
              activeIndex={lightboxIndex}
              onClose={handleCloseLightbox}
              onNavigate={handleNavigateLightbox}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
