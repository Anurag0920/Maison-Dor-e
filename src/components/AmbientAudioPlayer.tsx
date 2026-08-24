import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Coffee } from 'lucide-react';

export const AmbientAudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isSetupRef = useRef(false);

  const initCozyAudio = () => {
    if (isSetupRef.current && audioCtxRef.current) {
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // 1. Warm Vinyl / Atmosphere Crackle & Pink Noise
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      // Filter noise to sound like gentle distant café warmth
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(320, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.35, ctx.currentTime);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      noise.start();

      // 2. Warm harmonic Rhodes/Acoustic chords (gentle arpeggiation Cmaj9 - Fmaj7)
      const freqs = [130.81, 164.81, 196.00, 246.94, 293.66, 329.63]; // C3, E3, G3, B3, D4, E4
      
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Gentle tremolo
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.2 + idx * 0.05, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.015, ctx.currentTime);
        lfo.connect(lfoGain);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(0.04 / (idx + 1), ctx.currentTime);
        lfoGain.connect(oscGain.gain);

        osc.connect(oscGain);
        oscGain.connect(masterGain);

        osc.start();
        lfo.start();
      });

      isSetupRef.current = true;
    } catch (e) {
      console.warn('Web Audio could not be initialized:', e);
    }
  };

  const toggleSound = () => {
    if (!isPlaying) {
      initCozyAudio();
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0.12, audioCtxRef.current.currentTime, 0.4);
      }
      setIsPlaying(true);
    } else {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.3);
      }
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      id="ambient-sound-toggle-btn"
      onClick={toggleSound}
      className={`fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs tracking-wider uppercase font-medium transition-all duration-300 shadow-lg border backdrop-blur-md ${
        isPlaying
          ? 'bg-[#2E2018] text-[#F4E6D2] border-[#D4A373]/60 shadow-[#2E2018]/30 scale-105 ring-2 ring-[#D4A373]/30'
          : 'bg-[#FAF7F2]/90 text-[#5C4533] border-[#E0D2C0] hover:bg-[#F3EDE2] hover:text-[#2E2018] shadow-black/5'
      }`}
      title={isPlaying ? 'Mute Café Ambience' : 'Play Cozy Café Soundscape'}
      aria-label={isPlaying ? 'Mute cozy soundscape' : 'Enable cozy café ambient audio'}
    >
      {isPlaying ? (
        <>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A373] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4A373]"></span>
          </span>
          <Volume2 className="w-4 h-4 text-[#D4A373]" />
          <span className="hidden sm:inline font-serif-luxury tracking-normal text-sm normal-case italic">
            Cozy Ambience On
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-[#8C7A6B]" />
          <span className="hidden sm:inline">Café Ambience</span>
        </>
      )}
    </button>
  );
};
