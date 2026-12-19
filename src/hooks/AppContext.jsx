import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { LESSONS } from '../data/pages.js';

/* Global app state: hash route, display settings, learning progress.
   Settings and progress persist in localStorage so returning visitors keep them. */

const AppCtx = createContext(null);
const STORE = 'adobo-putoshop:v1';

const load = () => {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
};

/* Route grammar:  #/start (icon screen) · #/home (welcome) · #/learn/<pageId>[/<sectionId>] */
const parseHash = () => {
  const h = window.location.hash.replace(/^#\/?/, '');
  const [a, b, c] = h.split('/');
  if (a === 'learn' && b) return { screen: 'workspace', page: b, section: c || null };
  if (a === 'home') return { screen: 'welcome' };
  return { screen: 'entry' };
};

export function AppProvider({ children }) {
  const saved = useMemo(load, []);
  const [route, setRoute] = useState(parseHash);
  const [settings, setSettings] = useState({
    reduceMotion: false,
    showPresenter: true,
    uiSounds: false, // audio is always off by default
    rightPanel: true,
    ...(saved.settings || {}),
    light: true, // every visit starts in light mode; the sun/moon toggle still switches for this visit
  });
  const [progress, setProgress] = useState({ visited: [], completed: [], ...(saved.progress || {}) });

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify({ settings, progress }));
  }, [settings, progress]);

  // OS preference OR the in-app toggle → data-motion on <html>
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      document.documentElement.dataset.motion = settings.reduceMotion || mq.matches ? 'reduce' : 'full';
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [settings.reduceMotion]);
  useEffect(() => { document.documentElement.dataset.theme = settings.light ? 'light' : 'dark'; }, [settings.light]);

  const navigate = useCallback((hash) => {
    if (window.location.hash === hash) setRoute(parseHash());
    else window.location.hash = hash;
  }, []);
  const openPage = useCallback((page, section) => navigate(`#/learn/${page}${section ? `/${section}` : ''}`), [navigate]);

  const setSetting = useCallback((k, v) => setSettings((s) => ({ ...s, [k]: v })), []);

  const markVisited = useCallback((id) => {
    setProgress((p) => ({ ...p, visited: p.visited.includes(id) ? p.visited : [...p.visited, id], seen: { ...(p.seen || {}), [id]: Date.now() } }));
  }, []);
  const setCompleted = useCallback((id, done = true) => {
    setProgress((p) => {
      const has = p.completed.includes(id);
      if (done === has) return p;
      return { ...p, completed: done ? [...p.completed, id] : p.completed.filter((x) => x !== id) };
    });
  }, []);
  const resetProgress = useCallback(() => setProgress({ visited: [], completed: [], seen: {} }), []);

  const lessonsDone = LESSONS.filter((l) => progress.completed.includes(l.id)).length;
  const reducedMotion = settings.reduceMotion || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const value = {
    route, navigate, openPage,
    settings, setSetting, reducedMotion,
    progress, markVisited, setCompleted, resetProgress, lessonsDone,
  };
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export const useApp = () => useContext(AppCtx);

/* Optional UI sound, generated with the Web Audio API (no audio files).
   Only plays when the visitor has switched "UI sounds" on. */
let ctx;
export function playTone(kind = 'tap') {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    const notes = kind === 'launch' ? [523.25, 659.25, 783.99, 1046.5] : kind === 'done' ? [659.25, 987.77] : [880];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const t = now + i * 0.09;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.08, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.4);
    });
  } catch { /* audio unavailable — silently ignore */ }
}
