let birdAudioCtx: AudioContext | null = null;
let compressorNode: DynamicsCompressorNode | null = null;

function getOrCreateContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!birdAudioCtx || birdAudioCtx.state === 'closed') {
    birdAudioCtx = new AudioCtx();
    compressorNode = birdAudioCtx.createDynamicsCompressor();
    compressorNode.threshold.setValueAtTime(-16, birdAudioCtx.currentTime);
    compressorNode.knee.setValueAtTime(18, birdAudioCtx.currentTime);
    compressorNode.ratio.setValueAtTime(4, birdAudioCtx.currentTime);
    compressorNode.attack.setValueAtTime(0.005, birdAudioCtx.currentTime);
    compressorNode.release.setValueAtTime(0.12, birdAudioCtx.currentTime);
    compressorNode.connect(birdAudioCtx.destination);
  }
  return birdAudioCtx;
}

/** Synchronously unlock Web Audio on a user gesture so subsequent sounds play instantly. */
export function unlockBirdAudio(): void {
  try {
    const ctx = getOrCreateContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
  } catch {
    // Ignore audio unlock errors on restricted environments
  }
}

async function getReadyAudio(): Promise<{ ctx: AudioContext; dest: AudioNode } | null> {
  const ctx = getOrCreateContext();
  if (!ctx) return null;
  if (ctx.state !== 'running') {
    try {
      await ctx.resume();
    } catch {
      return null;
    }
  }
  return { ctx, dest: compressorNode ?? ctx.destination };
}

/**
 * Plays a short rubbery Angry-Birds-style slingshot pull-back stretch creak
 * plus a playful little bird anticipation sound when dragging a UFO.
 */
export function playSlingshotDragSound(tension = 0.6): void {
  void (async () => {
    try {
      const ready = await getReadyAudio();
      if (!ready) return;
      const { ctx, dest } = ready;
      const now = ctx.currentTime + 0.005;
      const clamped = Math.max(0.2, Math.min(1, tension));

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.65, now);
      master.connect(dest);

      // 1. Rubbery leather/elastic stretch creak
      const stretchOsc = ctx.createOscillator();
      stretchOsc.type = 'sawtooth';
      const baseFreq = 110 + clamped * 95;
      stretchOsc.frequency.setValueAtTime(baseFreq, now);
      stretchOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, now + 0.14);

      const stretchFilter = ctx.createBiquadFilter();
      stretchFilter.type = 'bandpass';
      stretchFilter.Q.setValueAtTime(5.5, now);
      stretchFilter.frequency.setValueAtTime(320 + clamped * 280, now);
      stretchFilter.frequency.exponentialRampToValueAtTime(640 + clamped * 320, now + 0.14);

      const stretchGain = ctx.createGain();
      stretchGain.gain.setValueAtTime(0.001, now);
      stretchGain.gain.linearRampToValueAtTime(0.45, now + 0.02);
      stretchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      stretchOsc.connect(stretchFilter);
      stretchFilter.connect(stretchGain);
      stretchGain.connect(master);
      stretchOsc.start(now);
      stretchOsc.stop(now + 0.18);

      // 2. Cute little annoyed bird "hmmph-twee!" anticipation chirp
      const chirpOsc = ctx.createOscillator();
      chirpOsc.type = 'triangle';
      chirpOsc.frequency.setValueAtTime(390 + clamped * 160, now + 0.03);
      chirpOsc.frequency.exponentialRampToValueAtTime(690 + clamped * 240, now + 0.09);
      chirpOsc.frequency.exponentialRampToValueAtTime(480 + clamped * 120, now + 0.16);

      const chirpGain = ctx.createGain();
      chirpGain.gain.setValueAtTime(0.001, now + 0.03);
      chirpGain.gain.linearRampToValueAtTime(0.55, now + 0.05);
      chirpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

      chirpOsc.connect(chirpGain);
      chirpGain.connect(master);
      chirpOsc.start(now + 0.03);
      chirpOsc.stop(now + 0.19);
    } catch {
      // Ignore audio synthesis errors on unsupported devices
    }
  })();
}

/**
 * Plays the iconic Angry-Birds-style slingshot release snap ("TWANG!")
 * followed by a soaring, stereo-panned cartoon bird battle-cry as the UFO launches away.
 */
