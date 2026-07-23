// Web Audio API Synthesizer for Relaxing Ambient Prescriptions

import { MusicPresetType } from '../types';

let audioCtx: AudioContext | null = null;
let activeInterval: number | null = null;
let masterGain: GainNode | null = null;
let currentPreset: MusicPresetType | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Pentatonic / Lydian scale frequencies for soothing harmonic feel
const SCALES = {
  piano: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25], // C Major pentatonic
  guitar: [196.00, 246.94, 293.66, 329.63, 392.00, 440.00, 493.88], // G Major warm arpeggiated
  musicbox: [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66], // High bright crystal bell
  flute: [349.23, 392.00, 440.00, 523.25, 587.33, 698.46, 783.99], // F Lydian airy
};

function playNote(freq: number, type: OscillatorType, duration: number, attack: number, decay: number, volume = 0.15) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Envelope
    const now = ctx.currentTime;
    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + attack);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);

    // Soft Filter for warmth
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 3, now);

    osc.connect(filter);
    filter.connect(noteGain);

    if (masterGain) {
      noteGain.connect(masterGain);
    } else {
      noteGain.connect(ctx.destination);
    }

    osc.start(now);
    osc.stop(now + attack + decay + 0.1);
  } catch (err) {
    console.error("Audio synth note error:", err);
  }
}

export function startMusicPreset(preset: MusicPresetType) {
  stopMusicPreset();
  const ctx = getAudioContext();
  currentPreset = preset;

  masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.2, ctx.currentTime);
  masterGain.connect(ctx.destination);

  let step = 0;
  const freqs = SCALES[preset] || SCALES.piano;

  let oscType: OscillatorType = 'sine';
  let attack = 0.1;
  let decay = 1.8;
  let intervalMs = 600;

  if (preset === 'guitar') {
    oscType = 'triangle';
    attack = 0.05;
    decay = 1.5;
    intervalMs = 450;
  } else if (preset === 'musicbox') {
    oscType = 'sine';
    attack = 0.02;
    decay = 2.2;
    intervalMs = 700;
  } else if (preset === 'flute') {
    oscType = 'sine';
    attack = 0.3;
    decay = 2.0;
    intervalMs = 900;
  } else { // piano
    oscType = 'triangle';
    attack = 0.08;
    decay = 2.5;
    intervalMs = 800;
  }

  // Play initial soft chord
  playNote(freqs[0], oscType, 3, 0.5, 3.0, 0.1);
  playNote(freqs[2], oscType, 3, 0.5, 3.0, 0.08);

  activeInterval = window.setInterval(() => {
    // Generate gentle arpeggio pattern
    const randIndex = Math.floor(Math.random() * freqs.length);
    const primaryFreq = freqs[randIndex];
    playNote(primaryFreq, oscType, decay, attack, decay, 0.12);

    // Occasional gentle bass or harmony note
    if (step % 4 === 0) {
      const bassFreq = freqs[0] / 2;
      playNote(bassFreq, 'sine', 3, 0.2, 3.0, 0.1);
    }

    step++;
  }, intervalMs);
}

export function stopMusicPreset() {
  if (activeInterval !== null) {
    clearInterval(activeInterval);
    activeInterval = null;
  }
  if (masterGain && audioCtx) {
    try {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
    } catch {
      // Ignore
    }
  }
  currentPreset = null;
}

export function isAudioPlaying(): boolean {
  return activeInterval !== null;
}

export function getCurrentPreset(): MusicPresetType | null {
  return currentPreset;
}
