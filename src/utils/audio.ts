/**
 * Audio Synthesizer for Authentic Indian Bus Horn
 * Uses Web Audio API to construct a double-burst dual-tone pressure horn ("PON PON").
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays a short, realistic 2-burst pressure horn sound "PON - PON"
 */
export function playBusHornSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // We play two quick horn blasts: "PON ... PON"
    const blasts = [0, 0.22];

    blasts.forEach((delay) => {
      const startTime = now + delay;
      const duration = 0.16; // 160ms blast

      // Primary tone 1: 420 Hz (A4/A#4 region)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(415, startTime);
      osc1.frequency.exponentialRampToValueAtTime(425, startTime + duration);

      // Primary tone 2: 520 Hz (approx major third / fourth interval characteristic of bus pressure horn)
      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(520, startTime);
      osc2.frequency.exponentialRampToValueAtTime(530, startTime + duration);

      // Sub-harmonic for body
      const oscSub = ctx.createOscillator();
      oscSub.type = 'triangle';
      oscSub.frequency.setValueAtTime(210, startTime);

      // Filter to shape tone (bandpass around 1200Hz for metallic brass feel)
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100, startTime);
      filter.Q.setValueAtTime(1.8, startTime);

      // Envelope gain
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.25, startTime + 0.02); // quick attack
      gainNode.gain.setValueAtTime(0.25, startTime + duration - 0.03);
      gainNode.gain.linearRampToValueAtTime(0.001, startTime + duration); // quick decay

      // Connect nodes
      osc1.connect(filter);
      osc2.connect(filter);
      oscSub.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start and stop
      osc1.start(startTime);
      osc2.start(startTime);
      oscSub.start(startTime);

      osc1.stop(startTime + duration);
      osc2.stop(startTime + duration);
      oscSub.stop(startTime + duration);
    });
  } catch (err) {
    console.warn('Horn sound playback error:', err);
  }
}
