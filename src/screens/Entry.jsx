import { useEffect, useRef } from 'react';
import AppIcon from '../components/AppIcon.jsx';
import Wordmark from '../components/Wordmark.jsx';
import { BRAND } from '../config/assets.js';

/* STEP 1 — the "desktop" with one app on it. Click (or Enter/Space) to launch. */
export default function Entry({ onLaunch, launching }) {
  const btn = useRef(null);
  useEffect(() => { btn.current?.focus({ preventScroll: true }); }, []);

  return (
    <main className={`entry ${launching ? 'is-launching' : ''}`}>
      <div className="entry__sky" aria-hidden="true">
        <span className="orb orb--a" />
        <span className="orb orb--b" />
        <span className="orb orb--c" />
      </div>

      <header className="entry__top">
        <span className="label">{BRAND.course}</span>
        <span className="label entry__top-right">{BRAND.creators.join(' × ')}</span>
      </header>

      <section className="entry__center">
        <button ref={btn} className="entry__icon" onClick={onLaunch} disabled={launching} aria-describedby="entry-hint">
          <span className="entry__halo" aria-hidden="true" />
          <AppIcon size={168} title="Launch Adobo PutoShop" />
          <span className="entry__shadow" aria-hidden="true" />
        </button>
        <Wordmark as="h1" className="entry__name" />
        <p className="entry__welcome">
          Welcome! Open the app to step inside a learning workspace on <strong>{BRAND.topic}</strong>.
        </p>
        <p id="entry-hint" className="entry__hint">
          <span className="entry__dot" aria-hidden="true" /> Click the icon to launch
        </p>
      </section>

      <footer className="entry__foot">
        <span>{BRAND.tagline}</span>
        <span className="entry__disclaimer">A student project inspired by Adobe Photoshop. Not affiliated with Adobe.</span>
      </footer>
    </main>
  );
}
