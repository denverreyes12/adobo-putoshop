import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, LessonEnd, Tabs } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';

const page = PAGE_BY_ID['design-elements'];

const ELEMENTS = [
  { id: 'line', name: 'Line', def: 'A mark connecting two points. Lines can be straight, curved, thick, thin, solid or dashed.', ui: 'Dividers between list items, underlines on links and active tabs, borders on inputs, and lines in charts.',
    art: <g fill="none" stroke="#4352CF" strokeLinecap="round"><path d="M30 40 H290" strokeWidth="2" /><path d="M30 80 H290" strokeWidth="6" /><path d="M30 120 H290" strokeWidth="3" strokeDasharray="10 8" /><path d="M30 165 C 100 120, 200 210, 290 160" strokeWidth="4" stroke="#C9B8F5" /></g> },
  { id: 'shape', name: 'Shape', def: 'A flat, two-dimensional area defined by edges: geometric (circle, square) or organic (free-form).', ui: 'Buttons (rounded rectangles), avatars (circles), cards, badges and icons are all shapes.',
    art: <g><rect x="30" y="50" width="80" height="80" rx="10" fill="#4352CF" /><circle cx="170" cy="90" r="42" fill="#F2C6DA" /><path d="M240 130 L270 50 L300 130 Z" fill="#B8E4DE" /><rect x="40" y="160" width="120" height="28" rx="14" fill="#C9B8F5" /></g> },
  { id: 'form', name: 'Form', def: 'A three-dimensional object, or the illusion of one created with light, shadow and perspective.', ui: 'Shadows that lift cards off the page, glossy buttons that look pressable, and 3D illustrations.',
    art: <g><defs><radialGradient id="de-sph" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#AEB8F7" /><stop offset="1" stopColor="#4352CF" /></radialGradient></defs><ellipse cx="110" cy="178" rx="58" ry="10" fill="rgba(41,43,56,.15)" /><circle cx="110" cy="105" r="64" fill="url(#de-sph)" /><path d="M210 80 l50 -24 l50 24 v60 l-50 24 l-50 -24 z" fill="#C9B8F5" /><path d="M210 80 l50 24 l50 -24 l-50 -24 z" fill="#E7E0FC" /><path d="M260 104 v60 l50 -24 v-60 z" fill="#A592E6" /></g> },
  { id: 'color', name: 'Color', def: 'Hue, saturation and lightness. Color sets mood, identifies brands and directs attention.', ui: 'A brand color for primary actions, neutrals for text and backgrounds, and red/green for errors and success.',
    art: <g>{['#C9B8F5', '#AEB8F7', '#A9D8F5', '#B8E4DE', '#F2C6DA', '#4352CF', '#292B38'].map((c, i) => <rect key={c} x={24 + i * 40} y="50" width="34" height="100" rx="8" fill={c} />)}</g> },
  { id: 'texture', name: 'Texture', def: 'The surface quality of an object — how it feels, or would feel — such as rough, smooth, glossy or grainy.', ui: 'Subtle gloss on buttons, frosted glass panels, paper grain in illustrations. Used lightly, it adds richness without clutter.',
    art: <g><defs><pattern id="de-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2" fill="#AEB8F7" /></pattern><pattern id="de-lines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="8" fill="#F2C6DA" /></pattern><linearGradient id="de-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient></defs><rect x="24" y="40" width="80" height="120" rx="12" fill="url(#de-dots)" /><rect x="120" y="40" width="80" height="120" rx="12" fill="url(#de-lines)" /><rect x="216" y="40" width="80" height="120" rx="12" fill="#4352CF" /><rect x="216" y="40" width="80" height="60" rx="12" fill="url(#de-gloss)" /></g> },
  { id: 'space', name: 'Space', def: 'The area around and between elements. Positive space holds content; negative (white) space is empty.', ui: 'Margins and padding, gaps between cards, and room around a call-to-action so it stands out.',
    art: <g><rect x="24" y="30" width="130" height="140" rx="10" fill="#fff" stroke="#CFCAE6" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="32" y={38 + i * 22} width="114" height="18" rx="3" fill="#C9B8F5" />)}<rect x="170" y="30" width="130" height="140" rx="10" fill="#fff" stroke="#CFCAE6" /><rect x="190" y="60" width="90" height="12" rx="4" fill="#292B38" /><rect x="190" y="82" width="70" height="8" rx="4" fill="#CFCAE6" /><rect x="190" y="120" width="60" height="22" rx="11" fill="#4352CF" /></g> },
  { id: 'value', name: 'Value', def: 'How light or dark a color is. Value contrast is what makes shapes and text visible.', ui: 'Dark text on light backgrounds, lighter secondary text, and darker hover states for buttons.',
    art: <g>{['#F4F2FB', '#DCD7F0', '#B9B1DE', '#8F86C2', '#6B62A0', '#4A4378', '#292B38'].map((c, i) => <rect key={c} x={24 + i * 40} y="60" width="40" height="80" fill={c} />)}<text x="160" y="175" textAnchor="middle" fontSize="13" fill="#55517B" fontFamily="Figtree Variable, sans-serif" fontWeight="700">light → dark</text></g> },
];

