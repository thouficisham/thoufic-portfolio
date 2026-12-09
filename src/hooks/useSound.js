import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sound';

function readStoredSound() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

function writeStoredSound(enabled) {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

let audioCtx = null;
let audioUnlocked = false;
let soundEnabled = readStoredSound();
const subscribers = new Set();

function notifySubscribers() {
  for (const listener of subscribers) {
    listener(soundEnabled);
  }
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!audioCtx) {
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  return audioCtx;
}

function unlock() {
  audioUnlocked = true;
  ensureContext();
}

function tone(fromHz, toHz, durationSec, volume) {
  if (!soundEnabled || !audioUnlocked) return;
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(fromHz, now);
  osc.frequency.exponentialRampToValueAtTime(toHz, now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playHover() {
  tone(1500, 1300, 0.05, 0.03);
}

export function playClick() {
  tone(900, 380, 0.09, 0.08);
}

export const soundEngine = {
  unlock,
  playHover,
  playClick,
  isEnabled: () => soundEnabled,
};

/**
 * Exposes persisted Web Audio sound state (`"on"` / `"off"`, defaulting to `"off"`)
 * and a toggle that unlocks audio and plays one click when enabled.
 */
export function useSound() {
  const [enabled, setEnabled] = useState(() => soundEnabled);

  useEffect(() => {
    subscribers.add(setEnabled);
    return () => {
      subscribers.delete(setEnabled);
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !soundEnabled;
    soundEnabled = next;
    writeStoredSound(next);
    notifySubscribers();

    if (next) {
      unlock();
      playClick();
    }
  }, []);

  return { enabled, toggle };
}
