import { useCallback, useEffect, useRef, useState } from "react";
import { storyConfig } from "../data/storyConfig";

/**
 * Clean, zero-clipping, cheering arrangement of "Can't Help Falling in Love" (C major).
 * Uses pure sine/triangle voices, gentle gain staging, and zero-crossing fade-outs
 * so it never crackles or distorts.
 */

const VERSE_CHORDS = [
  { time: 0.0, bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25], duration: 1.4 }, // C
  { time: 1.4, bass: 164.81, arp: [246.94, 329.63, 392.0, 493.88], duration: 1.4 }, // Em
  { time: 2.8, bass: 110.0, arp: [220.0, 261.63, 329.63, 440.0], duration: 2.4 }, // Am
  { time: 5.2, bass: 174.61, arp: [220.0, 261.63, 349.23, 440.0], duration: 1.1 }, // F
  { time: 6.3, bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25], duration: 0.95 }, // C
  { time: 7.25, bass: 98.0, arp: [246.94, 293.66, 392.0, 493.88], duration: 1.5 }, // G
  { time: 8.75, bass: 174.61, arp: [220.0, 261.63, 349.23, 440.0], duration: 1.1 }, // F
  { time: 9.85, bass: 98.0, arp: [246.94, 293.66, 349.23, 440.0], duration: 1.5 }, // G7
  { time: 11.35, bass: 110.0, arp: [220.0, 261.63, 329.63, 440.0], duration: 1.05 }, // Am
  { time: 12.4, bass: 174.61, arp: [220.0, 261.63, 349.23, 440.0], duration: 0.85 }, // F
  { time: 13.25, bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25], duration: 0.85 }, // C
  { time: 14.1, bass: 98.0, arp: [246.94, 293.66, 392.0, 493.88], duration: 0.85 }, // G
  { time: 14.95, bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25], duration: 2.5 }, // C
];

const VERSE_MELODY = [
  { time: 0.0, freq: 523.25, harmony: 659.25, duration: 1.3 },
  { time: 1.4, freq: 783.99, harmony: 493.88, duration: 1.3 },
  { time: 2.8, freq: 523.25, harmony: 659.25, duration: 1.35 },
  { time: 4.2, freq: 587.33, duration: 0.46 },
  { time: 4.7, freq: 659.25, duration: 0.46 },
  { time: 5.2, freq: 698.46, harmony: 523.25, duration: 1.0 },
  { time: 6.3, freq: 659.25, harmony: 523.25, duration: 0.85 },
  { time: 7.25, freq: 587.33, harmony: 493.88, duration: 1.35 },
  { time: 8.75, freq: 392.0, duration: 0.48 },
  { time: 9.3, freq: 440.0, duration: 0.48 },
  { time: 9.85, freq: 493.88, harmony: 392.0, duration: 0.75 },
  { time: 10.65, freq: 523.25, duration: 0.65 },
  { time: 11.35, freq: 587.33, duration: 0.48 },
  { time: 11.9, freq: 659.25, duration: 0.46 },
  { time: 12.4, freq: 698.46, harmony: 523.25, duration: 0.75 },
  { time: 13.25, freq: 659.25, harmony: 523.25, duration: 0.75 },
  { time: 14.1, freq: 587.33, harmony: 493.88, duration: 0.75 },
  { time: 14.95, freq: 523.25, harmony: 659.25, duration: 2.2 },
];

const SUITE_DURATION_MS = 18200;