function ElementsInUI() {
  const [hl, setHl] = useState('line');
  return (
    <div className="eui">
      <div className="eui__chips" role="group" aria-label="Highlight an element">
        {ELEMENTS.map((e) => <button key={e.id} className="chip" aria-pressed={hl === e.id} onClick={() => setHl(e.id)}>{e.name}</button>)}
      </div>
      <div className={`eui__mock hl-${hl}`} aria-hidden="true">
        <div className="eui__nav"><b>Orbit</b><span className="eui__link">Courses</span><span>Planner</span></div>
        <div className="eui__body">
          <div className="eui__text"><b className="eui__h">Plan your week</b><span className="eui__p">A calm study planner for busy students.</span><span className="eui__btn">Start free</span></div>
          <span className="eui__orb" />
        </div>
        <div className="eui__cards"><span /><span /><span /></div>
      </div>
      <p className="eui__note">{{
        line: 'Lines: the navigation divider and the underline on the active link.',
        shape: 'Shapes: the pill button, the cards and the circle.',
        form: 'Form: the shaded sphere and the shadows lifting the cards.',
        color: 'Color: the brand blue marks the main action; pastels decorate.',
        texture: 'Texture: the glossy highlight on the button and sphere.',
        space: 'Space: generous padding around the headline and gaps between cards.',
        value: 'Value: dark headline, lighter paragraph — value contrast creates hierarchy.',
      }[hl]}</p>
    </div>
  );
}

export default function DesignElements() {
  const [sel, setSel] = useState('line');
  const e = ELEMENTS.find((x) => x.id === sel);
  return (
    <Artboard name="Artboard — Showcase · Elements of Design">
      <LessonHero page={page} bubble="These are the building blocks." />
      <div className="lbody">
        <Section id="elements" title="The seven elements" lead="Every interface — and every poster, photo and painting — is built from these seven elements. Select one to see it on its own.">
          <Tabs label="Design elements" value={sel} onChange={setSel} tabs={ELEMENTS.map((x) => ({ id: x.id, label: x.name }))} />
          <div className="inspector" role="tabpanel" key={e.id}>
            <svg className="inspector__art" viewBox="0 0 320 200" role="img" aria-label={`Illustration of ${e.name}`}>
              <rect width="320" height="200" rx="14" fill="#F7F5FF" />{e.art}
            </svg>
            <div className="inspector__text">
              <h3>{e.name}</h3>
              <p>{e.def}</p>
              <div className="inspector__ui"><Icon name="LayoutTemplate" size={16} /><span><strong>In UI design: </strong>{e.ui}</span></div>
            </div>
          </div>
        </Section>
        <Section id="in-ui" title="Elements in one interface" lead="All seven elements appear together in even a simple screen. Highlight each one.">
          <ElementsInUI />
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
