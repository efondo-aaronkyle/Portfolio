"use client";

import * as React from "react";
import {
  playSound,
  preloadSounds,
  unlockAudioContext,
} from "@/lib/sound-engine";
import type { SoundAsset } from "@/lib/sound-types";
import { click005Sound } from "@/lib/click-005";
import { clickSoftSound } from "@/lib/click-soft";
import { switchOnSound } from "@/lib/switch-on";
import { switchOffSound } from "@/lib/switch-off";

export type SoundEffectName = "hover" | "click" | "switchOn" | "switchOff";

interface SoundPreset {
  asset: SoundAsset;
  volume: number;
  playbackRate?: number;
}

const STORAGE_KEY = "portfolio-sound-enabled";
const CLICK_DEBOUNCE_MS = 35;
const HOVER_DEBOUNCE_MS = 45;
const TOUCH_CLICK_DEDUP_MS = 450;

const INTERACTIVE_SELECTOR =
  'button, a[href], [role="button"], [role="tab"], [role="menuitem"], summary';

const SOUND_PRESETS: Record<SoundEffectName, SoundPreset> = {
  hover: {
    asset: click005Sound,
    volume: 0.16,
    playbackRate: 1.25,
  },
  click: {
    asset: clickSoftSound,
    volume: 0.35,
  },
  switchOn: {
    asset: switchOnSound,
    volume: 0.2,
    playbackRate: 1.15,
  },
  switchOff: {
    asset: switchOffSound,
    volume: 0.2,
    playbackRate: 1.15,
  },
};

const ALL_SOUND_URIS = Object.values(SOUND_PRESETS).map(
  (preset) => preset.asset.dataUri
);

export interface SoundPlayOptions {
  force?: boolean;
  requireRunningContext?: boolean;
}

export interface SoundContextValue {
  isSoundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  play: (effect: SoundEffectName, options?: SoundPlayOptions) => void;
}

const SoundContext = React.createContext<SoundContextValue | null>(null);

// Module-level store for sound preference so useSyncExternalStore stays SSR-safe and syncs across tabs.
const listeners = new Set<() => void>();
let fallbackPreference = true;

function emitPreferenceChange() {
  listeners.forEach((listener) => listener());
}

function readStoredPreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) return fallbackPreference;
    return stored === "true";
  } catch {
    return fallbackPreference;
  }
}

function writeStoredPreference(enabled: boolean) {
  fallbackPreference = enabled;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage write restrictions (e.g. private browsing modes).
  }
  emitPreferenceChange();
}

