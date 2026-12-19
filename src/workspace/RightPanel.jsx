import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useApp, playTone } from '../hooks/AppContext.jsx';
import { toolSlug } from '../data/tools.js';

/* "Properties" panel: overview, outline, key concepts, related tools, quick tip, progress. */
const SWATCHES = ['--lavender', '--periwinkle', '--baby-blue', '--pink', '--aqua', '--powder', '--silver', '--deep-violet', '--charcoal', '--accent', '--indigo', '--warm-white'];
const GRADIENTS = [['--lavender', '--baby-blue'], ['--pink', '--lavender'], ['--periwinkle', '--accent'], ['--aqua', '--powder'], ['--baby-blue', '--pink']];

/* Collapsible Photoshop-style panel group with tabs, « » collapse and ≡ menu. */
function PanelGroup({ tabs, children, grow }) {
  const [tab, setTab] = useState(0);
  const [shut, setShut] = useState(false);
  return (
    <section className={`pgroup ${grow ? 'pgroup--grow' : ''} ${shut ? 'is-shut' : ''}`}>
      <div className="pgroup__head" role="tablist">
        {tabs.map((t, i) => (
          <button key={t} role="tab" aria-selected={tab === i} className={`panel-tab ${tab === i ? 'is-active' : ''}`} onClick={() => { setTab(i); setShut(false); }}>{t}</button>
        ))}
        <button className="panel-menu" onClick={() => setShut((v) => !v)} aria-expanded={!shut} aria-label={shut ? `Expand ${tabs[0]} panel` : `Collapse ${tabs[0]} panel`}>{shut ? '»' : '«'}</button>
        <span className="panel-menu" aria-hidden="true">≡</span>
      </div>
      {!shut && <div className="pgroup__body">{children(tab)}</div>}
    </section>
  );
}

