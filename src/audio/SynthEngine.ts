import { chiptunePlayer, SoundProfile } from './ChiptunePlayer';
import { SYNCED_MELODIES, SyncedMelody, SyncedNote } from './SyncedMelodies';

export interface KeySoundProfile {
  note: string;
  freq: number;
  wave: OscillatorType;
  filterFreq: number;
  decay: number;
  volume: number;
  type: 'bass' | 'lead' | 'chime' | 'percussion' | 'syntax' | 'kick';
}

export interface SoundProfileInfo {
  id: SoundProfile;
  name: string;
  badge: string;
  description: string;
  iconName: string;
}

// Solo Neo y Arcade, claros y fáciles de entender
export const SOUND_PROFILES: SoundProfileInfo[] = [
  {
    id: 'synthwave',
    name: 'NEO',
    badge: 'SMOOTH',
    description: 'Warm analog synthesizer with spatial reverb and harmonic shimmer.',
    iconName: 'Zap',
  },
  {
    id: 'chiptune',
    name: 'ARCADE',
    badge: 'RETRO',
    description: 'Classic 8-bit chiptune pulse and retro console harmonics.',
    iconName: 'Gamepad2',
  },
];

export const KEY_SOUND_MAP: Record<string, KeySoundProfile> = {
  'a': { note: 'D4', freq: 293.66, wave: 'triangle', filterFreq: 3600, decay: 0.14, volume: 0.78, type: 'lead' },
  'A': { note: 'D5', freq: 587.33, wave: 'triangle', filterFreq: 4600, decay: 0.15, volume: 0.80, type: 'lead' },
  'e': { note: 'E4', freq: 329.63, wave: 'triangle', filterFreq: 3800, decay: 0.14, volume: 0.78, type: 'lead' },
  'E': { note: 'E5', freq: 659.25, wave: 'triangle', filterFreq: 4800, decay: 0.15, volume: 0.80, type: 'lead' },
  'i': { note: 'F4', freq: 349.23, wave: 'triangle', filterFreq: 4000, decay: 0.14, volume: 0.78, type: 'lead' },
  'I': { note: 'F5', freq: 698.46, wave: 'triangle', filterFreq: 5000, decay: 0.15, volume: 0.80, type: 'lead' },
  'o': { note: 'A4', freq: 440.00, wave: 'triangle', filterFreq: 4200, decay: 0.14, volume: 0.78, type: 'lead' },
  'O': { note: 'A5', freq: 880.00, wave: 'triangle', filterFreq: 5200, decay: 0.15, volume: 0.80, type: 'lead' },
  'u': { note: 'C5', freq: 523.25, wave: 'triangle', filterFreq: 4400, decay: 0.14, volume: 0.78, type: 'lead' },
  'U': { note: 'C6', freq: 1046.50, wave: 'triangle', filterFreq: 5400, decay: 0.15, volume: 0.80, type: 'lead' },

  'b': { note: 'G3', freq: 196.00, wave: 'triangle', filterFreq: 2600, decay: 0.13, volume: 0.76, type: 'lead' },
  'c': { note: 'A3', freq: 220.00, wave: 'triangle', filterFreq: 2800, decay: 0.13, volume: 0.76, type: 'lead' },
  'd': { note: 'Bb3', freq: 233.08, wave: 'triangle', filterFreq: 2900, decay: 0.13, volume: 0.76, type: 'lead' },
  'f': { note: 'C4', freq: 261.63, wave: 'triangle', filterFreq: 3100, decay: 0.13, volume: 0.76, type: 'lead' },
  'g': { note: 'F#4', freq: 369.99, wave: 'triangle', filterFreq: 3400, decay: 0.13, volume: 0.76, type: 'lead' },
  'h': { note: 'G4', freq: 392.00, wave: 'triangle', filterFreq: 3600, decay: 0.13, volume: 0.76, type: 'lead' },
  'j': { note: 'Ab4', freq: 415.30, wave: 'triangle', filterFreq: 3800, decay: 0.13, volume: 0.76, type: 'lead' },
  'k': { note: 'Bb4', freq: 466.16, wave: 'triangle', filterFreq: 4000, decay: 0.13, volume: 0.76, type: 'lead' },
  'l': { note: 'B4', freq: 493.88, wave: 'triangle', filterFreq: 4200, decay: 0.13, volume: 0.76, type: 'lead' },
  'm': { note: 'D5', freq: 587.33, wave: 'triangle', filterFreq: 4400, decay: 0.13, volume: 0.76, type: 'lead' },
  'n': { note: 'Eb5', freq: 622.25, wave: 'triangle', filterFreq: 4600, decay: 0.13, volume: 0.76, type: 'lead' },
  'p': { note: 'G5', freq: 783.99, wave: 'triangle', filterFreq: 4800, decay: 0.13, volume: 0.76, type: 'lead' },
  'q': { note: 'Ab5', freq: 830.61, wave: 'triangle', filterFreq: 5000, decay: 0.13, volume: 0.76, type: 'lead' },
  'r': { note: 'Bb5', freq: 932.33, wave: 'triangle', filterFreq: 5200, decay: 0.13, volume: 0.76, type: 'lead' },
  's': { note: 'B5', freq: 987.77, wave: 'triangle', filterFreq: 5400, decay: 0.13, volume: 0.76, type: 'lead' },
  't': { note: 'D6', freq: 1174.66, wave: 'sine', filterFreq: 5800, decay: 0.12, volume: 0.75, type: 'lead' },
  'v': { note: 'E6', freq: 1318.51, wave: 'sine', filterFreq: 6000, decay: 0.12, volume: 0.75, type: 'lead' },
  'w': { note: 'F6', freq: 1396.91, wave: 'sine', filterFreq: 6200, decay: 0.12, volume: 0.75, type: 'lead' },
  'x': { note: 'G6', freq: 1567.98, wave: 'sine', filterFreq: 6400, decay: 0.12, volume: 0.74, type: 'lead' },
  'y': { note: 'A6', freq: 1760.00, wave: 'sine', filterFreq: 6600, decay: 0.12, volume: 0.74, type: 'lead' },
  'z': { note: 'B6', freq: 1975.53, wave: 'sine', filterFreq: 6800, decay: 0.12, volume: 0.74, type: 'lead' },

  '0': { note: 'D3', freq: 146.83, wave: 'triangle', filterFreq: 1600, decay: 0.14, volume: 0.78, type: 'lead' },
  '1': { note: 'E3', freq: 164.81, wave: 'triangle', filterFreq: 1700, decay: 0.14, volume: 0.78, type: 'lead' },
  '2': { note: 'F3', freq: 174.61, wave: 'triangle', filterFreq: 1800, decay: 0.14, volume: 0.78, type: 'lead' },
  '3': { note: 'G3', freq: 196.00, wave: 'triangle', filterFreq: 1900, decay: 0.14, volume: 0.78, type: 'lead' },
  '4': { note: 'A3', freq: 220.00, wave: 'triangle', filterFreq: 2000, decay: 0.14, volume: 0.78, type: 'lead' },
  '5': { note: 'Bb3', freq: 233.08, wave: 'triangle', filterFreq: 2100, decay: 0.14, volume: 0.78, type: 'lead' },
  '6': { note: 'C4', freq: 261.63, wave: 'triangle', filterFreq: 2200, decay: 0.14, volume: 0.78, type: 'lead' },
  '7': { note: 'D4', freq: 293.66, wave: 'triangle', filterFreq: 2300, decay: 0.14, volume: 0.78, type: 'lead' },
  '8': { note: 'E4', freq: 329.63, wave: 'triangle', filterFreq: 2400, decay: 0.14, volume: 0.78, type: 'lead' },
  '9': { note: 'F4', freq: 349.23, wave: 'triangle', filterFreq: 2500, decay: 0.14, volume: 0.78, type: 'lead' },

  ' ': { note: 'PULSE-C4', freq: 261.63, wave: 'sine', filterFreq: 1200, decay: 0.12, volume: 0.72, type: 'chime' },
  '\n': { note: 'ENTER-CHORD', freq: 440.00, wave: 'triangle', filterFreq: 5200, decay: 0.2, volume: 0.84, type: 'chime' },

  '(': { note: 'F#5', freq: 739.99, wave: 'sine', filterFreq: 5500, decay: 0.12, volume: 0.78, type: 'syntax' },
  ')': { note: 'A5', freq: 880.00, wave: 'sine', filterFreq: 5800, decay: 0.12, volume: 0.78, type: 'syntax' },
  '{': { note: 'D6', freq: 1174.66, wave: 'triangle', filterFreq: 6200, decay: 0.12, volume: 0.78, type: 'syntax' },
  '}': { note: 'F#6', freq: 1479.98, wave: 'triangle', filterFreq: 6600, decay: 0.12, volume: 0.78, type: 'syntax' },
  '[': { note: 'E5', freq: 659.25, wave: 'triangle', filterFreq: 5200, decay: 0.12, volume: 0.76, type: 'syntax' },
  ']': { note: 'G5', freq: 783.99, wave: 'triangle', filterFreq: 5500, decay: 0.12, volume: 0.76, type: 'syntax' },
  '"': { note: 'E6', freq: 1318.51, wave: 'sine', filterFreq: 7000, decay: 0.14, volume: 0.80, type: 'chime' },
  "'": { note: 'C#6', freq: 1108.73, wave: 'sine', filterFreq: 6800, decay: 0.14, volume: 0.80, type: 'chime' },
  ';': { note: 'C6', freq: 1046.50, wave: 'triangle', filterFreq: 6500, decay: 0.1, volume: 0.76, type: 'percussion' },
  ':': { note: 'C6', freq: 1046.50, wave: 'sine', filterFreq: 6400, decay: 0.11, volume: 0.78, type: 'syntax' },
  '=': { note: 'D5+A5', freq: 587.33, wave: 'triangle', filterFreq: 5200, decay: 0.12, volume: 0.78, type: 'syntax' },
  '+': { note: 'F5', freq: 698.46, wave: 'triangle', filterFreq: 5000, decay: 0.12, volume: 0.78, type: 'syntax' },
  '-': { note: 'Eb4', freq: 311.13, wave: 'triangle', filterFreq: 3600, decay: 0.12, volume: 0.76, type: 'syntax' },
  '*': { note: 'G#5', freq: 830.61, wave: 'sine', filterFreq: 5600, decay: 0.12, volume: 0.78, type: 'syntax' },
  '/': { note: 'Bb5', freq: 932.33, wave: 'triangle', filterFreq: 5400, decay: 0.12, volume: 0.76, type: 'syntax' },
  '<': { note: 'D5', freq: 587.33, wave: 'triangle', filterFreq: 4400, decay: 0.12, volume: 0.76, type: 'syntax' },
  '>': { note: 'E5', freq: 659.25, wave: 'triangle', filterFreq: 4600, decay: 0.12, volume: 0.76, type: 'syntax' },
  '.': { note: 'A6', freq: 1760.00, wave: 'sine', filterFreq: 7500, decay: 0.09, volume: 0.74, type: 'percussion' },
  ',': { note: 'F6', freq: 1396.91, wave: 'sine', filterFreq: 7000, decay: 0.09, volume: 0.74, type: 'percussion' },
  '!': { note: 'D6', freq: 1174.66, wave: 'triangle', filterFreq: 6500, decay: 0.13, volume: 0.80, type: 'syntax' },
  '¡': { note: 'D6', freq: 1174.66, wave: 'triangle', filterFreq: 6600, decay: 0.13, volume: 0.80, type: 'syntax' },
  '¿': { note: 'C6', freq: 1046.50, wave: 'triangle', filterFreq: 6400, decay: 0.13, volume: 0.80, type: 'syntax' },
  '#': { note: 'G4', freq: 392.00, wave: 'triangle', filterFreq: 4000, decay: 0.12, volume: 0.76, type: 'syntax' },
  '_': { note: 'F3', freq: 174.61, wave: 'triangle', filterFreq: 1800, decay: 0.13, volume: 0.76, type: 'lead' },
};

