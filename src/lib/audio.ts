// Lightweight Web Audio synth for playable aux previews & voice notes — zero external MP3 dependencies.

class PartyAudioEngine {
  private ctx: AudioContext | null = null;
  private loopTimer: number | null = null;
  private currentKey: string | null = null;

  private ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public stop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    this.currentKey = null;
  }

  public getCurrentKey() {
    return this.currentKey;
  }

  public playChime(freq = 523.25) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  public playScanPulse() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((f, i) => {
      const now = ctx.currentTime + i * 0.12;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.42);
    });
  }

  public playTrackLoop(key: string, bpm: number, baseFreq: number) {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.currentKey = key;

    const stepMs = Math.max(180, (60000 / bpm) / 2);
    const scale = [1, 1.189, 1.335, 1.498, 1.782, 2];
    let step = 0;

    const trigger = () => {
      if (this.currentKey !== key || !this.ctx) return;
      const now = this.ctx.currentTime;

      // Soft club kick on even beats
      if (step % 2 === 0) {
        const kick = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(118, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.12);
        kGain.gain.setValueAtTime(0.11, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        kick.connect(kGain);
        kGain.connect(this.ctx.destination);
        kick.start(now);
        kick.stop(now + 0.17);
      }

      // Warm dreamy house synth pluck
      const noteFreq = baseFreq * scale[(step * 2 + (step % 3)) % scale.length];
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = step % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(step % 2 === 0 ? 1100 : 1800, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);

      step += 1;
    };

    trigger();
    this.loopTimer = window.setInterval(trigger, stepMs);
  }

  public playVoicePreview(key: string, baseFreq: number, onEnded?: () => void) {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.currentKey = key;

    const pattern = [1, 1.12, 1.25, 1.0, 1.33, 1.5, 1.25, 1.0];
    let i = 0;

    const tick = () => {
      if (this.currentKey !== key || !this.ctx) return;
      if (i >= pattern.length) {
        this.stop();
        onEnded?.();
        return;
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * pattern[i], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
      i += 1;
    };

    tick();
    this.loopTimer = window.setInterval(tick, 240);
  }
}

export const audioEngine = new PartyAudioEngine();