export default function RightPanel({ page, kind, open, activeSection, onSection, onClose, hidden = [], onToggleLayer, onTogglePanel }) {
  const { openPage, progress, setCompleted, settings, setSetting } = useApp();
  const [fg, setFg] = useState('--accent');
  const isLesson = kind === 'lesson';
  const done = progress.completed.includes(page.id);

  const layers = [...(page.sections || [])].reverse();
  return (
    <>
    <nav className="iconstrip" aria-label="Panel shortcuts">
      <button className="iconstrip__btn" onClick={onTogglePanel} aria-pressed={open} aria-label={open ? 'Collapse panels' : 'Expand panels'}>{open ? '»' : '«'}</button>
      <button className="iconstrip__btn" onClick={() => openPage('references')} aria-label="References"><Icon name="BookMarked" size={15} /></button>
      <button className="iconstrip__btn" onClick={() => openPage('tips')} aria-label="Tips and tricks"><Icon name="Lightbulb" size={15} /></button>
      <button className="iconstrip__btn" onClick={() => openPage('video')} aria-label="Video tutorial"><Icon name="Film" size={15} /></button>
      <button className="iconstrip__btn" onClick={() => openPage('about')} aria-label="About us"><Icon name="Users" size={15} /></button>
    </nav>
    <aside className="rpanel" aria-label="Panels" hidden={!open}>
      <PanelGroup tabs={['Color', 'Swatches', 'Gradients']}>
        {(t) => t === 0 ? (
          <div className="pcolor">
            <div className="pcolor__field" style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, var(${fg}))` }} />
            <div className="pcolor__hue" />
            <code className="pcolor__val">{fg.replace('--', '')}</code>
          </div>
        ) : t === 1 ? (
          <div className="pswatches">{SWATCHES.map((v) => <button key={v} style={{ background: `var(${v})` }} aria-label={v.replace('--', '')} aria-pressed={fg === v} onClick={() => setFg(v)} />)}</div>
        ) : (
          <div className="pgrads">{GRADIENTS.map(([x, y]) => <span key={x + y} style={{ background: `linear-gradient(90deg, var(${x}), var(${y}))` }} />)}</div>
        )}
      </PanelGroup>
      <PanelGroup tabs={['Properties', 'Adjustments', 'Libraries']} grow>
        {(t) => t === 1 ? (
          <div className="rp-block padjust">
            {[['Show presenter', 'showPresenter'], ['Reduce motion', 'reduceMotion'], ].map(([l, k]) => (
              <label key={k}><input type="checkbox" checked={!!settings[k]} onChange={(e) => setSetting(k, e.target.checked)} /> {l}</label>
            ))}
          </div>
        ) : t === 2 ? (
          <div className="rp-block">
            <ul className="rp-tools">
              {['Multimedia', 'Design Elements', 'Design Principles', 'Raster vs. Vector', 'Photo Editing', 'Computer Graphics', 'Video Editing'].map((n, i) => (
                <li key={n}><button onClick={() => openPage(['multimedia', 'design-elements', 'design-principles', 'raster-vector', 'photo-editing', 'computer-graphics', 'video-editing'][i])}><Icon name="GalleryHorizontalEnd" size={14} /> {n}</button></li>
              ))}
            </ul>
          </div>
        ) : (
      <div className="rpanel__scroll">
        <section className="rp-block">
          <h2 className="rp-title">{isLesson ? `Lesson 0${page.number}` : 'This page'}</h2>
          <p className="rp-summary">{page.summary}</p>
          {isLesson && <p className="rp-meta"><Icon name="Clock" size={14} /> About {page.minutes} minutes</p>}
        </section>

        {page.sections?.length > 0 && (
          <section className="rp-block">
            <h3 className="label rp-h">Outline</h3>
            <ol className="outline">
              {page.sections.map((s) => (
                <li key={s.id}>
                  <button className={activeSection === s.id ? 'is-active' : ''} onClick={() => onSection(s.id)} aria-current={activeSection === s.id ? 'location' : undefined}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </section>
        )}

        {page.keyConcepts?.length > 0 && (
          <section className="rp-block">
            <h3 className="label rp-h">Key concepts</h3>
            <div className="rp-chips">{page.keyConcepts.map((k) => <span key={k} className="chip">{k}</span>)}</div>
          </section>
        )}

        {page.relatedTools?.length > 0 && (
          <section className="rp-block">
            <h3 className="label rp-h">Related Photoshop tools</h3>
            <ul className="rp-tools">
              {page.relatedTools.map((t) => (
                <li key={t}>
                  <button onClick={() => openPage('tools', `tool-${toolSlug(t)}`)}>
                    <Icon name="Wrench" size={14} /> {t} <Icon name="ArrowUpRight" size={14} className="rp-tools__go" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.tip && (
          <section className="rp-block rp-tip">
            <h3 className="label rp-h"><Icon name="Lightbulb" size={14} /> Quick tip</h3>
            <p>{page.tip}</p>
          </section>
        )}

        {isLesson && (
          <section className="rp-block">
            <h3 className="label rp-h">Your progress</h3>
            <button
              className={`btn ${done ? '' : 'btn--primary'} rp-complete`}
              onClick={() => { setCompleted(page.id, !done); if (!done && settings.uiSounds) playTone('done'); }}
              aria-pressed={done}
            >
              <Icon name={done ? 'CircleCheck' : 'Circle'} /> {done ? 'Completed — undo' : 'Mark lesson complete'}
            </button>
          </section>
        )}
      </div>
        )}
      </PanelGroup>
      <PanelGroup tabs={['Layers', 'Channels', 'Paths']}>
        {(t) => t === 0 ? (
          <ul className="layers" aria-label="Lesson sections as layers">
            {layers.length === 0 && <li className="layers__empty">No layers on this page</li>}
            {layers.map((s, i) => {
              const off = hidden.includes(s.id);
              return (
                <li key={s.id} className={`layers__row ${activeSection === s.id ? 'is-active' : ''} ${off ? 'is-off' : ''}`}>
                  <button className="layers__eye" onClick={() => onToggleLayer(s.id)} aria-pressed={!off} aria-label={off ? `Show ${s.title}` : `Hide ${s.title}`}><Icon name={off ? 'EyeOff' : 'Eye'} size={13} /></button>
                  <button className="layers__name" onClick={() => onSection(s.id)}>
                    <span className="layers__thumb" aria-hidden="true" style={{ background: `linear-gradient(135deg, var(${SWATCHES[i % 6]}), #fff)` }} />
                    {s.title}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : t === 1 ? (
          <ul className="layers">{['RGB', 'Red', 'Green', 'Blue'].map((c) => <li key={c} className="layers__row"><span className="layers__eye"><Icon name="Eye" size={13} /></span><span className="layers__name"><span className={`layers__thumb ch-${c.toLowerCase()}`} />{c}</span></li>)}</ul>
        ) : (
          <ul className="layers">{(page.sections || []).map((s) => <li key={s.id} className="layers__row"><button className="layers__name" onClick={() => onSection(s.id)}><Icon name="Spline" size={13} /> {s.title} path</button></li>)}</ul>
        )}
      </PanelGroup>
    </aside>
    </>
  );
}
