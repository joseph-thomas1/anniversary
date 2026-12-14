import { useCallback, useEffect, useRef, useState } from "react";
import { storyConfig } from "../data/storyConfig";

/**
 * Multi-instrument orchestral Web Audio arrangement of "Can't Help Falling in Love" (C major).
 * Instruments synthesized cleanly in real time:
 *  1. 6/8 Fingerpicked Harp / Acoustic Guitar arpeggios
 *  2. Warm Cello / Bass foundation
 *  3. Lush detuned Orchestral Strings (dynamic filter swell)
 *  4. Felt Piano + Expressive Solo Violin lead duet with delayed vibrato
 *  5. Sparkling Celesta / Bell counter-echoes
 *  6. Gentle Heartbeat Felt-Drum pulse + Brushed Swell into the Grand Climax
 */

const VERSE_CHORDS = [
  { time: 0.0, bass: 130.81, arp: [130.81, 196.0, 261.63, 329.63, 392.0, 329.63], duration: 1.55 }, // C
  { time: 1.55, bass: 164.81, arp: [164.81, 246.94, 329.63, 392.0, 493.88, 392.0], duration: 1.55 }, // Em
  { time: 3.1, bass: 110.0, arp: [220.0, 261.63, 329.63, 440.0, 523.25, 440.0], duration: 2.65 }, // Am
  { time: 5.75, bass: 174.61, arp: [174.61, 220.0, 261.63, 349.23, 440.0, 349.23], duration: 1.2 }, // F
  { time: 6.95, bass: 130.81, arp: [130.81, 196.0, 261.63, 329.63, 392.0, 329.63], duration: 1.0 }, // C
  { time: 7.95, bass: 98.0, arp: [196.0, 246.94, 293.66, 392.0, 493.88, 392.0], duration: 1.65 }, // G
  { time: 9.6, bass: 174.61, arp: [174.61, 220.0, 261.63, 349.23, 440.0, 349.23], duration: 1.2 }, // F
  { time: 10.8, bass: 98.0, arp: [196.0, 246.94, 293.66, 349.23, 440.0, 349.23], duration: 1.65 }, // G7
  { time: 12.45, bass: 110.0, arp: [220.0, 261.63, 329.63, 440.0, 523.25, 440.0], duration: 1.15 }, // Am
  { time: 13.6, bass: 174.61, arp: [174.61, 220.0, 261.63, 349.23, 440.0, 349.23], duration: 0.9 }, // F
  { time: 14.5, bass: 130.81, arp: [130.81, 196.0, 261.63, 329.63, 392.0, 329.63], duration: 0.9 }, // C
  { time: 15.4, bass: 98.0, arp: [196.0, 246.94, 293.66, 392.0, 493.88, 392.0], duration: 0.9 }, // G
  { time: 16.3, bass: 130.81, arp: [130.81, 196.0, 261.63, 329.63, 493.88, 523.25], duration: 2.7 }, // Cmaj7
];

const VERSE_MELODY = [
  { time: 0.0, freq: 523.25, harmony: 329.63, duration: 1.45, sustain: true },
  { time: 1.55, freq: 783.99, harmony: 493.88, duration: 1.45, sustain: true },
  { time: 3.1, freq: 523.25, harmony: 392.0, duration: 1.5, sustain: true },
  { time: 4.65, freq: 587.33, duration: 0.5 },
  { time: 5.2, freq: 659.25, duration: 0.5 },
  { time: 5.75, freq: 698.46, harmony: 440.0, duration: 1.1, sustain: true },
  { time: 6.95, freq: 659.25, harmony: 392.0, duration: 0.9 },
  { time: 7.95, freq: 587.33, harmony: 493.88, duration: 1.5, sustain: true },
  { time: 9.6, freq: 392.0, duration: 0.52 },
  { time: 10.2, freq: 440.0, duration: 0.52 },
  { time: 10.8, freq: 493.88, harmony: 392.0, duration: 0.82 },
  { time: 11.65, freq: 523.25, duration: 0.72 },
  { time: 12.45, freq: 587.33, duration: 0.52 },
  { time: 13.05, freq: 659.25, duration: 0.5 },
  { time: 13.6, freq: 698.46, harmony: 440.0, duration: 0.82 },
  { time: 14.5, freq: 659.25, harmony: 392.0, duration: 0.82 },
  { time: 15.4, freq: 587.33, harmony: 493.88, duration: 0.82 },
  { time: 16.3, freq: 523.25, harmony: 392.0, duration: 2.55, sustain: true },
];

