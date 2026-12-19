import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import Presenter from '../../components/Presenter.jsx';
import { Artboard, LessonHero, Section, Prose, Callout, Takeaways, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';

const page = PAGE_BY_ID.principles;

const PRINCIPLES = [
  {
    id: 'hierarchy', name: 'Visual hierarchy',
    def: 'Arranging elements so their visual weight matches their importance, guiding the eye in the order you intend.',
    why: 'Users scan before they read. Without hierarchy everything competes for attention and nothing wins.',
    apply: 'Use size, weight, color, contrast and position: the page title is largest, the primary button is the strongest color, supporting text is smaller and lighter.',
    example: 'On a product card, the product name and price should be noticed before the shipping details.',
  },
  {
    id: 'consistency', name: 'Consistency',
    def: 'Similar elements look and behave the same way throughout the product, and follow familiar conventions.',
    why: 'Once users learn one button, they understand them all. Consistency reduces learning and builds trust.',
    apply: 'Reuse the same components, corner radii, colors, icon style and wording. In Photoshop, Smart Objects, Libraries and saved styles enforce this.',
    example: 'Every primary button is the same blue pill with white text, on every page.',
  },
  {
    id: 'alignment', name: 'Alignment',
    def: 'Placing elements so their edges or centers line up along shared invisible lines.',
    why: 'Aligned layouts look organized and are faster to scan; misalignment looks careless even when users cannot say why.',
    apply: 'Align to a column grid and guides. Left-align text blocks and form labels for easy reading; use Photoshop’s Align buttons rather than dragging by eye.',
    example: 'Labels, inputs and the submit button of a form all share one left edge.',
  },
  {
    id: 'contrast', name: 'Contrast',
    def: 'The difference between elements — in color, lightness, size or shape — that makes them distinguishable.',
    why: 'Contrast makes text readable and makes important elements stand out. Low contrast fails people with low vision and anyone using a phone in sunlight.',
    apply: 'Follow WCAG: a contrast ratio of at least 4.5 : 1 for normal text and 3 : 1 for large text (about 24 px, or 18.5 px bold). Use contrast to separate the primary action from secondary ones.',
    example: 'Dark text on a light background for body copy; one high-contrast button per screen.',
  },
  {
    id: 'balance', name: 'Balance',
    def: 'Distributing visual weight so the layout feels stable — symmetrically (mirrored) or asymmetrically (different elements of equal weight).',
    why: 'An unbalanced layout feels like it is tipping over, pulling attention to one side and leaving empty, awkward areas.',
    apply: 'Balance a large image on one side with a heading, text and button on the other. Large, dark and saturated elements weigh more than small, light ones.',
    example: 'A hero section with copy on the left and an illustration on the right.',
  },
  {
    id: 'proximity', name: 'Proximity',
    def: 'Placing related items close together and unrelated items further apart, so grouping is visible without borders.',
    why: 'People perceive nearby items as belonging together (a Gestalt principle). Good spacing communicates structure for free.',
    apply: 'Keep a label close to its field; put more space between groups than within them. Use a spacing scale (8, 16, 24, 32 px…) consistently.',
    example: 'The “Shipping” fields form one group with a clear gap before the “Payment” fields.',
  },
  {
    id: 'simplicity', name: 'Simplicity',
    def: 'Including only what helps users reach their goal, and removing or hiding the rest.',
    why: 'Every extra element is something to read and decide about. Fewer choices make decisions faster (Hick’s Law).',
    apply: 'Prioritize content, limit navigation items, use plain language and progressive disclosure (show advanced options only when needed).',
    example: 'A sign-up form that asks only for email and password, with optional details later.',
  },
  {
    id: 'accessibility', name: 'Accessibility',
    def: 'Designing so people with different abilities — vision, hearing, motor, cognitive — can perceive, understand and use the interface.',
    why: 'Around 1 in 6 people worldwide live with a significant disability (WHO). Accessible design also helps everyone: captions in noisy places, large targets on small phones.',
    apply: 'Sufficient contrast, text labels with icons, meaning not conveyed by color alone, visible focus states, large touch targets and readable font sizes.',
    example: 'An error shows a red border, an icon and a written message — not just a red border.',
  },
  {
    id: 'feedback', name: 'User feedback',
    def: 'The interface responds to every action so users know it was received and what happened.',
    why: 'Without feedback users repeat actions, worry, or give up. “Visibility of system status” is the first of Nielsen’s usability heuristics.',
    apply: 'Design hover and pressed states, loading indicators, success and error messages. In Photoshop, draw each state as its own layer or artboard.',
    example: 'A “Save” button changes to “Saving…” then “Saved ✓”.',
  },
  {
    id: 'navigation', name: 'Navigation and usability',
    def: 'Making it easy to know where you are, where you can go and how to get back.',
    why: 'If users cannot find content, it may as well not exist. Clear navigation is one of the strongest drivers of usability.',
    apply: 'Use clear, familiar labels, highlight the current page, keep navigation in the same place on every page, and add breadcrumbs on deep sites.',
    example: 'The current page is underlined in the menu and a breadcrumb shows Home › Courses › UI Design.',
  },
];

/* --- tiny mockups for "without" (bad) and "with" (good) --- */
function Mock({ id, good }) {
  const [saved, setSaved] = useState('idle');
  switch (id) {
    case 'hierarchy':
      return good ? (
        <div className="pm pm-card"><span className="pm-img" /><b className="pm-t1">Wireless Headphones</b><b className="pm-price">₱2,499</b><span className="pm-meta">Free shipping · 4.8 ★</span><span className="pm-cta">Add to cart</span></div>
      ) : (
        <div className="pm pm-card pm-flat"><span className="pm-img" /><span>Wireless Headphones</span><span>₱2,499</span><span>Free shipping · 4.8 ★</span><span>Add to cart</span></div>
      );
    case 'consistency':
      return good ? (
        <div className="pm pm-row"><span className="pm-cta">Save</span><span className="pm-cta">Share</span><span className="pm-cta">Export</span></div>
      ) : (
        <div className="pm pm-row"><span className="pm-cta">Save</span><span className="pm-b2">SHARE</span><span className="pm-b3">export →</span></div>
      );
    case 'alignment':
      return (
        <div className={`pm pm-form ${good ? 'is-good' : 'is-bad'}`}>
          {good && <span className="pm-guide" />}
          <span className="pm-l">Name</span><span className="pm-in" />
          <span className="pm-l">Email</span><span className="pm-in" />
          <span className="pm-cta pm-cta--s">Send</span>
        </div>
      );
    case 'contrast':
      return good ? (
        <div className="pm pm-text"><b style={{ color: '#292B38' }}>Readable heading</b><span style={{ color: '#55517B' }}>Body text in a dark violet-grey on white has a contrast ratio above 7 : 1.</span><span className="pm-cta pm-cta--s">Continue</span></div>
      ) : (
        <div className="pm pm-text"><b style={{ color: '#C4C2D6' }}>Faint heading</b><span style={{ color: '#D2D0E0' }}>Pale grey text on white looks soft but fails WCAG and is hard to read.</span><span className="pm-cta pm-cta--s" style={{ background: '#E7E5F2', color: '#fff' }}>Continue</span></div>
      );
    case 'balance':
      return good ? (
        <div className="pm pm-hero"><div><b>Study smarter</b><span className="pm-line" /><span className="pm-line s" /><span className="pm-cta pm-cta--s">Start</span></div><span className="pm-art" /></div>
      ) : (
        <div className="pm pm-hero pm-hero--bad"><div><b>Study smarter</b><span className="pm-line" /><span className="pm-cta pm-cta--s">Start</span></div><span className="pm-art" /><span className="pm-art" /></div>
      );
    case 'proximity':
      return (
        <div className={`pm pm-prox ${good ? 'is-good' : 'is-bad'}`}>
          <b>Shipping</b><span className="pm-l">Address</span><span className="pm-in" /><span className="pm-l">City</span><span className="pm-in" />
          <b className="pm-grp">Payment</b><span className="pm-l">Card number</span><span className="pm-in" />
        </div>
      );
    case 'simplicity':
      return good ? (
        <div className="pm pm-nav"><b>Orbit</b><span>Features</span><span>Pricing</span><span className="pm-cta pm-cta--s">Sign up</span></div>
      ) : (
        <div className="pm pm-nav pm-nav--bad"><b>Orbit</b>{['Home', 'Features', 'Blog', 'News', 'Pricing', 'Team', 'Careers', 'Help', 'FAQ'].map((x) => <span key={x}>{x}</span>)}<span className="pm-cta pm-cta--s">Sign up</span><span className="pm-cta pm-cta--s">Log in</span><span className="pm-badge">NEW!</span></div>
      );
    case 'accessibility':
      return good ? (
        <div className="pm pm-a11y"><span className="pm-l">Email</span><span className="pm-in pm-in--err" /><span className="pm-err"><Icon name="CircleAlert" size={14} /> Enter an email like name@example.com</span><span className="pm-cta"><Icon name="Search" size={14} /> Search</span></div>
      ) : (
        <div className="pm pm-a11y"><span className="pm-in pm-in--err" style={{ borderColor: '#f3a6a6' }} /><span className="pm-tiny"><Icon name="Search" size={10} /></span></div>
      );
    case 'feedback': {
      const click = () => {
        if (!good) return;
        setSaved('saving');
        setTimeout(() => setSaved('saved'), 900);
        setTimeout(() => setSaved('idle'), 2600);
      };
      return (
        <div className="pm pm-fb">
          <span className="pm-l">Your notes</span><span className="pm-in pm-in--tall" />
          <button className={`pm-cta pm-save is-${good ? saved : 'idle'}`} onClick={click}>
            {good && saved === 'saving' ? <><span className="pm-spin" /> Saving…</> : good && saved === 'saved' ? <><Icon name="Check" size={14} /> Saved</> : 'Save'}
          </button>
          <span className="pm-hint">{good ? 'Click Save: the button reports progress and success.' : 'Click Save: nothing visibly happens. Did it work?'}</span>
        </div>
      );
    }
    case 'navigation':
      return good ? (
        <div className="pm pm-navi"><div className="pm-navbar"><b>Orbit</b><span className="is-cur">Courses</span><span>Planner</span><span>Help</span></div><span className="pm-crumb">Home › Courses › UI Design</span><b>UI Design</b></div>
      ) : (
        <div className="pm pm-navi"><div className="pm-navbar"><b>Orbit</b><span>Stuff</span><span>Things</span><span>More</span></div><b>UI Design</b></div>
      );
    default: return null;
  }
}

function PrincipleDemo({ id }) {
  const [good, setGood] = useState(false);
  return (
    <div className="pdemo">
      <div className="pdemo__bar">
        <div className="seg" role="group" aria-label="Compare">
          <button aria-pressed={!good} onClick={() => setGood(false)}><Icon name="X" size={13} /> Without</button>
          <button aria-pressed={good} onClick={() => setGood(true)}><Icon name="Check" size={13} /> With</button>
        </div>
      </div>
      <div className={`pdemo__stage ${good ? 'is-good' : 'is-bad'}`}><Mock id={id} good={good} /></div>
    </div>
  );
}

/* WCAG contrast checker */
const lum = (hex) => {
  const c = hex.replace('#', '').match(/.{2}/g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

function ContrastChecker() {
  const [fg, setFg] = useState('#55517b');
  const [bg, setBg] = useState('#ffffff');
  const r = ratio(fg, bg);
  const pass = (t) => r >= t;
  return (
    <div className="cc">
      <div className="cc__preview" style={{ background: bg, color: fg }}>
        <b>Sample heading</b>
        <span>The quick brown fox jumps over the lazy dog.</span>
      </div>
      <div className="cc__controls">
        <label><span>Text color</span><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /><code>{fg}</code></label>
        <label><span>Background</span><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /><code>{bg}</code></label>
        <div className="cc__ratio"><span className="cc__num">{r.toFixed(2)} : 1</span><span>contrast ratio</span></div>
        <ul className="cc__checks">
          {[['Normal text (AA)', 4.5], ['Large text (AA)', 3], ['Normal text (AAA)', 7]].map(([l, t]) => (
            <li key={l} className={pass(t) ? 'ok' : 'no'}><Icon name={pass(t) ? 'CircleCheck' : 'CircleX'} size={16} /> {l} — needs {t} : 1</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function L5Principles() {
  return (
    <Artboard name="Artboard — 05 UI/UX Design Principles">
      <LessonHero page={page} bubble="Take a look at these before-and-afters." />
      <div className="lbody">
        <Section id="intro" title="Why design principles?">
          <Prose>
            <p>
              Design principles are tested guidelines that explain <em>why</em> some interfaces feel clear and others feel
              confusing. They are not strict rules — but when a design feels “off”, one of these principles is almost always the
              reason. Each section below includes a <strong>Without / With</strong> switch: the content stays the same, only the
              principle changes.
            </p>
          </Prose>
          <Callout type="try">Flip each demonstration back and forth. Notice how quickly your eye finds the important part in the “With” version.</Callout>
        </Section>

        {PRINCIPLES.map((p, i) => (
          <Section key={p.id} id={p.id} title={p.name}>
            <div className="principle">
              <div className="principle__text">
                <p className="principle__def">{p.def}</p>
                <dl className="principle__dl">
                  <div><dt>Why it matters</dt><dd>{p.why}</dd></div>
                  <div><dt>In interface design</dt><dd>{p.apply}</dd></div>
                  <div><dt>Example</dt><dd>{p.example}</dd></div>
                </dl>
              </div>
              <PrincipleDemo id={p.id} />
            </div>
            {p.id === 'contrast' && (
              <>
                <h3 className="sub-h">Check contrast yourself</h3>
                <ContrastChecker />
              </>
            )}
            {i === 6 && (
              <div className="aside-presenter aside-presenter--right">
                <Presenter className="aside-presenter__fig" pose="think" size="sm" bubble="When in doubt, take something away." bubbleSide="right" />
              </div>
            )}
          </Section>
        ))}

        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Here’s something important to remember."
            items={[
              'Hierarchy, contrast and balance decide where the eye goes first.',
              'Consistency, alignment and proximity make a layout feel organized and predictable.',
              'Simplicity removes what does not help users reach their goal.',
              'Accessibility is part of good design: contrast, labels, focus states and large targets help everyone.',
              'Feedback and clear navigation keep users informed and in control.',
            ]}
          />
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
