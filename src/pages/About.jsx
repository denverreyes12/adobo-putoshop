import { useRef } from 'react';
import Icon from '../components/Icon.jsx';
import AppIcon from '../components/AppIcon.jsx';
import Wordmark from '../components/Wordmark.jsx';
import { Artboard, Section } from '../components/LessonKit.jsx';
import { BRAND } from '../config/assets.js';
import { CREATORS, PROJECT } from '../data/creators.js';
import { LESSONS, SHOWCASE } from '../data/pages.js';
import { useApp } from '../hooks/AppContext.jsx';

/* Holographic creator badge. The sheen follows the pointer (fine pointers only). */
function CreatorBadge({ c, index }) {
  const ref = useRef(null);
  const { reducedMotion } = useApp();
  const onMove = (e) => {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--mx', `${x * 100}%`);
    ref.current.style.setProperty('--my', `${y * 100}%`);
    ref.current.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 8}deg) rotateX(${(0.5 - y) * 8}deg)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  const initials = c.name.split(' ').map((n) => n[0]).join('');

  return (
    <article className="badge" ref={ref} onPointerMove={onMove} onPointerLeave={reset}>
      <div className="badge__rim">
        <div className="badge__inner">
          <span className="badge__sheen" aria-hidden="true" />
          <header className="badge__top">
            <span className="badge__id">Creator · 0{index + 1}</span>
            <AppIcon size={26} title="" />
          </header>
          <div className="badge__photo">
            {c.photo ? <img src={c.photo} alt={`Portrait of ${c.name}`} /> : (
              <div className="badge__ph" role="img" aria-label={`Photo placeholder for ${c.name}`}>
                <span>{initials}</span>
                <small>Photo: assets/creators/{c.id}/</small>
              </div>
            )}
          </div>
          <h3 className="badge__name">{c.name}</h3>
          <p className="badge__role">{c.role} · {BRAND.course}</p>
          <div className="badge__fields">
            <div className="badge__field">
              <span className="badge__k">Bio</span>
              {c.bio ? <p>{c.bio}</p> : <p className="badge__todo">Short biography to be added by {c.name.split(' ')[0]}.</p>}
            </div>
            <div className="badge__field">
              <span className="badge__k">About</span>
              {c.description ? <p>{c.description}</p> : <p className="badge__todo">Individual description to be added.</p>}
            </div>
            <div className="badge__field">
              <span className="badge__k">Contributions</span>
              {c.contributions.length ? (
                <ul className="badge__chips">{c.contributions.map((x) => <li key={x}>{x}</li>)}</ul>
              ) : <p className="badge__todo">Contributions to be listed.</p>}
            </div>
          </div>
          <footer className="badge__links">
            {c.links.length ? c.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn btn--sm">{l.label} <Icon name="ArrowUpRight" /></a>
            )) : <span className="badge__todo">Portfolio / social links (optional)</span>}
          </footer>
          <span className="badge__barcode" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

export default function About() {
  const { openPage } = useApp();
  return (
    <Artboard name="Artboard — About Us" className="artboard-wrap--about">
      <header className="about-hero">
        <div className="about-hero__space" aria-hidden="true">
          <span className="ring ring--1" /><span className="ring ring--2" /><span className="ring ring--3" />
          <span className="planet" />
        </div>
        <div className="about-hero__text">
          <h1 className="about-hero__title">About us</h1>
          <p className="about-hero__lead">
            <Wordmark /> is a collaborative project by <strong>{BRAND.creators[0]}</strong> and <strong>{BRAND.creators[1]}</strong> for {BRAND.course}.
          </p>
        </div>
        <div className="about-hero__icon"><AppIcon size={120} /></div>
      </header>

      <div className="lbody">
        <Section id="project" title="The project">
          <div className="about-grid">
            <div className="about-desc">
              {PROJECT.description.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <h3 className="sub-h">Purpose</h3>
              <p>{PROJECT.purpose}</p>
            </div>
            <dl className="spec-sheet" aria-label="Project information">
              <div className="spec-sheet__head"><AppIcon size={22} title="" /><span>Project info</span></div>
              <div><dt>Title</dt><dd>{PROJECT.title}</dd></div>
              <div><dt>Tagline</dt><dd>{BRAND.tagline}</dd></div>
              <div><dt>Course</dt><dd>{BRAND.course}</dd></div>
              <div><dt>Topic</dt><dd>{BRAND.topic}</dd></div>
              <div><dt>Creators</dt><dd>{BRAND.creators.join(' & ')}</dd></div>
              <div><dt>Contents</dt><dd>{LESSONS.length} lessons · {SHOWCASE.length} showcase pages</dd></div>
              <div><dt>Built with</dt><dd>React, Vite, CSS, Lucide icons</dd></div>
            </dl>
          </div>
          <div className="objectives">
            <h3 className="sub-h">Objectives</h3>
            <ol>{PROJECT.objectives.map((o, i) => <li key={o}><span>{String(i + 1).padStart(2, '0')}</span>{o}</li>)}</ol>
          </div>
        </Section>

        <Section id="creators" title="Creators">
          <div className="badges">{CREATORS.map((c, i) => <CreatorBadge key={c.id} c={c} index={i} />)}</div>
        </Section>

        <Section id="credits" title="Credits">
          <div className="credits">
            <div className="credits__roll">
              <div><span>Concept, content &amp; design</span><strong>{BRAND.creators.join(' · ')}</strong></div>
              <div><span>Presenter</span><strong>{BRAND.creators[0]}</strong></div>
              <div><span>Course</span><strong>{BRAND.course}</strong></div>
              <div><span>Typefaces</span><strong>Cageroll · Protomo · Synkopy · Figtree</strong></div>
              <div><span>Icons</span><strong>Lucide (ISC license)</strong></div>
              <div><span>Acknowledgments</span><strong className={PROJECT.acknowledgments ? '' : 'badge__todo'}>{PROJECT.acknowledgments || 'To be added by the creators.'}</strong></div>
            </div>
            <p className="credits__legal">
              Adobe and Photoshop are trademarks of Adobe Inc. Adobo PutoShop is an independent student project, not affiliated with or endorsed by Adobe.
            </p>
            <div className="finish__actions">
              <button className="btn btn--primary" onClick={() => openPage('overview')}><Icon name="BookOpen" /> Back to the lessons</button>
              <button className="btn" onClick={() => openPage('references')}><Icon name="BookMarked" /> References</button>
            </div>
          </div>
        </Section>
      </div>
    </Artboard>
  );
}