// Delicate celesta bell sparkles answering the verse phrases
const VERSE_ECHOES = [
  { time: 4.15, notes: [1046.5, 1318.51] }, // C6 E6
  { time: 8.85, notes: [987.77, 1174.66] }, // B5 D6
  { time: 17.55, notes: [1046.5, 1318.51, 1567.98] }, // C6 E6 G6
];

// Bridge: "Like a river flows / surely to the sea / darling so it goes / some things are meant to be"
const BRIDGE_CHORDS = [
  { time: 19.2, bass: 164.81, arp: [164.81, 246.94, 329.63, 392.0, 493.88, 392.0], duration: 1.65 }, // Em
  { time: 20.85, bass: 123.47, arp: [123.47, 185.0, 246.94, 311.13, 369.99, 311.13], duration: 1.5 }, // B7
  { time: 22.35, bass: 164.81, arp: [164.81, 246.94, 329.63, 392.0, 493.88, 392.0], duration: 1.65 }, // Em
  { time: 24.0, bass: 123.47, arp: [123.47, 185.0, 246.94, 311.13, 369.99, 311.13], duration: 1.5 }, // B7
  { time: 25.5, bass: 164.81, arp: [164.81, 246.94, 329.63, 392.0, 493.88, 392.0], duration: 1.65 }, // Em
  { time: 27.15, bass: 123.47, arp: [123.47, 185.0, 246.94, 311.13, 369.99, 311.13], duration: 1.5 }, // B7
  { time: 28.65, bass: 164.81, arp: [164.81, 246.94, 329.63, 392.0], duration: 0.9 }, // Em
  { time: 29.55, bass: 110.0, arp: [220.0, 277.18, 329.63, 392.0], duration: 0.95 }, // A7
  { time: 30.5, bass: 146.83, arp: [146.83, 220.0, 261.63, 349.23], duration: 0.95 }, // Dm7
  { time: 31.4, bass: 98.0, arp: [196.0, 246.94, 293.66, 349.23], duration: 1.05 }, // G7
];

const BRIDGE_MELODY = [
  { time: 19.2, freq: 493.88, duration: 0.42 },
  { time: 19.65, freq: 659.25, duration: 0.42 },
  { time: 20.1, freq: 783.99, harmony: 659.25, duration: 0.55 },
  { time: 20.65, freq: 739.99, harmony: 622.25, duration: 1.45, sustain: true },
  { time: 22.35, freq: 493.88, duration: 0.42 },
  { time: 22.8, freq: 659.25, duration: 0.42 },
  { time: 23.25, freq: 783.99, harmony: 659.25, duration: 0.55 },
  { time: 23.8, freq: 739.99, harmony: 622.25, duration: 1.45, sustain: true },
  { time: 25.5, freq: 493.88, duration: 0.42 },
  { time: 25.95, freq: 659.25, duration: 0.42 },
  { time: 26.4, freq: 783.99, harmony: 659.25, duration: 0.55 },
  { time: 26.95, freq: 739.99, harmony: 622.25, duration: 1.45, sustain: true },
  { time: 28.65, freq: 493.88, duration: 0.4 },
  { time: 29.05, freq: 659.25, duration: 0.42 },
  { time: 29.48, freq: 783.99, harmony: 554.37, duration: 0.42 },
  { time: 29.9, freq: 880.0, harmony: 659.25, duration: 0.55, sustain: true },
  { time: 30.45, freq: 783.99, harmony: 587.33, duration: 0.48 },
  { time: 30.95, freq: 698.46, harmony: 523.25, duration: 0.5 },
  { time: 31.45, freq: 587.33, harmony: 493.88, duration: 0.95, sustain: true },
];

const SUITE_DURATION_MS = 52400;

