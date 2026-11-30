// Gentle Web Audio API romantic harp/celesta ambient engine.
// Generates warm, serene wedding chimes and an optional ambient melody loop
// with zero external audio file dependencies.

let audioCtx = null;
let loopTimer = null;
let isPlayingLoop = false;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSoftNote(freq = 523.25, duration = 1.4, volume = 0.045) {
  try {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration);
    harmonic.stop(now + duration);
  } catch {
    // Gracefully ignore if browser blocks audio before gesture
  }
}

export function playOpenBloomChord() {
  const notes = [392.0, 493.88, 587.33, 739.99, 987.77]; // Gmaj9 serene harp arpeggio
  notes.forEach((f, idx) => {
    setTimeout(() => playSoftNote(f, 1.8, 0.05), idx * 95);
  });
}

// Peaceful ambient wedding chord progression (Dmaj9 -> Bm7 -> Gmaj7 -> A6)
const PROGRESSION = [
  [293.66, 440.0, 554.37, 659.25],
  [246.94, 369.99, 440.0, 587.33],
  [196.0, 369.99, 493.88, 587.33],
  [220.0, 329.63, 440.0, 554.37],
];

export function startAmbientMusic() {
  if (isPlayingLoop) return true;
  const ctx = ensureContext();
  if (!ctx) return false;

  isPlayingLoop = true;
  let bar = 0;

  const playBar = () => {
    if (!isPlayingLoop) return;
    const chord = PROGRESSION[bar % PROGRESSION.length];
    chord.forEach((freq, idx) => {
      setTimeout(() => {
        if (isPlayingLoop) playSoftNote(freq, 2.6, 0.026);
      }, idx * 240);
    });
    bar += 1;
  };

  playBar();
  loopTimer = setInterval(playBar, 3200);
  return true;
}

export function stopAmbientMusic() {
  isPlayingLoop = false;
  if (loopTimer) {
    clearInterval(loopTimer);
    loopTimer = null;
  }
}
