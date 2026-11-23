import { ChiptuneTrack, CHIPTUNE_TRACKS, NOTE_FREQS } from './ChiptuneTracks';

export type BeatStatusCallback = (isBroken: boolean) => void;
export type SoundProfile = 'synthwave' | 'piano' | 'edm' | 'chiptune';

export class ChiptunePlayer {
  private ctx: AudioContext | null = null;
  private outputNode: AudioNode | null = null;
  private bgmGain: GainNode | null = null;

  // Un solo ritmo base limpio por defecto (Cyber Synthwave)
  private currentTrack: ChiptuneTrack =
    CHIPTUNE_TRACKS.find((t) => t.id === 'cyber-synthwave') || CHIPTUNE_TRACKS[0];
  private customBpm: number = 110;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.28;
  private isBeatCut: boolean = false;
  private soundProfile: SoundProfile = 'synthwave';

  private currentStep: number = 0;
  private nextStepTime: number = 0;
  private timerId: number | null = null;
  private combo: number = 0;

  // Soporte para canción MP3/WAV propia
  private customAudioBuffer: AudioBuffer | null = null;
  private customAudioSource: AudioBufferSourceNode | null = null;
  private customAudioStartTime: number = 0;
  private customAudioPauseOffset: number = 0;
  private customAudioName: string | null = null;
  private isCustomAudioActive: boolean = false;

  private beatStatusListeners: Set<BeatStatusCallback> = new Set();
  private beatListeners: Array<(beatIndex: number, bpm: number) => void> = [];
  private noiseBuffer: AudioBuffer | null = null;

  constructor() {}

  public init(ctx: AudioContext, destination: AudioNode) {
    this.ctx = ctx;
    this.outputNode = destination;

    if (!this.bgmGain) {
      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.bgmGain.connect(this.outputNode);
    }

    this.createNoiseBuffer();
  }