export class SynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private keyGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private reverbGain: GainNode | null = null;

  private isMuted: boolean = false;
  private clickNoiseBuffer: AudioBuffer | null = null;
  private soundProfile: SoundProfile = 'synthwave';
  private currentMelody: SyncedMelody = SYNCED_MELODIES[0];
  // Activo por defecto para que cada tecla avance la melodía al ritmo del código (estilo Rock Band)
  private melodyMode: boolean = true;
  private lastStrokeTime: number = 0;

  constructor() {}

  public getSoundProfiles(): SoundProfileInfo[] {
    return SOUND_PROFILES;
  }

  public getSoundProfile(): SoundProfile {
    return this.soundProfile;
  }

  public setSoundProfile(profile: SoundProfile) {
    this.soundProfile = profile;
    chiptunePlayer.setSoundProfile(profile);
  }

  public getMelodies(): SyncedMelody[] {
    return SYNCED_MELODIES;
  }

  public getCurrentMelody(): SyncedMelody {
    return this.currentMelody;
  }

  public setMelody(melodyId: string): SyncedMelody {
    const found = SYNCED_MELODIES.find((m) => m.id === melodyId);
    if (found) {
      this.currentMelody = found;
    }
    return this.currentMelody;
  }

  public setMelodyMode(enabled: boolean) {
    this.melodyMode = enabled;
  }

  public isMelodyMode(): boolean {
    return this.melodyMode;
  }

  public init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioContextClass();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.38, this.ctx.currentTime);

    this.keyGain = this.ctx.createGain();
    this.keyGain.gain.setValueAtTime(0.88, this.ctx.currentTime);

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 512;
    this.analyser.smoothingTimeConstant = 0.85;

    this.delayNode = this.ctx.createDelay();
    this.delayNode.delayTime.setValueAtTime(0.24, this.ctx.currentTime);

    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.setValueAtTime(0.28, this.ctx.currentTime);

    const delayDamp = this.ctx.createBiquadFilter();
    delayDamp.type = 'lowpass';
    delayDamp.frequency.setValueAtTime(3200, this.ctx.currentTime);

    this.delayNode.connect(delayDamp);
    delayDamp.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delayNode);
    this.delayNode.connect(this.masterGain);

    this.reverbNode = this.createReverbBuffer(this.ctx);
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.setValueAtTime(0.28, this.ctx.currentTime);

    this.reverbNode.connect(this.reverbGain);
    this.reverbGain.connect(this.masterGain);

    this.masterGain.connect(this.analyser);
    this.keyGain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    this.createClickNoiseBuffer();

    chiptunePlayer.init(this.ctx, this.masterGain);
    chiptunePlayer.setSoundProfile(this.soundProfile);
    // Nota: Se eliminó el drone continuo de bajo para que nunca quede un zumbido de fondo.
  }

  private createClickNoiseBuffer() {
    if (!this.ctx) return;
    const length = Math.floor(this.ctx.sampleRate * 0.018);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.2));
    }
    this.clickNoiseBuffer = buffer;
  }

  private createReverbBuffer(ctx: AudioContext): ConvolverNode {
    const convolver = ctx.createConvolver();
    const rate = ctx.sampleRate;
    const duration = 1.4;
    const decay = 2.4;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const factor = Math.pow(1 - i / length, decay);
      left[i] = (Math.random() * 2 - 1) * factor;
      right[i] = (Math.random() * 2 - 1) * factor;
    }
    convolver.buffer = impulse;
    return convolver;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    chiptunePlayer.setMuted(muted);
    if (this.masterGain && this.keyGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.38, this.ctx.currentTime, 0.05);
      this.keyGain.gain.setTargetAtTime(muted ? 0 : 0.88, this.ctx.currentTime, 0.05);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  private connectSends(node: AudioNode, combo: number) {
    if (this.reverbNode && this.soundProfile !== 'chiptune') {
      node.connect(this.reverbNode);
    }
    if (this.delayNode && this.soundProfile !== 'chiptune' && combo >= 5) {
      node.connect(this.delayNode);
    }
  }

  /**
   * Cada tecla hace avanzar la melodía sincronizada con el ritmo y mejora su brillo/riqueza
   * entre más rápido teclees y mayor sea el BPM elegido.
   */
  public playSyncedKeySound(stepIndex: number, combo: number = 0, char: string = ''): SyncedNote {
    if (!this.ctx || this.isMuted) this.init();
    if (!this.ctx || !this.keyGain) {
      return { note: 'D4', freq: 293.66, type: 'lead' };
    }

    const nowMs = performance.now();
    const deltaMs = this.lastStrokeTime > 0 ? nowMs - this.lastStrokeTime : 260;
    this.lastStrokeTime = nowMs;

    // Factor de fluidez (0 a 1): sube cuando tecleas rápido y seguido
    const typingSpeedFactor = Math.max(0, Math.min(1, (320 - deltaMs) / 240));

    chiptunePlayer.setCombo(combo);
    chiptunePlayer.resumeBeat();

    if (this.melodyMode) {
      return this.playMelodyStep(stepIndex, combo, typingSpeedFactor);
    }

    const now = this.ctx.currentTime;
    const profile = KEY_SOUND_MAP[char] || {
      note: 'D4',
      freq: 293.66,
      wave: 'triangle',
      filterFreq: 4000,
      decay: 0.13,
      volume: 0.76,
      type: 'lead',
    };

    this.playInstrumentNote(profile.freq, profile.decay + 0.12, combo, typingSpeedFactor);
    return { note: profile.note, freq: profile.freq, type: 'lead' };
  }

  public playKeySound(char: string, combo: number = 0) {
    return this.playSyncedKeySound(0, combo, char);
  }

  private playMelodyStep(stepIndex: number, combo: number, speedFactor: number): SyncedNote {
    if (!this.ctx || !this.keyGain) {
      return this.currentMelody.notes[0];
    }

    const bpm = chiptunePlayer.getBpm();
    // El BPM modifica qué melodía/variación se toca y su registro tonal
    const melodyPool = SYNCED_MELODIES;
    const bpmMelodyIndex =
      bpm >= 140 ? 3 : bpm >= 122 ? 2 : bpm >= 100 ? 0 : 1;
    const activeSong = melodyPool[bpmMelodyIndex] || this.currentMelody;

    const notes = activeSong.notes;
    const noteObj = notes[stepIndex % notes.length];

    // Variación de afinación sutil según el BPM (más agudo y energético a mayor BPM)
    const bpmPitchScale = 1 + (bpm - 110) * 0.0022;
    const freq = noteObj.freq * bpmPitchScale;

    this.playInstrumentNote(freq, 0.28 + speedFactor * 0.12, combo, speedFactor);
    return { ...noteObj, freq };
  }

  private playInstrumentNote(
    freq: number,
    duration: number,
    combo: number,
    speedFactor: number = 0.5
  ) {
    if (!this.ctx || !this.keyGain) return;
    const now = this.ctx.currentTime;
    const energy = Math.min(1, combo / 20 * 0.6 + speedFactor * 0.4);

    if (this.soundProfile === 'chiptune') {
      // ARCADE 8-BIT: Onda cuadrada limpia + armonía de octava cuando tecleas rápido
      const osc = this.ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.22 + energy * 0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.keyGain);
      osc.start(now);
      osc.stop(now + duration + 0.03);

      // Si vas rápido (>55%), agrega brillo armónico en quinta/octava
      if (speedFactor > 0.55) {
        const harmOsc = this.ctx.createOscillator();
        harmOsc.type = 'triangle';
        harmOsc.frequency.setValueAtTime(freq * 1.5, now);

        const harmGain = this.ctx.createGain();
        harmGain.gain.setValueAtTime(0.12 * speedFactor, now);
        harmGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.85);

        harmOsc.connect(harmGain);
        harmGain.connect(this.keyGain);
        harmOsc.start(now);
        harmOsc.stop(now + duration);
      }
    } else {
      // NEO: Sintetizador moderno brillante que abre su filtro y suma armónicos al ir más rápido
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, now);
      osc1.detune.setValueAtTime(6 + speedFactor * 6, now);

      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq, now);
      osc2.detune.setValueAtTime(-6 - speedFactor * 6, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      const cutoff = 2200 + energy * 3400;
      filter.frequency.setValueAtTime(cutoff * 1.4, now);
      filter.frequency.exponentialRampToValueAtTime(cutoff * 0.55, now + duration);
      filter.Q.setValueAtTime(2.5 + speedFactor * 2, now);

      const gain = this.ctx.createGain();
      const vol = 0.24 + energy * 0.14;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.15);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.keyGain);
      this.connectSends(gain, combo);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration * 1.2);
      osc2.stop(now + duration * 1.2);

      // Capa armónica extra al teclear rápido (sensación de plenitud musical)
      if (speedFactor > 0.5) {
        const shimmer = this.ctx.createOscillator();
        shimmer.type = 'sine';
        shimmer.frequency.setValueAtTime(freq * 2, now);

        const shimmerGain = this.ctx.createGain();
        shimmerGain.gain.setValueAtTime(0.1 * speedFactor, now);
        shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        shimmer.connect(shimmerGain);
        shimmerGain.connect(this.keyGain);
        shimmer.start(now);
        shimmer.stop(now + duration + 0.02);
      }
    }
  }

  public playGlitchDistortion() {
    if (!this.ctx || this.isMuted) this.init();
    if (!this.ctx || !this.keyGain) return;

    chiptunePlayer.setCombo(0);
    chiptunePlayer.triggerTapeStop();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.18);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.keyGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playVictoryFanfare() {
    if (!this.ctx || this.isMuted) this.init();
    if (!this.ctx || !this.keyGain) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.keyGain) return;
      const start = this.ctx.currentTime + idx * 0.09;
      const osc = this.ctx.createOscillator();
      osc.type = this.soundProfile === 'chiptune' ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.25, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);

      osc.connect(gain);
      gain.connect(this.keyGain);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }
}

export const synthEngine = new SynthEngine();