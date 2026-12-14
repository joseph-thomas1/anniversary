import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { storyConfig } from "../data/storyConfig";

export function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 sm:right-5 sm:bottom-5"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="glass-floating flex items-center gap-2 rounded-full px-3 py-2 text-[#670626] sm:gap-2.5 sm:px-3.5">
        {/* Play / Pause */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={
            isPlaying ? "Pause background music" : "Play background music"
          }
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#670626] text-[#FCFDF9] shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" />
          )}
        </button>

        {/* Animated Equalizer Bars + Song Info */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
            <span
              className={`w-0.5 rounded-full bg-[#670626] ${
                isPlaying && !isMuted ? "music-bar-1 h-4" : "h-1.5 opacity-45"
              }`}
            />
            <span
              className={`w-0.5 rounded-full bg-[#5F803E] ${
                isPlaying && !isMuted ? "music-bar-2 h-4" : "h-2.5 opacity-45"
              }`}
            />
            <span
              className={`w-0.5 rounded-full bg-[#670626] ${
                isPlaying && !isMuted ? "music-bar-3 h-4" : "h-1.5 opacity-45"
              }`}
            />
            <span
              className={`w-0.5 rounded-full bg-[#BAD797] ${
                isPlaying && !isMuted ? "music-bar-4 h-4" : "h-2 opacity-45"
              }`}
            />
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="font-serif text-xs font-semibold tracking-wide text-[#670626]">
              {storyConfig.music.title}
            </p>
            <p className="text-[10px] font-medium text-[#5F803E]">
              {isPlaying ? (isMuted ? "Muted" : "Playing") : "Paused"}
            </p>
          </div>
        </div>

        {/* Expandable Volume Slider */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 78, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex items-center overflow-hidden"
            >
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Music volume"
                className="h-1 w-full cursor-pointer accent-[#670626]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Volume Toggle */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label="Toggle volume slider"
          aria-expanded={expanded}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#670626]/80 transition-colors hover:bg-[#BAD797]/40 sm:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>

        {/* Mute / Unmute */}
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#670626]/85 transition-colors hover:bg-[#BAD797]/45 hover:text-[#670626]"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