export function playSlingshotReleaseSound(escapeDir: -1 | 1 = 1, power = 1): void {
  void (async () => {
    try {
      const ready = await getReadyAudio();
      if (!ready) return;
      const { ctx, dest } = ready;
      const now = ctx.currentTime + 0.005;
      const clampedPower = Math.max(0.6, Math.min(1.25, power));

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.88, now);

      const panner =
        typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.setValueAtTime(-escapeDir * 0.25, now);
        panner.pan.linearRampToValueAtTime(escapeDir * 0.92, now + 0.65);
        master.connect(panner);
        panner.connect(dest);
      } else {
        master.connect(dest);
      }

      // 1. Elastic slingshot release TWANG / SNAP
      const twangOsc = ctx.createOscillator();
      twangOsc.type = 'sawtooth';
      twangOsc.frequency.setValueAtTime(175 * clampedPower, now);
      twangOsc.frequency.exponentialRampToValueAtTime(620, now + 0.06);
      twangOsc.frequency.exponentialRampToValueAtTime(210, now + 0.19);

      const twangFilter = ctx.createBiquadFilter();
      twangFilter.type = 'lowpass';
      twangFilter.Q.setValueAtTime(4.5, now);
      twangFilter.frequency.setValueAtTime(2200, now);
      twangFilter.frequency.exponentialRampToValueAtTime(420, now + 0.2);

      const twangGain = ctx.createGain();
      twangGain.gain.setValueAtTime(0.001, now);
      twangGain.gain.linearRampToValueAtTime(0.82, now + 0.012);
      twangGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);

      twangOsc.connect(twangFilter);
      twangFilter.connect(twangGain);
      twangGain.connect(master);
      twangOsc.start(now);
      twangOsc.stop(now + 0.23);

      // 2. Whooshing launch air burst
      const sampleCount = Math.floor(ctx.sampleRate * 0.28);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.Q.setValueAtTime(1.8, now);
      noiseFilter.frequency.setValueAtTime(750, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(3400, now + 0.16);
      noiseFilter.frequency.exponentialRampToValueAtTime(950, now + 0.27);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.001, now);
      noiseGain.gain.linearRampToValueAtTime(0.42, now + 0.02);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      noise.start(now);
      noise.stop(now + 0.3);

      // 3. Randomized iconic Angry Birds flying vocalization ("WEEE-YAHH!", "SQUAWK!", etc.)
      const variant = Math.floor(Math.random() * 4);
      const vStart = now + 0.045;

      if (variant === 0) {
        // Classic Red "HAAA-YEEEEE!" war-cry
        const osc = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        const filt = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(420, vStart);
        osc.frequency.exponentialRampToValueAtTime(1260, vStart + 0.11);
        osc.frequency.exponentialRampToValueAtTime(720, vStart + 0.26);
        osc.frequency.exponentialRampToValueAtTime(1580, vStart + 0.52);

        vib.type = 'sine';
        vib.frequency.setValueAtTime(24, vStart);
        vibGain.gain.setValueAtTime(52, vStart);

        filt.type = 'bandpass';
        filt.Q.setValueAtTime(2.6, vStart);
        filt.frequency.setValueAtTime(1200, vStart);
        filt.frequency.exponentialRampToValueAtTime(2600, vStart + 0.16);
        filt.frequency.exponentialRampToValueAtTime(1100, vStart + 0.55);

        gain.gain.setValueAtTime(0.001, vStart);
        gain.gain.linearRampToValueAtTime(0.95, vStart + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.55, vStart + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.001, vStart + 0.58);

        vib.connect(vibGain);
        vibGain.connect(osc.frequency);
        osc.connect(filt);
        filt.connect(gain);
        gain.connect(master);

        vib.start(vStart);
        osc.start(vStart);
        vib.stop(vStart + 0.62);
        osc.stop(vStart + 0.62);
      } else if (variant === 1) {
        // Fast yellow bird "WEEE-HEE-HEEE!" energetic chirp burst
        const chirps = [
          { t: 0, a: 680, b: 1580, c: 960, d: 0.12 },
          { t: 0.12, a: 840, b: 1920, c: 1120, d: 0.13 },
          { t: 0.25, a: 980, b: 2350, c: 1480, d: 0.28 },
        ];
        chirps.forEach(({ t, a, b, c, d }) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(a, vStart + t);
          osc.frequency.exponentialRampToValueAtTime(b, vStart + t + d * 0.42);
          osc.frequency.exponentialRampToValueAtTime(c, vStart + t + d);

          g.gain.setValueAtTime(0.001, vStart + t);
          g.gain.linearRampToValueAtTime(0.88, vStart + t + 0.016);
          g.gain.exponentialRampToValueAtTime(0.001, vStart + t + d);

          osc.connect(g);
          g.connect(master);
          osc.start(vStart + t);
          osc.stop(vStart + t + d + 0.02);
        });
      } else if (variant === 2) {
        // Playful bouncy "BWOIP-WEEEEE!" soaring whistle with wobble
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340, vStart);
        osc.frequency.exponentialRampToValueAtTime(1180, vStart + 0.13);
        osc.frequency.exponentialRampToValueAtTime(760, vStart + 0.25);
        osc.frequency.exponentialRampToValueAtTime(1780, vStart + 0.54);

        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(18, vStart);
        lfo.frequency.linearRampToValueAtTime(34, vStart + 0.54);
        lfoGain.gain.setValueAtTime(115, vStart);

        gain.gain.setValueAtTime(0.001, vStart);
        gain.gain.linearRampToValueAtTime(0.88, vStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, vStart + 0.58);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(gain);
        gain.connect(master);

        lfo.start(vStart);
        osc.start(vStart);
        lfo.stop(vStart + 0.6);
        osc.stop(vStart + 0.6);
      } else {
        // Blue bird trio "peep-peep-SQUAWK!" climbing scatter
        const peeps = [
          { t: 0, a: 760, b: 1460, d: 0.095 },
          { t: 0.1, a: 940, b: 1760, d: 0.095 },
          { t: 0.2, a: 1120, b: 2420, d: 0.28 },
        ];
        peeps.forEach(({ t, a, b, d }) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sawtooth';
          const filt = ctx.createBiquadFilter();
          filt.type = 'lowpass';
          filt.frequency.setValueAtTime(2800, vStart + t);

          osc.frequency.setValueAtTime(a, vStart + t);
          osc.frequency.exponentialRampToValueAtTime(b, vStart + t + d * 0.5);
          osc.frequency.exponentialRampToValueAtTime(a * 0.85, vStart + t + d);

          g.gain.setValueAtTime(0.001, vStart + t);
          g.gain.linearRampToValueAtTime(0.72, vStart + t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.001, vStart + t + d);

          osc.connect(filt);
          filt.connect(g);
          g.connect(master);
          osc.start(vStart + t);
          osc.stop(vStart + t + d + 0.02);
        });
      }
    } catch {
      // Gracefully ignore audio errors on restricted devices
    }
  })();
}

/** Convenience wrapper for quick tap/click launches. */
export function playAngryBirdEscapeSound(escapeDir: -1 | 1 = 1): void {
  playSlingshotReleaseSound(escapeDir, 1);
}
