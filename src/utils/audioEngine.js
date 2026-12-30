class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.stepInterval = null;
    this.htmlAudio = null;
    this.volume = 0.7;
    this.isMuted = false;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume * 0.16;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playNote(freq, durationSec) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  play(track, startTime = 0) {
    this.stop();
    if (!track) return;

    if (track.audioUrl) {
      this.htmlAudio = new Audio(track.audioUrl);
      this.htmlAudio.currentTime = startTime;
      this.htmlAudio.volume = this.isMuted ? 0 : this.volume;
      this.htmlAudio.play().catch(() => {});
      return;
    }

    this.ensureContext();
    const freqs = track.chordFreqs || [261.63, 329.63, 392.0, 493.88];
    const beatMs = Math.round((60 / (track.bpm || 96)) * 1000);
    this.stepIndex = Math.floor(startTime) % freqs.length;

    const triggerBeat = () => {
      const root = freqs[0] / 2;
      const melody = freqs[this.stepIndex % freqs.length];
      this.playNote(melody, (beatMs / 1000) * 0.9);
      if (this.stepIndex % 2 === 0) {
        this.playNote(root, (beatMs / 1000) * 1.4);
      }
      this.stepIndex += 1;
    };

    triggerBeat();
    this.stepInterval = setInterval(triggerBeat, beatMs);
  }

  seek(seconds) {
    if (this.htmlAudio) {
      this.htmlAudio.currentTime = seconds;
    }
  }

  setVolume(vol, muted = false) {
    this.volume = vol;
    this.isMuted = muted;
    const effective = muted ? 0 : vol;
    if (this.htmlAudio) {
      this.htmlAudio.volume = effective;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        effective * 0.16,
        this.ctx.currentTime,
        0.03
      );
    }
  }

  stop() {
    if (this.stepInterval) {
      clearInterval(this.stepInterval);
      this.stepInterval = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
  }
}

export const audioEngine = new AudioEngine();
