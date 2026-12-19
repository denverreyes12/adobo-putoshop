import { useMemo, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, Takeaways, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { SHORTCUTS, TECHNIQUES } from '../../data/tips.js';

const page = PAGE_BY_ID.tips;
const mac = (k) => ({ Ctrl: '⌘ Cmd', Alt: '⌥ Option', Shift: '⇧ Shift' }[k] || k);

function ShortcutTable() {
  const [os, setOs] = useState(() => (/Mac|iPhone|iPad/.test(navigator.platform) ? 'mac' : 'win'));
  const [group, setGroup] = useState('All');
  const [q, setQ] = useState('');
  const groups = ['All', ...new Set(SHORTCUTS.map((s) => s.group))];
  const rows = SHORTCUTS.filter((s) => (group === 'All' || s.group === group) && s.action.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="sc">
      <div className="sc__bar">
        <label className="sc__search"><Icon name="Search" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter shortcuts…" aria-label="Filter shortcuts" /></label>
        <div className="sc__chips" role="group" aria-label="Shortcut group">
          {groups.map((g) => <button key={g} className="chip" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        <div className="seg" role="group" aria-label="Operating system">
          <button aria-pressed={os === 'win'} onClick={() => setOs('win')}>Windows</button>
          <button aria-pressed={os === 'mac'} onClick={() => setOs('mac')}>macOS</button>
        </div>
      </div>
      <div className="table-wrap">
        <table className="compare sc__table">
          <thead><tr><th scope="col">Action</th><th scope="col">Shortcut</th><th scope="col">Group</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3}>No shortcuts match “{q}”.</td></tr>}
            {rows.map((s) => (
              <tr key={s.action}>
                <td>{s.action}</td>
                <td className="sc__keys">{s.keys.map((k, i) => <span key={i}>{i > 0 && <span className="sc__plus">+</span>}<kbd>{os === 'mac' ? mac(k) : k}</kbd></span>)}</td>
                <td><span className="chip chip--blue">{s.group}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* --- Technique demos --- */
function MaskDemo() {
  const [reveal, setReveal] = useState(60);
  return (
    <div className="tdm">
      <div className="tdm__row">
        <div className="mask-stage" style={{ '--r': `${reveal}%` }}>
          <span className="mask-photo" />
          <span className="mask-shown" />
        </div>
        <div className="mask-thumbs">
          <span className="mask-thumb mask-thumb--img" />
          <Icon name="Link" size={12} />
          <span className="mask-thumb mask-thumb--mask" style={{ '--r': `${reveal}%` }} />
        </div>
      </div>
      <label className="tdm__slider">Mask gradient position <input type="range" min="0" max="100" value={reveal} onChange={(e) => setReveal(+e.target.value)} /></label>
      <p className="tdm__note">The photo layer is never changed: dragging back restores everything the mask hid.</p>
    </div>
  );
}
function SmartDemo() {
  const [smart, setSmart] = useState(false);
  const [cycles, setCycles] = useState(0);
  const blur = smart ? 0 : Math.min(6, cycles * 1.6);
  return (
    <div className="tdm">
      <div className="smart-stage">
        <span className="smart-logo" style={{ filter: `blur(${blur}px)` }}>Ap</span>
      </div>
      <div className="tdm__btns">
        <div className="seg" role="group" aria-label="Layer type">
          <button aria-pressed={!smart} onClick={() => { setSmart(false); setCycles(0); }}>Normal layer</button>
          <button aria-pressed={smart} onClick={() => { setSmart(true); setCycles(0); }}>Smart Object</button>
        </div>
        <button className="btn btn--sm" onClick={() => setCycles((c) => c + 1)}><Icon name="Scaling" /> Scale to 10% and back</button>
      </div>
      <p className="tdm__note">
        Resized {cycles} {cycles === 1 ? 'time' : 'times'}. {smart ? 'A Smart Object keeps the original data, so it stays sharp.' : cycles ? 'A normal layer throws away pixels each time it is shrunk, so it gets blurrier.' : 'Click the button to shrink and enlarge the layer.'}
      </p>
    </div>
  );
}
function AdjustDemo() {
  const [on, setOn] = useState(true);
  const [sat, setSat] = useState(-60);
  return (
    <div className="tdm">
      <div className="tdm__row">
        <div className="adj-stage" style={{ filter: on ? `saturate(${1 + sat / 100}) ` : 'none' }}>
          <span /><span /><span /><span />
        </div>
        <div className="adj-layers">
          <div className={`adj-layer ${on ? '' : 'is-off'}`}><button className="ld-eye" onClick={() => setOn((v) => !v)} aria-pressed={on} aria-label={on ? 'Hide adjustment layer' : 'Show adjustment layer'}><Icon name={on ? 'Eye' : 'EyeOff'} size={14} /></button><Icon name="SlidersHorizontal" size={13} /> Hue/Saturation</div>
          <div className="adj-layer"><span className="ld-eye"><Icon name="Eye" size={14} /></span><Icon name="Image" size={13} /> Photo (untouched)</div>
        </div>
      </div>
      <label className="tdm__slider">Saturation {sat > 0 ? `+${sat}` : sat} <input type="range" min="-100" max="100" value={sat} onChange={(e) => setSat(+e.target.value)} /></label>
      <p className="tdm__note">The adjustment lives on its own layer: hide it, change it or delete it at any time.</p>
    </div>
  );
}

function Techniques() {
  const [sel, setSel] = useState(TECHNIQUES[0].id);
  const t = useMemo(() => TECHNIQUES.find((x) => x.id === sel), [sel]);
  return (
    <div className="tech">
      <ul className="tech__list" role="tablist" aria-label="Techniques" aria-orientation="vertical">
        {TECHNIQUES.map((x) => (
          <li key={x.id}>
            <button role="tab" aria-selected={sel === x.id} onClick={() => setSel(x.id)} className="tech__item">
              <Icon name={x.icon} size={17} /> <span>{x.title}</span>
              {x.demo && <span className="tech__badge">Demo</span>}
            </button>
          </li>
        ))}
      </ul>
      <div className="tech__detail" role="tabpanel" key={t.id}>
        <h3 className="tech__title"><Icon name={t.icon} size={22} /> {t.title}</h3>
        <p className="tech__sum">{t.summary}</p>
        {t.demo === 'mask' && <MaskDemo />}
        {t.demo === 'smart' && <SmartDemo />}
        {t.demo === 'adjust' && <AdjustDemo />}
        <h4 className="tech__h">How to do it</h4>
        <ol className="tech__steps">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <div className="tech__dd">
          <div><h4 className="tech__h tech__h--do"><Icon name="Check" size={15} /> Do</h4><ul>{t.dos.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <div><h4 className="tech__h tech__h--dont"><Icon name="X" size={15} /> Avoid</h4><ul>{t.donts.map((s) => <li key={s}>{s}</li>)}</ul></div>
        </div>
      </div>
    </div>
  );
}

export default function L6Tips() {
  return (
    <Artboard name="Artboard — 06 Photoshop Tips and Tricks">
      <LessonHero page={page} bubble="These habits save hours. Trust me!" pose="think" />
      <div className="lbody">
        <Section id="shortcuts" title="Keyboard shortcuts" lead="Shortcuts are the quickest speed-up in Photoshop. Filter by group, search by action, and switch between Windows and macOS keys.">
          <ShortcutTable />
        </Section>
        <Section id="techniques" title="Techniques explorer" lead="Twelve practical techniques for UI work. Three of them include a live demonstration you can try.">
          <Techniques />
        </Section>
        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Try one new shortcut a day."
            items={[
              'Learn single-key tool shortcuts and Ctrl + J / G / T first.',
              'Name and group layers; your file should read like the page outline.',
              'Smart Objects, layer masks and adjustment layers keep every change reversible.',
              'Paragraph/Character Styles, swatches and Libraries keep type, color and components consistent.',
              'Export As produces correctly sized PNG, JPG, GIF or SVG assets, including 2× versions.',
            ]}
          />
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