function subscribeToPreference(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerPreference(): boolean {
  return true;
}

function isInteractiveDisabled(element: Element): boolean {
  return (
    element.hasAttribute("disabled") ||
    element.getAttribute("aria-disabled") === "true"
  );
}

function findInteractiveElement(
  target: EventTarget | null,
  options: { allowCustom?: boolean } = {}
): Element | null {
  const element = target instanceof Element ? target : null;
  if (!element) return null;

  const optOutSelector = options.allowCustom
    ? '[data-sound="none"]'
    : '[data-sound="none"], [data-sound="custom"]';
  if (element.closest(optOutSelector)) return null;

  const interactive = element.closest(INTERACTIVE_SELECTOR);
  if (!interactive || isInteractiveDisabled(interactive)) return null;

  return interactive;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const isSoundEnabled = React.useSyncExternalStore(
    subscribeToPreference,
    readStoredPreference,
    getServerPreference
  );

  const lastClickSoundAtRef = React.useRef(0);
  const lastHoverSoundAtRef = React.useRef(0);
  const lastHoveredElementRef = React.useRef<Element | null>(null);
  const lastTouchHoveredElementRef = React.useRef<Element | null>(null);
  const lastTouchPressRef = React.useRef<{
    element: Element | null;
    timestamp: number;
  }>({ element: null, timestamp: 0 });

  const play = React.useCallback(
    (effect: SoundEffectName, options?: SoundPlayOptions) => {
      if (!options?.force && !readStoredPreference()) return;

      const preset = SOUND_PRESETS[effect];
      void playSound(preset.asset.dataUri, {
        volume: preset.volume,
        playbackRate: preset.playbackRate,
        requireRunningContext: options?.requireRunningContext,
      });
    },
    []
  );

  const setSoundEnabled = React.useCallback((enabled: boolean) => {
    writeStoredPreference(enabled);
  }, []);

  const toggleSound = React.useCallback(() => {
    unlockAudioContext();
    preloadSounds(ALL_SOUND_URIS);
    const nextEnabled = !readStoredPreference();
    writeStoredPreference(nextEnabled);
    // Provide immediate audible confirmation for both enabling and muting.
    play(nextEnabled ? "switchOn" : "switchOff", { force: true });
  }, [play]);

  // Delegated audio unlock, hover, touch, keyboard-focus, and click listeners across all devices.
  React.useEffect(() => {
    preloadSounds(ALL_SOUND_URIS);

    const triggerHover = (requireRunning: boolean) => {
      const now = performance.now();
      if (now - lastHoverSoundAtRef.current < HOVER_DEBOUNCE_MS) return;
      lastHoverSoundAtRef.current = now;
      play("hover", { requireRunningContext: requireRunning });
    };

    const triggerClick = () => {
      const now = performance.now();
      if (now - lastClickSoundAtRef.current < CLICK_DEBOUNCE_MS) return;
      lastClickSoundAtRef.current = now;
      play("click");
    };

    const handleUnlock = () => {
      unlockAudioContext();
      preloadSounds(ALL_SOUND_URIS);
    };

    // Mouse & pen hover (desktop, laptop trackpad, tablet with mouse/stylus).
    const handlePointerOver = (event: PointerEvent) => {
      if (!readStoredPreference() || !event.isTrusted) return;
      if (event.pointerType === "touch") return;

      const interactive = findInteractiveElement(event.target, {
        allowCustom: true,
      });
      if (!interactive || interactive === lastHoveredElementRef.current) return;

      lastHoveredElementRef.current = interactive;
      triggerHover(true);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const current = lastHoveredElementRef.current;
      if (!current) return;

      const nextTarget =
        event.relatedTarget instanceof Node ? event.relatedTarget : null;
      if (!nextTarget || !current.contains(nextTarget)) {
        lastHoveredElementRef.current = null;
      }
    };

    // Mobile & tablet touch press (plays immediately on touch without waiting for click delay).
    const handlePointerDown = (event: PointerEvent) => {
      handleUnlock();
      if (!readStoredPreference() || !event.isTrusted) return;
      if (event.pointerType !== "touch") return;

      const interactive = findInteractiveElement(event.target, {
        allowCustom: false,
      });
      if (!interactive) return;

      lastTouchHoveredElementRef.current = interactive;
      lastTouchPressRef.current = {
        element: interactive,
        timestamp: performance.now(),
      };
      triggerClick();
    };

    // Mobile & tablet finger glide across links/buttons acts as touch-hover.
    const handleTouchMove = (event: TouchEvent) => {
      if (!readStoredPreference() || !event.isTrusted) return;
      const touch = event.touches[0];
      if (!touch) return;

      const hoveredTarget = document.elementFromPoint(
        touch.clientX,
        touch.clientY
      );
      const interactive = findInteractiveElement(hoveredTarget, {
        allowCustom: true,
      });

      if (!interactive) {
        lastTouchHoveredElementRef.current = null;
        return;
      }

      if (interactive === lastTouchHoveredElementRef.current) return;
      lastTouchHoveredElementRef.current = interactive;
      triggerHover(true);
    };

    const handleTouchEnd = () => {
      lastTouchHoveredElementRef.current = null;
    };

    // Desktop & keyboard click confirmation (deduplicated against touch pointerdown).
    const handleDocumentClick = (event: MouseEvent) => {
      handleUnlock();
      if (!readStoredPreference() || !event.isTrusted) return;

      const interactive = findInteractiveElement(event.target, {
        allowCustom: false,
      });
      if (!interactive) return;

      const { element: lastTouchEl, timestamp: lastTouchTime } =
        lastTouchPressRef.current;
      if (
        lastTouchEl === interactive &&
        performance.now() - lastTouchTime < TOUCH_CLICK_DEDUP_MS
      ) {
        lastTouchPressRef.current = { element: null, timestamp: 0 };
        return;
      }

      triggerClick();
    };

    // Keyboard tab focus feedback for accessible navigation.
    const handleFocusIn = (event: FocusEvent) => {
      if (!readStoredPreference() || !event.isTrusted) return;
      const interactive = findInteractiveElement(event.target, {
        allowCustom: true,
      });
      if (!interactive) return;

      try {
        if (!interactive.matches(":focus-visible")) return;
      } catch {
        return;
      }

      triggerHover(true);
    };

    document.addEventListener("pointerover", handlePointerOver, true);
    document.addEventListener("pointerout", handlePointerOut, true);
    document.addEventListener("pointerdown", handlePointerDown, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchstart", handleUnlock, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchmove", handleTouchMove, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchend", handleTouchEnd, {
      capture: true,
      passive: true,
    });
    document.addEventListener("touchcancel", handleTouchEnd, {
      capture: true,
      passive: true,
    });
    document.addEventListener("keydown", handleUnlock, {
      capture: true,
      passive: true,
    });
    document.addEventListener("click", handleDocumentClick, true);
    document.addEventListener("focusin", handleFocusIn, true);

    return () => {
      document.removeEventListener("pointerover", handlePointerOver, true);
      document.removeEventListener("pointerout", handlePointerOut, true);
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("touchstart", handleUnlock, true);
      document.removeEventListener("touchmove", handleTouchMove, true);
      document.removeEventListener("touchend", handleTouchEnd, true);
      document.removeEventListener("touchcancel", handleTouchEnd, true);
      document.removeEventListener("keydown", handleUnlock, true);
      document.removeEventListener("click", handleDocumentClick, true);
      document.removeEventListener("focusin", handleFocusIn, true);
    };
  }, [play]);

  const value = React.useMemo<SoundContextValue>(
    () => ({
      isSoundEnabled,
      setSoundEnabled,
      toggleSound,
      play,
    }),
    [isSoundEnabled, setSoundEnabled, toggleSound, play]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSoundEffects(): SoundContextValue {
  const context = React.useContext(SoundContext);
  if (!context) {
    throw new Error("useSoundEffects must be used within a SoundProvider");
  }
  return context;
}
