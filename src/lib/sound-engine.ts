type AudioContextWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let audioContext: AudioContext | null = null;
let isUnlocked = false;
const bufferCache = new Map<string, AudioBuffer>();
const pendingDecodes = new Map<string, Promise<AudioBuffer | null>>();

export function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  if (!audioContext) {
    const AudioContextCtor =
      window.AudioContext ?? (window as AudioContextWindow).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioContext = new AudioContextCtor();
  }

  return audioContext;
}

/**
 * Unlocks Web Audio synchronously inside a user gesture (required for iOS/Android Safari
 * and desktop autoplay policies so subsequent hover and tap sounds play with zero delay).
 */
export function unlockAudioContext(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    if (!isUnlocked) {
      const silentBuffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = silentBuffer;
      source.connect(ctx.destination);
      source.start(0);
      isUnlocked = true;
    }
  } catch {
    // Gracefully ignore restricted audio environments.
  }
}

export async function decodeAudioData(
  dataUri: string
): Promise<AudioBuffer | null> {
  const cached = bufferCache.get(dataUri);
  if (cached) return cached;

  const existingDecode = pendingDecodes.get(dataUri);
  if (existingDecode) return existingDecode;

  const decodePromise = (async () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return null;

      const base64 = dataUri.split(",")[1];
      if (!base64) return null;

      const binaryString = atob(base64);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const audioBuffer = await ctx.decodeAudioData(bytes.buffer.slice(0));
      bufferCache.set(dataUri, audioBuffer);
      return audioBuffer;
    } catch {
      return null;
    } finally {
      pendingDecodes.delete(dataUri);
    }
  })();

  pendingDecodes.set(dataUri, decodePromise);
  return decodePromise;
}

export function preloadSounds(dataUris: readonly string[]): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  for (const dataUri of dataUris) {
    if (!bufferCache.has(dataUri)) {
      void decodeAudioData(dataUri);
    }
  }
}

export interface PlaySoundOptions {
  volume?: number;
  playbackRate?: number;
  /**
   * When true, skips playback if AudioContext is still suspended instead of awaiting resume.
   * Prevents hover sounds from queuing up and bursting simultaneously on the first click.
   */
  requireRunningContext?: boolean;
  onEnd?: () => void;
}

export interface SoundPlayback {
  stop: () => void;
}

const NOOP_PLAYBACK: SoundPlayback = { stop: () => {} };

export async function playSound(
  dataUri: string,
  options: PlaySoundOptions = {}
): Promise<SoundPlayback> {
  const {
    volume = 1,
    playbackRate = 1,
    requireRunningContext = false,
    onEnd,
  } = options;

  try {
    const ctx = getAudioContext();
    if (!ctx) return NOOP_PLAYBACK;

    if (ctx.state === "suspended") {
      if (requireRunningContext) {
        // Attempt a non-blocking resume in case the browser permits it, but do not queue playback.
        void ctx.resume().catch(() => {});
        return NOOP_PLAYBACK;
      }
      await ctx.resume();
    }

    if (ctx.state !== "running") return NOOP_PLAYBACK;

    const buffer = await decodeAudioData(dataUri);
    if (!buffer) return NOOP_PLAYBACK;

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();

    source.buffer = buffer;
    source.playbackRate.value = playbackRate;
    gain.gain.value = volume;

    source.connect(gain);
    gain.connect(ctx.destination);

    source.onended = () => {
      onEnd?.();
    };

    source.start(0);

    return {
      stop: () => {
        try {
          source.stop();
        } catch {
          // No-op if already stopped.
        }
      },
    };
  } catch {
    // Gracefully ignore autoplay blocks or unsupported audio hardware.
    return NOOP_PLAYBACK;
  }
}
