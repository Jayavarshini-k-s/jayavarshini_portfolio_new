let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {
      // Ignore autoplay errors if blocked by browser policy
    });
  }
  return sharedAudioCtx;
}

/**
 * Synthesizes a stereo-panned cinematic spaceship flyby sound (bottom-left to top-right)
 * using Web Audio API so zero external audio files are required.
 */
export function playSpaceshipFlybySound(durationSec = 1.55): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const end = now + durationSec;
    const peak = now + durationSec * 0.44;

    // Master output limiter/gain envelope
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.42, now + 0.18);
    masterGain.gain.exponentialRampToValueAtTime(0.55, peak);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, end);

    // Stereo panner sweeping left (-0.95) -> center (0) -> right (+0.95)
    const panner =
      typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.setValueAtTime(-0.95, now);
      panner.pan.linearRampToValueAtTime(0, peak);
      panner.pan.linearRampToValueAtTime(0.95, end);
      masterGain.connect(panner);
      panner.connect(ctx.destination);
    } else {
      masterGain.connect(ctx.destination);
    }

    // 1. Sub-bass propulsion engine rumble (Doppler pitch shift)
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sawtooth';
    subOsc.frequency.setValueAtTime(48, now);
    subOsc.frequency.exponentialRampToValueAtTime(118, peak);
    subOsc.frequency.exponentialRampToValueAtTime(42, end);

    const subFilter = ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.Q.setValueAtTime(3.2, now);
    subFilter.frequency.setValueAtTime(130, now);
    subFilter.frequency.exponentialRampToValueAtTime(860, peak);
    subFilter.frequency.exponentialRampToValueAtTime(150, end);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.55, now);

    subOsc.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(masterGain);

    subOsc.start(now);
    subOsc.stop(end + 0.05);

    // 2. Ion thruster filtered noise whoosh
    const sampleCount = Math.floor(ctx.sampleRate * (durationSec + 0.1));
    const noiseBuffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.Q.setValueAtTime(1.4, now);
    noiseFilter.frequency.setValueAtTime(240, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(2800, peak);
    noiseFilter.frequency.exponentialRampToValueAtTime(320, end);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.32, now + 0.25);
    noiseGain.gain.exponentialRampToValueAtTime(0.75, peak);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, end);

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);

    noiseSrc.start(now);
    noiseSrc.stop(end + 0.05);

    // 3. Sci-fi turbine Doppler harmonic shimmer
    const turbine1 = ctx.createOscillator();
    turbine1.type = 'triangle';
    turbine1.frequency.setValueAtTime(210, now);
    turbine1.frequency.exponentialRampToValueAtTime(470, peak);
    turbine1.frequency.exponentialRampToValueAtTime(145, end);

    const turbine2 = ctx.createOscillator();
    turbine2.type = 'sine';
    turbine2.frequency.setValueAtTime(318, now);
    turbine2.frequency.exponentialRampToValueAtTime(710, peak);
    turbine2.frequency.exponentialRampToValueAtTime(215, end);

    const turbineGain = ctx.createGain();
    turbineGain.gain.setValueAtTime(0.001, now);
    turbineGain.gain.exponentialRampToValueAtTime(0.16, peak);
    turbineGain.gain.exponentialRampToValueAtTime(0.001, end);

    turbine1.connect(turbineGain);
    turbine2.connect(turbineGain);
    turbineGain.connect(masterGain);

    turbine1.start(now);
    turbine2.start(now);
    turbine1.stop(end + 0.05);
    turbine2.stop(end + 0.05);

    // 4. Subtle classic UFO flying-saucer anti-gravity warble (LFO-modulated sine)
    const saucerOsc = ctx.createOscillator();
    saucerOsc.type = 'sine';
    saucerOsc.frequency.setValueAtTime(280, now);
    saucerOsc.frequency.exponentialRampToValueAtTime(620, peak);
    saucerOsc.frequency.exponentialRampToValueAtTime(220, end);

    const warbleLfo = ctx.createOscillator();
    warbleLfo.type = 'sine';
    warbleLfo.frequency.setValueAtTime(7.5, now);
    warbleLfo.frequency.exponentialRampToValueAtTime(14, peak);
    warbleLfo.frequency.exponentialRampToValueAtTime(6.2, end);

    const warbleDepth = ctx.createGain();
    warbleDepth.gain.setValueAtTime(24, now);
    warbleDepth.gain.exponentialRampToValueAtTime(48, peak);
    warbleDepth.gain.exponentialRampToValueAtTime(16, end);

    const saucerGain = ctx.createGain();
    saucerGain.gain.setValueAtTime(0.001, now);
    saucerGain.gain.exponentialRampToValueAtTime(0.11, peak);
    saucerGain.gain.exponentialRampToValueAtTime(0.001, end);

    warbleLfo.connect(warbleDepth);
    warbleDepth.connect(saucerOsc.frequency);
    saucerOsc.connect(saucerGain);
    saucerGain.connect(masterGain);

    warbleLfo.start(now);
    saucerOsc.start(now);
    warbleLfo.stop(end + 0.05);
    saucerOsc.stop(end + 0.05);
  } catch {
    // Gracefully ignore audio synthesis errors on unsupported devices
  }
}
