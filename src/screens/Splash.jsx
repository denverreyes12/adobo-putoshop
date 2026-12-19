import { useEffect, useState } from 'react';
import AppIcon from '../components/AppIcon.jsx';
import Wordmark from '../components/Wordmark.jsx';
import { BRAND, asset } from '../config/assets.js';

/* STEP 2 — splash. Short (≈1.9s, 0.5s with reduced motion) and skippable. */
const STEPS = ['Loading lessons…', 'Reading tool presets…', 'Building panels…', 'Initializing presenter…', 'Done sorting font list.'];

export default function Splash({ onDone, reduced }) {
  const [pct, setPct] = useState(0);
  const [photoOk, setPhotoOk] = useState(true);
  const total = reduced ? 500 : 1900;

  useEffect(() => {
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / total);
      // ease-out so it feels fast up front, then settles
      setPct(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, reduced ? 0 : 220);
    };
    raf = requestAnimationFrame(tick);
    const skip = (e) => { if (e.key === 'Escape' || e.key === 'Enter') onDone(); };
    window.addEventListener('keydown', skip);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', skip); };
  }, [onDone, total, reduced]);

  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(pct / 21))];

  return (
    <main className="splash" aria-busy={pct < 100} aria-label="Adobo PutoShop is loading">
      <div className="splash__card">
        <div className="splash__body">
          <AppIcon size={56} />
          <Wordmark as="h1" className="splash__name" />
          <p className="splash__copy">© {BRAND.year} Adobo PutoShop</p>
          <p className="splash__copy">Artwork by Denver Reyes</p>
          <div className="splash__progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Loading">
            <span style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
          <p className="splash__status" aria-live="polite">{step}</p>
          <ul className="splash__names" aria-label="Credits">
            {BRAND.creators.map((n) => <li key={n}>{n}</li>)}
            <li>{BRAND.course}</li>
            <li>Not affiliated with Adobe.</li>
          </ul>
          <div className="splash__cc" aria-hidden="true"><span className="splash__cc-mark">✦</span> PutoShop Creative Club</div>
          <button className="splash__skip" onClick={onDone}>Skip</button>
        </div>
        <div className="splash__art" aria-hidden="true">
          <div className="splash__grid" />
          {photoOk && <img className="splash__photo" src={asset('splash/splash-photo.jpg')} alt="" onError={() => setPhotoOk(false)} />}
          <span className="splash__bubble splash__bubble--1" />
          <span className="splash__bubble splash__bubble--2" />
          <span className="splash__bubble splash__bubble--3" />
          <span className="splash__grain" />
        </div>
      </div>
    </main>
  );
}
