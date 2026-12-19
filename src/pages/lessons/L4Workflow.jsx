import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, Callout, Takeaways, LessonEnd, AssetSlot } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { WORKFLOW } from '../../data/workflow.js';
import { SCREENSHOTS } from '../../config/assets.js';

const page = PAGE_BY_ID.workflow;

/* A live mockup that builds itself as you move through the workflow */
function BuildPreview({ step }) {
  const s = step + 1; // 1-based stage number
  const on = (n) => s >= n;
  return (
    <div className={`bp ${on(8) ? 'bp--color' : ''} ${on(10) ? 'bp--refined' : ''}`} aria-hidden="true">
      {!on(3) && (
        <div className="bp-paper">
          {on(1) && <div className="bp-brief"><strong>Orbit Notes</strong><span>For: college students</span><span>Goal: sign up to plan the week</span></div>}
          {on(2) && <div className="bp-sketch"><i /><i className="t" /><i /><i /><i /></div>}
        </div>
      )}
      {on(3) && (
        <div className="bp-board">
          <span className="bp-name">Home – Desktop · 1440</span>
          <div className="bp-page">
            {on(4) && !on(12) && <span className="bp-cols">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</span>}
            <div className={`bp-nav ${on(5) ? 'is-real' : ''}`}>
              {on(5) ? (<><b className="bp-logo">Orbit</b><span className="bp-links"><i>Features</i><i>Pricing</i><i>About</i></span><span className="bp-btn bp-btn--sm">Sign up</span></>) : null}
            </div>
            <div className="bp-hero">
              {on(7) ? <span className="bp-h1">Plan your week in five minutes</span> : <span className="bp-bar w70" />}
              {on(7) ? <span className="bp-p">A calm planner for classes, deadlines and study sessions.</span> : <span className="bp-bar w50 thin" />}
              {on(6) ? <span className="bp-btn">Start free</span> : <span className="bp-bar w20" />}
            </div>
            <div className="bp-cards">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`bp-card ${on(6) ? 'is-real' : ''}`}>
                  {on(7) ? <><b>{['Timetable', 'Deadlines', 'Focus timer'][i]}</b><span>{['See every class at once.', 'Never miss a due date.', 'Study in short sprints.'][i]}</span></> : null}
                </div>
              ))}
            </div>
            {on(11) && (
              <span className="bp-review"><Icon name="Check" size={12} /> Contrast OK <Icon name="Check" size={12} /> CTA clear <Icon name="Check" size={12} /> Mobile checked</span>
            )}
            {on(12) && (
              <>
                <span className="bp-slice" style={{ left: '6%', top: '4%', width: '13%', height: '10%' }}>logo.svg</span>
                <span className="bp-slice" style={{ left: '6%', top: '58%', width: '28%', height: '34%' }}>card@2x.png</span>
              </>
            )}
          </div>
        </div>
      )}
      {on(9) && (
        <div className="bp-layers">
          <span className="label">Layers</span>
          {['Footer', 'Features', 'Hero', 'Header'].map((g) => <span key={g}><Icon name="Folder" size={12} /> {g}</span>)}
        </div>
      )}
      {on(8) && (
        <div className="bp-swatches">{['#4352CF', '#C9B8F5', '#F2C6DA', '#292B38', '#F7F4F1'].map((c) => <i key={c} style={{ background: c }} />)}</div>
      )}
    </div>
  );
}

function Stepper() {
  const [i, setI] = useState(0);
  const st = WORKFLOW[i];
  const pct = ((i + 1) / WORKFLOW.length) * 100;
  return (
    <div className="stepper">
      <div className="stepper__top">
        <div className="stepper__prog">
          <span>Step {i + 1} of {WORKFLOW.length}</span>
          <div className="meter meter--full" aria-hidden="true"><span style={{ transform: `scaleX(${pct / 100})` }} /></div>
        </div>
        <ol className="stepper__dots" aria-label="Workflow steps">
          {WORKFLOW.map((w, n) => (
            <li key={w.title}>
              <button
                className={`stepper__dot ${n === i ? 'is-current' : n < i ? 'is-past' : ''}`}
                onClick={() => setI(n)}
                aria-current={n === i ? 'step' : undefined}
                aria-label={`Step ${n + 1}: ${w.title}`}
                title={w.title}
              >{n + 1}</button>
            </li>
          ))}
        </ol>
      </div>
      <div className="stepper__body">
        <div className="stepper__text" aria-live="polite">
          <h3 className="stepper__title"><span>{String(i + 1).padStart(2, '0')}</span>{st.title}</h3>
          <dl className="stepper__dl">
            <div><dt>What to do</dt><dd>{st.what}</dd></div>
            <div><dt>Why it matters</dt><dd>{st.why}</dd></div>
            <div><dt>Photoshop tools involved</dt><dd className="stepper__tools">{st.tools.map((t) => <span key={t} className="chip chip--blue">{t}</span>)}</dd></div>
            <div><dt>Design considerations</dt><dd><ul>{st.considerations.map((c) => <li key={c}>{c}</li>)}</ul></dd></div>
            <div className="stepper__out"><dt><Icon name="PackageCheck" size={15} /> Expected output</dt><dd>{st.output}</dd></div>
          </dl>
        </div>
        <div className="stepper__visual">
          <BuildPreview step={i} />
          <span className="demo__note">Illustrative mockup of the example project, updated at each step.</span>
        </div>
      </div>
      <div className="stepper__nav">
        <button className="btn" onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}><Icon name="ArrowLeft" /> Previous step</button>
        <button className="btn btn--primary" onClick={() => setI((n) => Math.min(WORKFLOW.length - 1, n + 1))} disabled={i === WORKFLOW.length - 1}>Next step <Icon name="ArrowRight" /></button>
      </div>
    </div>
  );
}

