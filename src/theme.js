import { useSyncExternalStore } from 'react';

const STORE_KEY = 'theme';
const DARK_BG = '#0A0A0B';
const LIGHT_BG = '#F2F2F2';

const listeners = new Set();
const media = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null;

let current = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark'
  ? 'dark'
  : 'light';
let systemBound = false;

function emit() {
  listeners.forEach((fn) => fn());
}

function setMetaColor(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? DARK_BG : LIGHT_BG);
}

/**
 * Apply a theme to <html>. Persists only when the visitor picked it himself.
 */
export function applyTheme(theme, { persist = true } = {}) {
  const next = theme === 'dark' ? 'dark' : 'light';
  const root = document.documentElement;

  root.setAttribute('data-theme', next);
  root.style.colorScheme = next;
  setMetaColor(next);
  current = next;

  if (persist) {
    try { localStorage.setItem(STORE_KEY, next); } catch { /* storage may be blocked */ }
  }

  emit();
}

/** Follow the OS theme while the visitor has not made a choice. */
export function initTheme() {
  setMetaColor(current);
  if (systemBound || !media) return;

  media.addEventListener('change', (event) => {
    let stored = null;
    try { stored = localStorage.getItem(STORE_KEY); } catch { /* ignore */ }
    if (stored === 'dark' || stored === 'light') return;
    applyTheme(event.matches ? 'dark' : 'light', { persist: false });
  });
  systemBound = true;
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function getSnapshot() {
  return current;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => 'light');
  return {
    theme,
    isDark: theme === 'dark',
    toggle: () => applyTheme(current === 'dark' ? 'light' : 'dark'),
  };
}