  private createNoiseBuffer() {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  public subscribeBeatStatus(cb: BeatStatusCallback): () => void {
    this.beatStatusListeners.add(cb);
    cb(this.isBeatCut);
    return () => this.beatStatusListeners.delete(cb);
  }

  public subscribeBeat(listener: (beatIndex: number, bpm: number) => void): () => void {
    this.beatListeners.push(listener);
    return () => {
      this.beatListeners = this.beatListeners.filter((l) => l !== listener);
    };
  }

  public setSoundProfile(profile: SoundProfile) {
    this.soundProfile = profile;
  }

  public getSoundProfile(): SoundProfile {
    return this.soundProfile;
  }

  public setBpm(bpm: number) {
    this.customBpm = Math.max(75, Math.min(175, bpm));
    if (this.customAudioSource && this.ctx) {
      // Ajusta ligeramente la velocidad de reproducción del MP3 si cambia el BPM
      const rate = Math.max(0.8, Math.min(1.3, this.customBpm / 110));
      this.customAudioSource.playbackRate.setTargetAtTime(rate, this.ctx.currentTime, 0.08);
    }
  }

  public getBpm(): number {
    return this.customBpm;
  }

  private notifyBeatStatus() {
    this.beatStatusListeners.forEach((cb) => cb(this.isBeatCut));
  }

  public getTracks(): ChiptuneTrack[] {
    return [this.currentTrack];
  }

  public getCurrentTrack(): ChiptuneTrack {
    return { ...this.currentTrack, bpm: this.customBpm };
  }

  public isCustomActive(): boolean {
    return this.isCustomAudioActive;
  }

  public getCustomAudioName(): string | null {
    return this.customAudioName;
  }

  public useDefaultBeat() {
    this.isCustomAudioActive = false;
    this.stopCustomSource();
    this.currentStep = 0;
    if (this.ctx) {
      this.nextStepTime = this.ctx.currentTime + 0.05;
    }
    if (this.isPlaying && this.ctx) {
      this.scheduler();
    }
  }

  public setTrack(trackId: string) {
    this.isCustomAudioActive = false;
    this.stopCustomSource();

    const found = CHIPTUNE_TRACKS.find((t) => t.id === trackId);
    if (found) {
      this.currentTrack = found;
      this.currentStep = 0;
      if (this.ctx) {
        this.nextStepTime = this.ctx.currentTime + 0.05;
      }
    }
  }

  public async loadCustomAudio(file: File): Promise<string> {
    if (!this.ctx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      if (!this.bgmGain) {
        this.bgmGain = this.ctx.createGain();
        this.bgmGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.bgmGain.connect(this.ctx.destination);
      }
    }

    const arrayBuffer = await file.arrayBuffer();
    const audioBuffer = await this.ctx.decodeAudioData(arrayBuffer);
    this.customAudioBuffer = audioBuffer;
    this.customAudioName = file.name.replace(/\.[^/.]+$/, '');
    this.isCustomAudioActive = true;
    this.customAudioPauseOffset = 0;

    if (this.isPlaying) {
      this.stop();
      this.start();
    }

    return this.customAudioName;
  }

  public setCombo(combo: number) {
    this.combo = combo;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.bgmGain && this.ctx && !this.isMuted && !this.isBeatCut) {
      this.bgmGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.bgmGain && this.ctx) {
      const target = muted || this.isBeatCut ? 0 : this.volume;
      this.bgmGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public isBeatBroken(): boolean {
    return this.isBeatCut;
  }

  public start() {
    if (!this.ctx || !this.bgmGain) return;
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.isBeatCut = false;
    this.notifyBeatStatus();

    this.bgmGain.gain.setTargetAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime, 0.05);

    if (this.isCustomAudioActive && this.customAudioBuffer) {
      this.playCustomSource(this.customAudioPauseOffset);
    } else {
      this.currentStep = 0;
      this.nextStepTime = this.ctx.currentTime + 0.1;
      this.scheduler();
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.stopCustomSource();
  }

  public togglePlay(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  private playCustomSource(offsetSeconds = 0) {
    if (!this.ctx || !this.bgmGain || !this.customAudioBuffer) return;
    this.stopCustomSource();

    const source = this.ctx.createBufferSource();
    source.buffer = this.customAudioBuffer;
    source.loop = true;
    source.playbackRate.value = Math.max(0.8, Math.min(1.3, this.customBpm / 110));
    source.connect(this.bgmGain);

    const safeOffset = offsetSeconds % this.customAudioBuffer.duration;
    source.start(0, safeOffset);
    this.customAudioStartTime = this.ctx.currentTime - safeOffset;
    this.customAudioSource = source;
  }

  private stopCustomSource() {
    if (this.customAudioSource) {
      try {
        this.customAudioSource.stop();
        this.customAudioSource.disconnect();
      } catch {
        // ignore
      }
      this.customAudioSource = null;
    }
  }

  public triggerTapeStop() {
    if (!this.ctx || !this.bgmGain) return;
    this.isBeatCut = true;
    this.notifyBeatStatus();

    const now = this.ctx.currentTime;

    this.bgmGain.gain.cancelScheduledValues(now);
    this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value, now);
    this.bgmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    if (this.isCustomAudioActive && this.customAudioSource) {
      if (this.customAudioBuffer) {
        this.customAudioPauseOffset =
          (now - this.customAudioStartTime) % this.customAudioBuffer.duration;
      }
      this.stopCustomSource();
    }

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.2);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(120, now + 0.2);

    const tapeGain = this.ctx.createGain();
    tapeGain.gain.setValueAtTime(0.28, now);
    tapeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(filter);
    filter.connect(tapeGain);
    if (this.outputNode) {
      tapeGain.connect(this.outputNode);
    }

    osc.start(now);
    osc.stop(now + 0.22);
  }

  public resumeBeat() {
    if (!this.ctx || !this.bgmGain) return;

    if (!this.isPlaying) {
      this.start();
      return;
    }

    if (this.isBeatCut) {
      this.isBeatCut = false;
      this.notifyBeatStatus();

      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(0.001, now);
      this.bgmGain.gain.linearRampToValueAtTime(this.isMuted ? 0 : this.volume, now + 0.05);

      if (this.isCustomAudioActive && this.customAudioBuffer) {
        this.playCustomSource(this.customAudioPauseOffset);
      } else {
        this.playDrum('K', now);
      }
    }
  }

  public triggerGlitch() {
    this.triggerTapeStop();
  }

  private scheduler = () => {
    if (!this.isPlaying || !this.ctx || this.isCustomAudioActive) return;

    const lookahead = 0.1;
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      if (!this.isBeatCut) {
        this.playStep(this.currentStep, this.nextStepTime);
      }
      this.advanceStep();
    }

    this.timerId = window.setTimeout(this.scheduler, 25);
  };