const CHECK = [
  'Artboards named and sized correctly (desktop and mobile).',
  'Every layer named; layers grouped by page section.',
  'Text uses saved character/paragraph styles; body text ≥ 16 px.',
  'Colors come from the saved palette; text contrast ≥ 4.5 : 1.',
  'Buttons have hover, pressed and disabled states designed.',
  'Spacing follows the grid and spacing unit.',
  'Assets exported at 1× and 2× with clear file names.',
];

function Checklist() {
  const [done, setDone] = useState([]);
  return (
    <div className="checklist">
      <div className="checklist__head"><strong>Hand-off checklist</strong><span>{done.length}/{CHECK.length} done</span></div>
      <ul>
        {CHECK.map((c) => (
          <li key={c}>
            <label>
              <input type="checkbox" checked={done.includes(c)} onChange={(e) => setDone((d) => (e.target.checked ? [...d, c] : d.filter((x) => x !== c)))} />
              <span className="checklist__box" aria-hidden="true"><Icon name="Check" size={13} /></span>
              <span>{c}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function L4Workflow() {
  return (
    <Artboard name="Artboard — 04 UI Design Workflow">
      <LessonHero page={page} bubble="Now let’s apply what we’ve learned." />
      <div className="lbody">
        <Section id="overview" title="The process at a glance">
          <Prose>
            <p>
              Designing an interface is not one big creative leap; it is a sequence of smaller decisions, each building on the
              last. The twelve steps below follow a single example project — <strong>Orbit Notes</strong>, a study-planner website
              for college students — from a blank brief to exported assets. The phases group naturally into four stages:
            </p>
          </Prose>
          <div className="phases">
            {[['Plan', '1–2', 'Purpose, audience, structure'], ['Set up', '3–4', 'Artboards, grids, guides'], ['Design', '5–8', 'Navigation, components, type, color'], ['Finish', '9–12', 'Organize, refine, review, export']].map(([t, n, d]) => (
              <div key={t} className="phase"><strong>{t}</strong><span className="phase__n">Steps {n}</span><span>{d}</span></div>
            ))}
          </div>
        </Section>

        <Section id="stepper" title="Step-by-step workflow" lead="Use the numbered buttons or Next step to move through the process. Watch the mockup on the right build up as you go.">
          <Stepper />
          <div className="shots">
            <AssetSlot src={SCREENSHOTS.artboardSetup} alt="New document dialog with web preset" path="lessons/workflow/artboard-setup.png" label="Screenshot: New Document with a Web preset" ratio="4 / 3" />
            <AssetSlot src={SCREENSHOTS.layersOrganized} alt="Organized layers panel" path="lessons/workflow/layers-organized.png" label="Screenshot: organized Layers panel" ratio="4 / 3" />
            <AssetSlot src={SCREENSHOTS.exportDialog} alt="Export As dialog" path="lessons/workflow/export-as.png" label="Screenshot: Export As dialog" ratio="4 / 3" />
          </div>
        </Section>

        <Section id="checklist" title="Before you hand off">
          <Prose><p>Run through this list before you share the file with developers or submit it. Tick each item as you check your own design.</p></Prose>
          <Checklist />
          <Callout type="tip">
            Save a copy of your file before big changes (File → Save As with a version number, like <em>home-v03.psd</em>). Cloud
            documents also keep a version history you can restore from.
          </Callout>
        </Section>

        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Remember: plan first, polish last."
            items={[
              'Start with purpose and audience; structure comes before visuals.',
              'Set up artboards, grids and guides before designing — they make every later step easier.',
              'Build navigation and components as reusable shape and type layers, then apply a type scale and a limited palette.',
              'Organize layers by page section, refine details, and review with fresh eyes.',
              'Export correctly sized, well-named assets so the design can be built accurately.',
            ]}
          />
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
