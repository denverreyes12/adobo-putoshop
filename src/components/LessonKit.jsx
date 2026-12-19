import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Presenter from './Presenter.jsx';
import Lightbox from './Lightbox.jsx';
import { useApp, playTone } from '../hooks/AppContext.jsx';
import { PAGE_BY_ID, READING_ORDER } from '../data/pages.js';

/* Building blocks shared by every lesson page. */

export function Artboard({ name, children, className = '' }) {
  return (
    <div className={`artboard-wrap ${className}`}>
      <div className="artboard-label" aria-hidden="true"><Icon name="Frame" size={13} /> {name}</div>
      <article className="artboard">{children}</article>
    </div>
  );
}

/* Lesson opener: big outline numeral, title, summary, presenter pointing in. */
export function LessonHero({ page, bubble, pose = 'point', children }) {
  return (
    <header className="lhero">
      <div className="lhero__text">
        {page.number && <span className="lhero__num" aria-hidden="true">{String(page.number).padStart(2, '0')}</span>}
        <h1 className="lhero__title">
          {page.number && <span className="sr-only">Lesson {page.number}: </span>}
          {page.title}
        </h1>
        <p className="lhero__summary">{page.summary}</p>
        <div className="lhero__meta">
          {page.minutes && <span className="chip"><Icon name="Clock" size={14} /> {page.minutes} min</span>}
          {page.sections && <span className="chip chip--blue"><Icon name="ListTree" size={14} /> {page.sections.length} sections</span>}
          {children}
        </div>
      </div>
      <Presenter className="lhero__presenter" pose={pose} size="md" bubble={bubble} bubbleSide="top" />
    </header>
  );
}

export function Section({ id, title, children, className = '', lead }) {
  return (
    <section id={id} className={`lsec ${className}`} tabIndex={-1} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="lsec__title">{title}</h2>
      {lead && <p className="lsec__lead">{lead}</p>}
      {children}
    </section>
  );
}

export function Prose({ children }) {
  return <div className="prose">{children}</div>;
}

/* Highlighted definition — optionally with the presenter standing beside it. */
export function Definition({ term, children, presenter, bubble }) {
  return (
    <div className={`definition ${presenter ? 'definition--with-presenter' : ''}`}>
      <div className="definition__card">
        <span className="definition__term"><Icon name="BookA" size={16} /> {term}</span>
        <div className="definition__body">{children}</div>
      </div>
      {presenter && <Presenter className="definition__presenter" pose="present" size="sm" bubble={bubble} bubbleSide="top" />}
    </div>
  );
}

export function Callout({ type = 'tip', title, children }) {
  const icon = { tip: 'Lightbulb', note: 'Info', warn: 'TriangleAlert', try: 'MousePointerClick' }[type];
  const label = title || { tip: 'Tip', note: 'Note', warn: 'Watch out', try: 'Try it' }[type];
  return (
    <aside className={`callout callout--${type}`}>
      <span className="callout__icon"><Icon name={icon} size={18} /></span>
      <div>
        <strong className="callout__title">{label}</strong>
        <div className="callout__body">{children}</div>
      </div>
    </aside>
  );
}

export function Takeaways({ items, presenterBubble }) {
  return (
    <div className="takeaways">
      <ul className="takeaways__list">
        {items.map((t, i) => (
          <li key={i}><span className="takeaways__tick"><Icon name="Check" size={14} /></span><span>{t}</span></li>
        ))}
      </ul>
      {presenterBubble && <Presenter className="takeaways__presenter" pose="think" size="sm" bubble={presenterBubble} bubbleSide="left" />}
    </div>
  );
}

/* A replaceable image slot. With `src` it shows the image (click → full view);
   without, a clearly labelled placeholder that names the exact file path. */
export function AssetSlot({ src, alt, path, label = 'Add your image', ratio = '16 / 9', caption, note }) {
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState(false);
  const has = src && !broken;
  return (
    <figure className="slot">
      {has ? (
        <button className="slot__img" style={{ aspectRatio: ratio }} onClick={() => setOpen(true)} aria-label={`View larger: ${alt}`}>
          <img src={src} alt={alt} loading="lazy" onError={() => setBroken(true)} />
          <span className="slot__zoom"><Icon name="Maximize2" size={16} /></span>
        </button>
      ) : (
        <div className="slot__ph" style={{ aspectRatio: ratio }} role="img" aria-label={`Placeholder: ${label}`}>
          <Icon name="ImagePlus" size={28} />
          <strong>{label}</strong>
          {path && <code>public/assets/{path}</code>}
          {note && <span>{note}</span>}
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
      {open && <Lightbox items={[{ src, title: alt, caption }]} onClose={() => setOpen(false)} />}
    </figure>
  );
}

/* End of page: completion + next lesson. Auto-marks complete once the reader reaches it. */
export function LessonEnd({ pageId }) {
  const { progress, setCompleted, openPage, settings } = useApp();
  const ref = useRef(null);
  const done = progress.completed.includes(pageId);
  const page = PAGE_BY_ID[pageId];
  const next = PAGE_BY_ID[READING_ORDER[READING_ORDER.indexOf(pageId) + 1]];

  useEffect(() => {
    if (!page.number) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setCompleted(pageId, true); io.disconnect(); }
    }, { threshold: 0.6 });
    // only start watching after the reader has had time to actually read
    const t = setTimeout(() => el && io.observe(el), 4000);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pageId, page.number, setCompleted]);

  return (
    <div className="lend" ref={ref}>
      {page.number ? (
        <button className={`lend__state ${done ? 'is-done' : ''}`} onClick={() => { setCompleted(pageId, !done); if (!done && settings.uiSounds) playTone('done'); }} aria-pressed={done}>
          <span className="lend__check"><Icon name="Check" size={18} /></span>
          <span>
            <strong>{done ? 'Lesson complete' : 'Mark this lesson complete'}</strong>
            <small>{done ? 'Saved in your progress. Click to undo.' : 'Reaching the end of a lesson marks it automatically.'}</small>
          </span>
        </button>
      ) : <span />}
      {next && (
        <button className="btn btn--primary" onClick={() => openPage(next.id)}>
          Next: {next.short} <Icon name="ArrowRight" />
        </button>
      )}
    </div>
  );
}

/* Generic tab list with roving arrow-key focus */
export function Tabs({ tabs, value, onChange, label, className = '' }) {
  const refs = useRef([]);
  const onKey = (e, i) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + tabs.length) % tabs.length;
    onChange(tabs[n].id);
    refs.current[n]?.focus();
  };
  return (
    <div className={`tabs ${className}`} role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button
          key={t.id}
          ref={(el) => (refs.current[i] = el)}
          role="tab"
          aria-selected={value === t.id}
          tabIndex={value === t.id ? 0 : -1}
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => onKey(e, i)}
          className="tabs__tab"
        >
          {t.icon && <Icon name={t.icon} size={16} />} {t.label}
        </button>
      ))}
    </div>
  );
}
