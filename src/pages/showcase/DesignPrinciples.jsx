import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, LessonEnd, Tabs } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';

const page = PAGE_BY_ID['design-principles'];
const B = '#4352CF', L = '#C9B8F5', P = '#F2C6DA', A = '#B8E4DE', S = '#A9D8F5', K = '#292B38';

const PRINCIPLES = [
  { id: 'balance', name: 'Balance', def: 'The distribution of visual weight so a composition feels stable. Symmetrical balance mirrors both sides; asymmetrical balance uses different elements of equal weight.', ui: 'A hero section with text on one side and an image on the other; centered login forms use symmetry.',
    art: <g><path d="M160 40 v120" stroke="#CFCAE6" strokeDasharray="4 4" /><rect x="40" y="60" width="90" height="90" rx="10" fill={B} /><circle cx="215" cy="85" r="22" fill={P} /><circle cx="265" cy="125" r="22" fill={P} /><circle cx="215" cy="135" r="14" fill={L} /><path d="M100 175 h120" stroke={K} strokeWidth="3" /><path d="M160 175 l-10 14 h20 z" fill={K} /></g> },
  { id: 'contrast', name: 'Contrast', def: 'Placing opposite qualities together — light and dark, large and small, rounded and sharp — so elements stand apart.', ui: 'A strongly colored primary button next to a quiet secondary one; dark text on light backgrounds.',
    art: <g><rect x="30" y="40" width="130" height="120" fill={K} /><rect x="160" y="40" width="130" height="120" fill="#F7F5FF" /><circle cx="95" cy="100" r="34" fill="#fff" /><circle cx="225" cy="100" r="34" fill={K} /></g> },
  { id: 'emphasis', name: 'Emphasis', def: 'Making one element the focal point so it is noticed first, through size, color, contrast or isolation.', ui: 'The single call-to-action on a landing page, or a “Recommended” plan in a pricing table.',
    art: <g>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={50 + i * 55} cy="100" r={i === 2 ? 34 : 16} fill={i === 2 ? B : '#DCD7F0'} />)}</g> },
  { id: 'movement', name: 'Movement', def: 'The path the eye follows through a composition, guided by lines, shapes, direction and placement.', ui: 'A Z- or F-shaped reading path on a page; arrows and steps that lead toward the sign-up button.',
    art: <g><path d="M40 50 H260 L60 150 H280" fill="none" stroke={L} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /><circle cx="40" cy="50" r="12" fill={B} /><circle cx="260" cy="50" r="10" fill={S} /><circle cx="60" cy="150" r="10" fill={S} /><path d="M280 150 m-14 -12 l14 12 l-14 12" fill="none" stroke={B} strokeWidth="5" strokeLinecap="round" /></g> },
  { id: 'pattern', name: 'Pattern', def: 'The repetition of a visual element — a motif — across a surface.', ui: 'Product grids and card lists are patterns: each item repeats the same structure so it can be scanned quickly.',
    art: <g>{Array.from({ length: 4 }).map((_, r) => Array.from({ length: 7 }).map((__, c) => <rect key={`${r}${c}`} x={30 + c * 38} y={34 + r * 36} width="28" height="26" rx="6" fill={(r + c) % 2 ? L : S} />))}</g> },
  { id: 'rhythm', name: 'Rhythm', def: 'Repetition with variation in spacing or size that creates a sense of tempo, like a beat in music.', ui: 'Alternating image-left / image-right sections on a long page; consistent vertical spacing between sections.',
    art: <g>{[22, 40, 64, 40, 22, 40, 64].map((h, i) => <rect key={i} x={36 + i * 38} y={100 - h / 2} width="22" height={h} rx="6" fill={h === 64 ? B : P} />)}</g> },
  { id: 'unity', name: 'Unity', def: 'The sense that all parts belong together, created by consistent color, shape, type and style.', ui: 'One icon style, one corner radius and one palette across the whole product.',
    art: <g><rect x="30" y="40" width="80" height="120" rx="14" fill={L} /><rect x="120" y="40" width="80" height="55" rx="14" fill={S} /><rect x="120" y="105" width="80" height="55" rx="14" fill={A} /><rect x="210" y="40" width="80" height="120" rx="14" fill={P} /><circle cx="70" cy="80" r="14" fill="#fff" /><circle cx="250" cy="120" r="14" fill="#fff" /></g> },
  { id: 'proportion', name: 'Proportion', def: 'The size relationship between elements. Consistent ratios (like a type scale) feel harmonious.', ui: 'Headings sized from a scale (16 → 20 → 25 → 31 px), images in standard ratios (16:9, 4:3, 1:1).',
    art: <g>{[[30, 120, 20], [70, 120, 32], [124, 120, 50], [198, 120, 80]].map(([x, y, s]) => <rect key={x} x={x} y={y - s} width={s} height={s} rx="6" fill={s === 80 ? B : L} />)}<text x="160" y="160" textAnchor="middle" fontSize="12" fill="#55517B" fontFamily="Figtree Variable, sans-serif" fontWeight="700">each step × 1.6</text></g> },
  { id: 'hierarchy', name: 'Visual hierarchy', def: 'Arranging elements in order of importance so viewers understand what to look at first, second and third.', ui: 'Page title, then section headings, then body text, with the primary action most prominent.',
    art: <g><rect x="40" y="40" width="200" height="22" rx="5" fill={K} /><rect x="40" y="74" width="140" height="12" rx="5" fill="#8F86C2" /><rect x="40" y="96" width="220" height="8" rx="4" fill="#DCD7F0" /><rect x="40" y="110" width="200" height="8" rx="4" fill="#DCD7F0" /><rect x="40" y="134" width="90" height="28" rx="14" fill={B} /></g> },
];

export default function DesignPrinciples() {
  const [sel, setSel] = useState('balance');
  const p = PRINCIPLES.find((x) => x.id === sel);
  const i = PRINCIPLES.indexOf(p);
  return (
    <Artboard name="Artboard — Showcase · Principles of Design">
      <LessonHero page={page} bubble="Notice how each one guides your eye." />
      <div className="lbody">
        <Section id="principles" title="Nine principles of design" lead="Principles describe how the elements of design are arranged. Lesson 05 applies several of them to interfaces in detail.">
          <Tabs label="Principles of design" value={sel} onChange={setSel} tabs={PRINCIPLES.map((x) => ({ id: x.id, label: x.name }))} />
          <div className="inspector" role="tabpanel" key={p.id}>
            <svg className="inspector__art" viewBox="0 0 320 200" role="img" aria-label={`Illustration of ${p.name}`}>
              <rect width="320" height="200" rx="14" fill="#F7F5FF" />{p.art}
            </svg>
            <div className="inspector__text">
              <h3>{p.name}</h3>
              <p>{p.def}</p>
              <div className="inspector__ui"><Icon name="LayoutTemplate" size={16} /><span><strong>In UI design: </strong>{p.ui}</span></div>
              <div className="inspector__nav">
                <button className="btn btn--sm" disabled={i === 0} onClick={() => setSel(PRINCIPLES[i - 1].id)}><Icon name="ArrowLeft" /> Previous</button>
                <span>{i + 1} / {PRINCIPLES.length}</span>
                <button className="btn btn--sm" disabled={i === PRINCIPLES.length - 1} onClick={() => setSel(PRINCIPLES[i + 1].id)}>Next <Icon name="ArrowRight" /></button>
              </div>
            </div>
          </div>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