export function useRomanticAudio() {
  const { useCustomAudioFile, src, defaultVolume = 0.65 } = storyConfig.music;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(defaultVolume);

  const audioElRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const dryBusRef = useRef(null);
  const intervalRef = useRef(null);
  const stopTimeoutRef = useRef(null);
  const activeNodesRef = useRef([]);
  const hasInteractedRef = useRef(false);

  const effectiveGain = isMuted ? 0 : volume;
  // Clean headroom: max 0.72 so summed voices never clip or crackle
  const synthMasterTarget = isMuted ? 0 : Math.min(0.72, volume * 0.72);

  const clearScheduledNodes = useCallback(() => {
    activeNodesRef.current.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Ignore already stopped sources
      }
    });
    activeNodesRef.current = [];
  }, []);

  const stopSynth = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (stopTimeoutRef.current) {
      clearTimeout(stopTimeoutRef.current);
    }
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0, now, 0.12);
    }
    stopTimeoutRef.current = setTimeout(() => {
      clearScheduledNodes();
      stopTimeoutRef.current = null;
    }, 200);
  }, [clearScheduledNodes]);

  const scheduleCleanNote = useCallback(
    (ctx, bus, { freq, startTime, duration, attack = 0.025, peakGain, type = "sine" }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      const safeDuration = Math.max(0.25, duration);
      const endTime = startTime + safeDuration;

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + attack);
      gain.gain.linearRampToValueAtTime(peakGain * 0.45, startTime + safeDuration * 0.55);
      gain.gain.linearRampToValueAtTime(0, endTime);

      osc.connect(gain);
      gain.connect(bus);

      osc.start(startTime);
      osc.stop(endTime + 0.02);
      activeNodesRef.current.push(osc);
    },
    []
  );

  const playPhrase = useCallback(
    (ctx, bus) => {
      activeNodesRef.current = [];
      const baseTime = ctx.currentTime + 0.05;

      VERSE_CHORDS.forEach((chord) => {
        const t = baseTime + chord.time;

        // Warm, clean bass foundation
        scheduleCleanNote(ctx, bus, {
          freq: chord.bass,
          startTime: t,
          duration: chord.duration + 0.25,
          attack: 0.06,
          peakGain: 0.065,
          type: "sine",
        });

        // Cheering, bouncy 6/8 harp/piano arpeggios
        const step = Math.min(0.2, chord.duration / chord.arp.length);
        chord.arp.forEach((freq, i) => {
          scheduleCleanNote(ctx, bus, {
            freq,
            startTime: t + i * step,
            duration: 0.75,
            attack: 0.015,
            peakGain: 0.04,
            type: "triangle",
          });
        });
      });

      // Bright singing lead + cheerful celesta harmony
      VERSE_MELODY.forEach((note) => {
        const t = baseTime + note.time;

        scheduleCleanNote(ctx, bus, {
          freq: note.freq,
          startTime: t,
          duration: note.duration + 0.35,
          attack: 0.02,
          peakGain: 0.1,
          type: "sine",
        });

        if (note.harmony) {
          scheduleCleanNote(ctx, bus, {
            freq: note.harmony,
            startTime: t + 0.02,
            duration: note.duration + 0.25,
            attack: 0.03,
            peakGain: 0.045,
            type: "sine",
          });
        }
      });

      // Cheerful sparkling celesta ending flourish
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        scheduleCleanNote(ctx, bus, {
          freq,
          startTime: baseTime + 16.0 + idx * 0.15,
          duration: 1.1,
          attack: 0.015,
          peakGain: 0.035,
          type: "sine",
        });
      });
    },
    [scheduleCleanNote]
  );

  const ensureSynthGraph = useCallback(async () => {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtxRef.current) {
      const ctx = new AudioContextClass();

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.knee.setValueAtTime(12, ctx.currentTime);
      compressor.ratio.setValueAtTime(2.5, ctx.currentTime);
      compressor.attack.setValueAtTime(0.01, ctx.currentTime);
      compressor.release.setValueAtTime(0.2, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0, ctx.currentTime);

      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(0.9, ctx.currentTime);

      // Gentle clean echo (no excessive feedback)
      const delay = ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.26, ctx.currentTime);
      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.setValueAtTime(1600, ctx.currentTime);
      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.22, ctx.currentTime);

      dryBus.connect(master);
      dryBus.connect(delay);
      delay.connect(wetFilter);
      wetFilter.connect(wetGain);
      wetGain.connect(master);

      master.connect(compressor);
      compressor.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      dryBusRef.current = dryBus;
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    return ctx;
  }, []);

  const startSynth = useCallback(
    async (gainLevel) => {
      const ctx = await ensureSynthGraph();
      if (!ctx) return false;

      if (stopTimeoutRef.current) {
        clearTimeout(stopTimeoutRef.current);
        stopTimeoutRef.current = null;
      }
      clearScheduledNodes();

      const master = masterGainRef.current;
      const bus = dryBusRef.current;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(gainLevel, ctx.currentTime, 0.2);

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      playPhrase(ctx, bus);
      intervalRef.current = setInterval(() => {
        playPhrase(ctx, bus);
      }, SUITE_DURATION_MS);
      return true;
    },
    [clearScheduledNodes, ensureSynthGraph, playPhrase]
  );

  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = effectiveGain;
      audioElRef.current.muted = isMuted;
    }
    if (masterGainRef.current && audioCtxRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        synthMasterTarget,
        audioCtxRef.current.currentTime,
        0.12
      );
    }
  }, [effectiveGain, synthMasterTarget, isMuted, isPlaying]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynth]);

  const startPlayback = useCallback(
    async (overrideGain) => {
      const rawGain =
        typeof overrideGain === "number" ? overrideGain : effectiveGain;

      if (useCustomAudioFile) {
        try {
          if (!audioElRef.current) {
            const el = new Audio(src);
            el.loop = true;
            el.volume = rawGain;
            audioElRef.current = el;
          }
          await audioElRef.current.play();
          setIsPlaying(true);
          return;
        } catch {
          // Fall through to built-in arrangement if custom MP3 fails
        }
      }

      const synthGain =
        typeof overrideGain === "number"
          ? Math.min(0.72, overrideGain * 0.72)
          : synthMasterTarget;
      const ok = await startSynth(synthGain);
      if (ok) {
        setIsPlaying(true);
      }
    },
    [effectiveGain, src, startSynth, synthMasterTarget, useCustomAudioFile]
  );

  const pausePlayback = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const togglePlay = useCallback(() => {
    hasInteractedRef.current = true;
    if (isPlaying) {
      pausePlayback();
    } else {
      if (isMuted) {
        setIsMuted(false);
        startPlayback(volume);
      } else {
        startPlayback();
      }
    }
  }, [isMuted, isPlaying, pausePlayback, startPlayback, volume]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (!nextMuted && hasInteractedRef.current && !isPlaying) {
        startPlayback(volume);
      }
      return nextMuted;
    });
  }, [isPlaying, startPlayback, volume]);

  const setVolume = useCallback(
    (nextVal) => {
      const clamped = Math.max(0, Math.min(1, nextVal));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
        if (hasInteractedRef.current && !isPlaying) {
          startPlayback(clamped);
        }
      }
    },
    [isMuted, isPlaying, startPlayback]
  );

  const startOnInteraction = useCallback(() => {
    hasInteractedRef.current = true;
    if (!isMuted && !isPlaying) {
      startPlayback();
    }
  }, [isMuted, isPlaying, startPlayback]);

  return {
    isPlaying,
    isMuted,
    volume,
    togglePlay,
    toggleMute,
    setVolume,
    startOnInteraction,
  };
}