  private advanceStep() {
    const secondsPerBeat = 60.0 / this.customBpm;
    const stepDuration = secondsPerBeat / 4;
    this.nextStepTime += stepDuration;
    this.currentStep = (this.currentStep + 1) % this.currentTrack.drums.length;
  }

  private playStep(step: number, time: number) {
    if (!this.ctx || !this.bgmGain || this.isBeatCut) return;

    const track = this.currentTrack;
    const secondsPerBeat = 60.0 / this.customBpm;
    const stepDuration = secondsPerBeat / 4;

    if (step % 4 === 0 && this.beatListeners.length > 0) {
      const beatNum = Math.floor(step / 4) % 4;
      const delayMs = Math.max(0, (time - this.ctx.currentTime) * 1000);
      window.setTimeout(() => {
        if (this.isPlaying && !this.isBeatCut) {
          this.beatListeners.forEach((l) => l(beatNum, this.customBpm));
        }
      }, delayMs);
    }

    // 1. Percusión rítmica limpia para marcar el compás (SIN bajo continuo)
    const drumToken = track.drums[step % track.drums.length];
    if (drumToken && drumToken !== '-') {
      this.playDrum(drumToken, time);
    }

    // 2. Arpegio suave de acompañamiento que evoluciona con el BPM y el combo
    if (this.combo >= 8) {
      const arpNote = track.arp[step % track.arp.length];
      if (arpNote && arpNote !== '-') {
        this.playArpNote(arpNote, time, stepDuration * 0.55);
      }
    }
  }

  private playArpNote(note: string, time: number, duration: number) {
    if (!this.ctx || !this.bgmGain) return;
    const baseFreq = NOTE_FREQS[note];
    if (!baseFreq) return;

    // A mayor BPM, el arpegio sube una octava para sonar más brillante
    const bpmTranspose = this.customBpm >= 135 ? 2 : this.customBpm <= 90 ? 0.5 : 1;
    const freq = baseFreq * bpmTranspose;

    const osc = this.ctx.createOscillator();
    osc.type = this.soundProfile === 'chiptune' ? 'square' : 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.08, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.bgmGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  private playDrum(token: string, time: number) {
    if (!this.ctx || !this.bgmGain) return;
    const isHiFi = this.soundProfile !== 'chiptune';

    if (token === 'K') {
      const osc = this.ctx.createOscillator();
      osc.type = isHiFi ? 'sine' : 'square';
      osc.frequency.setValueAtTime(isHiFi ? 135 : 130, time);
      osc.frequency.exponentialRampToValueAtTime(48, time + 0.07);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);

      osc.connect(gain);
      gain.connect(this.bgmGain);

      osc.start(time);
      osc.stop(time + 0.1);
    } else if (token === 'S') {
      if (!this.noiseBuffer) return;
      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1700, time);
      filter.Q.setValueAtTime(3.5, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.26, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

      noiseSource.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmGain);

      noiseSource.start(time);
      noiseSource.stop(time + 0.14);
    } else if (token === 'H') {
      if (!this.noiseBuffer) return;
      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(8000, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.09, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.035);

      noiseSource.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmGain);

      noiseSource.start(time);
      noiseSource.stop(time + 0.04);
    }
  }
}

export const chiptunePlayer = new ChiptunePlayer();