export function useRomanticAudio() {
  const { useCustomAudioFile, src, defaultVolume = 0.88 } = storyConfig.music;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(defaultVolume);

  const audioElRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const dryBusRef = useRef(null);
  const noiseBufferRef = useRef(null);
  const intervalRef = useRef(null);
  const stopTimeoutRef = useRef(null);
  const activeNodesRef = useRef([]);
  const hasInteractedRef = useRef(false);

  const effectiveGain = isMuted ? 0 : volume;
  const synthMasterTarget = isMuted ? 0 : Math.min(1.45, volume * 1.5);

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
      masterGainRef.current.gain.setTargetAtTime(0, now, 0.16);
    }
    stopTimeoutRef.current = setTimeout(() => {
      clearScheduledNodes();
      stopTimeoutRef.current = null;
    }, 240);
  }, [clearScheduledNodes]);

  // Basic pitched voice with optional vibrato and filter envelope
  const scheduleVoice = useCallback(
    (
      ctx,
      bus,
      {
        freq,
        startTime,
        duration,
        attack = 0.06,
        peakGain,
        type = "sine",
        cutoffStart = 1200,
        cutoffEnd = cutoffStart,
        vibrato = false,
      }
    ) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      if (vibrato) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(5.1, startTime);
        lfoGain.gain.setValueAtTime(0.01, startTime);
        lfoGain.gain.linearRampToValueAtTime(2.1, startTime + 0.38);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(startTime);
        lfo.stop(startTime + duration + 0.15);
        activeNodesRef.current.push(lfo);
      }

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoffStart, startTime);
      if (cutoffEnd !== cutoffStart) {
        filter.frequency.linearRampToValueAtTime(
          cutoffEnd,
          startTime + Math.min(duration * 0.7, 0.9)
        );
      }
      filter.Q.setValueAtTime(0.8, startTime);

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.linearRampToValueAtTime(peakGain, startTime + attack);
      noteGain.gain.exponentialRampToValueAtTime(
        0.0005,
        startTime + Math.max(0.3, duration)
      );

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(bus);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.15);
      activeNodesRef.current.push(osc);
    },
    []
  );

  // Instrument: Plucked Harp / Acoustic Guitar fingerpicking note
  const schedulePluck = useCallback(
    (ctx, bus, freq, startTime, duration, peakGain) => {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);

      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2, startTime);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, startTime);
      filter.frequency.exponentialRampToValueAtTime(550, startTime + duration);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(
        0.0005,
        startTime + Math.max(0.45, duration)
      );

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.28, startTime);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(bus);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + duration + 0.1);
      overtone.stop(startTime + duration + 0.1);
      activeNodesRef.current.push(osc, overtone);
    },
    []
  );

  // Instrument: Soft Felt-Mallet Heartbeat Drum Pulse
  const scheduleHeartbeatDrum = useCallback((ctx, bus, startTime, peakGain) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(86, startTime);
    osc.frequency.exponentialRampToValueAtTime(46, startTime + 0.18);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 0.32);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(startTime);
    osc.stop(startTime + 0.35);
    activeNodesRef.current.push(osc);
  }, []);

  // Instrument: Brushed Cymbal Swell transitioning into the Grand Climax
  const scheduleBrushSwell = useCallback((ctx, bus, startTime, duration) => {
    if (!noiseBufferRef.current) return;
    const srcNode = ctx.createBufferSource();
    srcNode.buffer = noiseBufferRef.current;
    srcNode.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(600, startTime);
    filter.frequency.exponentialRampToValueAtTime(3200, startTime + duration);
    filter.Q.setValueAtTime(1.2, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.065, startTime + duration * 0.9);
    gain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration + 0.35);

    srcNode.connect(filter);
    filter.connect(gain);
    gain.connect(bus);

    srcNode.start(startTime);
    srcNode.stop(startTime + duration + 0.4);
    activeNodesRef.current.push(srcNode);
  }, []);

  const scheduleSection = useCallback(
    (ctx, bus, baseTime, offsetSec, chords, melody, intensity) => {
      const isBridge = intensity === "bridge";
      const isGrand = intensity === "grand";

      chords.forEach((chord) => {
        const t = baseTime + offsetSec + chord.time;

        // 1. Warm Cello / Bass foundation
        scheduleVoice(ctx, bus, {
          freq: chord.bass,
          startTime: t,
          duration: chord.duration + 0.45,
          attack: 0.16,
          peakGain: isGrand ? 0.145 : isBridge ? 0.125 : 0.1,
          type: "triangle",
          cutoffStart: 380,
          cutoffEnd: 280,
        });

        // 2. Sweeping Orchestral String Ensemble (detuned sawtooth + triangle wash)
        const stringNotes = [chord.arp[1], chord.arp[2], chord.arp[3]];
        stringNotes.forEach((freq, idx) => {
          const detune = idx % 2 === 0 ? 1.0024 : 0.9976;
          scheduleVoice(ctx, bus, {
            freq: freq * detune,
            startTime: t,
            duration: chord.duration + 0.65,
            attack: isGrand ? 0.32 : 0.5,
            peakGain: isGrand ? 0.042 : isBridge ? 0.034 : 0.02,
            type: isGrand || isBridge ? "sawtooth" : "triangle",
            cutoffStart: isGrand ? 540 : 420,
            cutoffEnd: isGrand ? 980 : 620,
          });
        });

        // 3. 6/8 Fingerpicked Guitar / Harp pattern
        const step = Math.min(0.24, chord.duration / chord.arp.length);
        chord.arp.forEach((freq, i) => {
          schedulePluck(
            ctx,
            bus,
            freq,
            t + i * step,
            0.95,
            isGrand ? 0.068 : 0.056
          );
        });

        // 4. Gentle Heartbeat Pulse in Bridge & Grand Climax
        if ((isBridge || isGrand) && chord.duration >= 1.1) {
          scheduleHeartbeatDrum(ctx, bus, t, isGrand ? 0.18 : 0.12);
          if (chord.duration >= 1.45) {
            scheduleHeartbeatDrum(
              ctx,
              bus,
              t + chord.duration * 0.5,
              isGrand ? 0.11 : 0.07
            );
          }
        }
      });

      // 5. Felt Piano + Solo Violin Lead Duet + Singing Harmony
      melody.forEach((note) => {
        const t = baseTime + offsetSec + note.time;

        // Felt Piano attack + warm sustain
        schedulePluck(
          ctx,
          bus,
          note.freq,
          t,
          note.duration + 0.45,
          isGrand ? 0.11 : 0.095
        );

        // Singing Solo Violin / Romantic Flute layer
        scheduleVoice(ctx, bus, {
          freq: note.freq,
          startTime: t + 0.015,
          duration: note.duration + 0.6,
          attack: 0.11,
          peakGain: isGrand ? 0.165 : isBridge ? 0.15 : 0.13,
          type: "sine",
          cutoffStart: 1650,
          cutoffEnd: 2100,
          vibrato: Boolean(note.sustain),
        });

        // Lush vocal-style harmony third/sixth in Bridge & Grand Climax
        if (note.harmony && (isBridge || isGrand)) {
          scheduleVoice(ctx, bus, {
            freq: note.harmony,
            startTime: t + 0.03,
            duration: note.duration + 0.5,
            attack: 0.12,
            peakGain: isGrand ? 0.085 : 0.06,
            type: "triangle",
            cutoffStart: 1250,
            vibrato: Boolean(note.sustain),
          });
        }

        // Soaring high string octave doubling on sustained climax notes
        if (isGrand && note.sustain) {
          scheduleVoice(ctx, bus, {
            freq: note.freq * 2,
            startTime: t + 0.06,
            duration: note.duration + 0.45,
            attack: 0.16,
            peakGain: 0.032,
            type: "sine",
            cutoffStart: 2400,
            vibrato: true,
          });
        }
      });
    },
    [scheduleHeartbeatDrum, schedulePluck, scheduleVoice]
  );

  const playSuite = useCallback(
    (ctx, bus) => {
      activeNodesRef.current = [];
      const baseTime = ctx.currentTime + 0.06;

      // Act I: Intimate Verse 1 ("Wise men say...")
      scheduleSection(ctx, bus, baseTime, 0, VERSE_CHORDS, VERSE_MELODY, "verse");

      // Celesta bell echoes answering Act I phrases
      VERSE_ECHOES.forEach((echo) => {
        echo.notes.forEach((freq, idx) => {
          scheduleVoice(ctx, bus, {
            freq,
            startTime: baseTime + echo.time + idx * 0.14,
            duration: 1.25,
            attack: 0.02,
            peakGain: 0.038,
            type: "sine",
            cutoffStart: 2600,
          });
        });
      });

      // Act II: Soaring Bridge ("Like a river flows...")
      scheduleSection(
        ctx,
        bus,
        baseTime,
        0,
        BRIDGE_CHORDS,
        BRIDGE_MELODY,
        "bridge"
      );

      // Brushed cymbal swell lifting right into the Grand Climax!
      scheduleBrushSwell(ctx, bus, baseTime + 31.1, 1.4);

      // Act III: Grand Orchestral Climax ("Take my hand, take my whole life too...")
      scheduleSection(
        ctx,
        bus,
        baseTime,
        32.5,
        VERSE_CHORDS,
        VERSE_MELODY,
        "grand"
      );

      // Celesta echoes in Act III
      VERSE_ECHOES.forEach((echo) => {
        echo.notes.forEach((freq, idx) => {
          scheduleVoice(ctx, bus, {
            freq,
            startTime: baseTime + 32.5 + echo.time + idx * 0.13,
            duration: 1.35,
            attack: 0.02,
            peakGain: 0.048,
            type: "sine",
            cutoffStart: 2800,
          });
        });
      });

      // Sweeping Cmaj9 Harp & Celesta cascade at the finale of the suite
      [523.25, 659.25, 783.99, 987.77, 1046.5, 1174.66, 1318.51, 1567.98].forEach(
        (freq, idx) => {
          schedulePluck(
            ctx,
            bus,
            freq,
            baseTime + 49.4 + idx * 0.16,
            2.4,
            0.052
          );
        }
      );
    },
    [scheduleBrushSwell, schedulePluck, scheduleSection, scheduleVoice]
  );

  const ensureSynthGraph = useCallback(async () => {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtxRef.current) {
      const ctx = new AudioContextClass();

      // Pre-generate gentle white noise buffer for the brushed swell
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseBufferRef.current = noiseBuf;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-15, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(3.2, ctx.currentTime);
      compressor.attack.setValueAtTime(0.01, ctx.currentTime);
      compressor.release.setValueAtTime(0.25, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(0.95, ctx.currentTime);

      // Dreamy stereo hall echo
      const delayL = ctx.createDelay(1.0);
      delayL.delayTime.setValueAtTime(0.28, ctx.currentTime);
      const delayR = ctx.createDelay(1.0);
      delayR.delayTime.setValueAtTime(0.42, ctx.currentTime);

      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.setValueAtTime(1250, ctx.currentTime);

      const feedbackGain = ctx.createGain();
      feedbackGain.gain.setValueAtTime(0.35, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.4, ctx.currentTime);

      dryBus.connect(master);
      dryBus.connect(delayL);
      delayL.connect(delayR);
      delayR.connect(wetFilter);
      wetFilter.connect(feedbackGain);
      feedbackGain.connect(delayL);

      delayL.connect(wetGain);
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
      master.gain.setTargetAtTime(gainLevel, ctx.currentTime, 0.25);

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      playSuite(ctx, bus);
      intervalRef.current = setInterval(() => {
        playSuite(ctx, bus);
      }, SUITE_DURATION_MS);
      return true;
    },
    [clearScheduledNodes, ensureSynthGraph, playSuite]
  );

  // Sync volume/mute updates while playing
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = effectiveGain;
      audioElRef.current.muted = isMuted;
    }
    if (masterGainRef.current && audioCtxRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        synthMasterTarget,
        audioCtxRef.current.currentTime,
        0.15
      );
    }
  }, [effectiveGain, synthMasterTarget, isMuted, isPlaying]);

  // Cleanup on unmount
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
          // Fall through to built-in orchestral arrangement if custom MP3 fails
        }
      }

      const synthGain =
        typeof overrideGain === "number"
          ? Math.min(1.45, overrideGain * 1.5)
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
