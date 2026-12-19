import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, Definition, Callout, Takeaways, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';

const page = PAGE_BY_ID['intro-uiux'];

/* Annotation data for the effective / ineffective sign-up mockup */
const BAD_NOTES = [
  { n: 1, t: 'Vague heading', d: '“Form” tells users nothing about what they are signing up for or why.' },
  { n: 2, t: 'Placeholder-only labels', d: 'Labels vanish while typing, so users forget what each field was for.' },
  { n: 3, t: 'Low-contrast text', d: 'Light gray on white is hard to read, especially on phones outdoors.' },
  { n: 4, t: 'Unclear action', d: '“Submit” and “Reset” look identical — one wrong click wipes everything.' },
  { n: 5, t: 'Hidden rules', d: 'Password rules appear only after an error, so users fail first.' },
];
const GOOD_NOTES = [
  { n: 1, t: 'Clear purpose', d: 'The heading says what happens and the subtext says why it is worth it.' },
  { n: 2, t: 'Persistent labels', d: 'Labels sit above each field and stay visible while typing.' },
  { n: 3, t: 'Readable contrast', d: 'Text meets WCAG contrast guidance, so it is legible for more people.' },
  { n: 4, t: 'One obvious action', d: 'A single, strongly colored button names the action: “Create account”.' },
  { n: 5, t: 'Rules up front', d: 'Password requirements are shown before the user types, preventing errors.' },
];

function SignupDemo() {
  const [mode, setMode] = useState('bad');
  const [active, setActive] = useState(null);
  const notes = mode === 'bad' ? BAD_NOTES : GOOD_NOTES;
  const Pin = ({ n }) => (
    <button
      className={`pin ${active === n ? 'is-active' : ''}`}
      onClick={() => setActive(active === n ? null : n)}
      aria-label={`Annotation ${n}: ${notes[n - 1].t}`}
      aria-pressed={active === n}
    >{n}</button>
  );

  return (
    <div className="demo">
      <div className="demo__bar">
        <div className="seg" role="group" aria-label="Choose a version">
          <button aria-pressed={mode === 'bad'} onClick={() => { setMode('bad'); setActive(null); }}><Icon name="ThumbsDown" size={14} /> Ineffective</button>
          <button aria-pressed={mode === 'good'} onClick={() => { setMode('good'); setActive(null); }}><Icon name="ThumbsUp" size={14} /> Effective</button>
        </div>
        <span className="demo__note">Illustrative mockup made for this lesson. Tap the numbered pins.</span>
      </div>
      <div className="annot">
        <div className={`mock-form mock-form--${mode}`} aria-hidden="true">
          {mode === 'bad' ? (
            <>
              <div className="mf-row"><span className="mf-h mf-h--bad">Form</span><Pin n={1} /></div>
              <div className="mf-row"><span className="mf-input mf-input--bad">Name</span><Pin n={2} /></div>
              <span className="mf-input mf-input--bad">E-mail</span>
              <div className="mf-row"><span className="mf-input mf-input--bad">Password</span><Pin n={5} /></div>
              <div className="mf-row"><span className="mf-small mf-small--bad">By continuing you agree to the terms and the privacy policy and receive updates</span><Pin n={3} /></div>
              <div className="mf-row"><span className="mf-btns"><span className="mf-btn--bad">Submit</span><span className="mf-btn--bad">Reset</span></span><Pin n={4} /></div>
            </>
          ) : (
            <>
              <div className="mf-row"><span><span className="mf-h">Create your free account</span><span className="mf-sub">Save lessons and track your progress.</span></span><Pin n={1} /></div>
              <div className="mf-row"><span className="mf-field"><span className="mf-label">Full name</span><span className="mf-input">Juan dela Cruz</span></span><Pin n={2} /></div>
              <span className="mf-field"><span className="mf-label">Email</span><span className="mf-input">juan@example.com</span></span>
              <div className="mf-row"><span className="mf-field"><span className="mf-label">Password</span><span className="mf-input">••••••••••</span><span className="mf-hint">At least 8 characters, including a number.</span></span><Pin n={5} /></div>
              <div className="mf-row"><span className="mf-small">We’ll only email you about your account.</span><Pin n={3} /></div>
              <div className="mf-row"><span className="mf-btn">Create account</span><Pin n={4} /></div>
            </>
          )}
        </div>
        <ol className="annot__list">
          {notes.map((x) => (
            <li key={x.n} className={active === x.n ? 'is-active' : ''}>
              <button onClick={() => setActive(active === x.n ? null : x.n)} aria-pressed={active === x.n}>
                <span className={`annot__n annot__n--${mode}`}>{x.n}</span>
                <span><strong>{x.t}</strong><span>{x.d}</span></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const COMPARE = [
  ['Question it answers', 'How does it look and respond?', 'How does it feel to use, start to finish?'],
  ['Focus', 'Screens, visual elements and interactive controls', 'The whole journey, including needs, goals and emotions'],
  ['Typical work', 'Layout, typography, color, icons, buttons, states', 'Research, user flows, information architecture, wireframes, testing'],
  ['Deliverables', 'High-fidelity mockups, style guides, UI kits', 'Personas, journey maps, wireframes, prototypes, test findings'],
  ['Measured by', 'Clarity, consistency, visual appeal, accessibility', 'Task success, time on task, errors, satisfaction'],
  ['Analogy', 'The door handle', 'Knowing at a glance whether to push or pull'],
];

export default function L1IntroUiUx() {
  const [journeyStep, setJourneyStep] = useState(0);
  const journey = [
    { t: 'Discover', d: 'A student hears about a note-taking app and opens its website.', ui: 'Clear headline and screenshots', ux: 'Understands what the app does within seconds' },
    { t: 'Sign up', d: 'They create an account to try it.', ui: 'A short form with visible labels', ux: 'No frustration, no guessing' },
    { t: 'First task', d: 'They write their first note.', ui: 'An obvious “New note” button', ux: 'Success on the first try builds confidence' },
    { t: 'Problem', d: 'They lose internet while typing.', ui: 'A small “Saved offline” message', ux: 'Trust: their work is not lost' },
    { t: 'Return', d: 'They come back the next day.', ui: 'Recent notes shown first', ux: 'The app feels like it remembers them' },
  ];
  const js = journey[journeyStep];

  return (
    <Artboard name="Artboard — 01 Introduction to UI/UX">
      <LessonHero page={page} pose="wave" bubble="Let’s start with the basics!" />
      <div className="lbody">
        <Section id="what-is-ui" title="What is User Interface (UI)?">
          <Definition term="User Interface (UI)">
            The <strong>user interface</strong> is everything a person sees, hears and touches to interact with a digital product:
            screens, buttons, icons, text, colors, images, menus, form fields, and the way these respond when used.
          </Definition>
          <Prose>
            <p>
              Whenever you tap a button in a banking app, scroll through a feed, or type into a search bar, you are using a user
              interface. UI design is the craft of deciding how those elements look, where they are placed, and how they behave —
              for example what a button looks like when it is pressed, disabled or loading.
            </p>
            <p>A UI designer works with the visual and interactive layer of a product:</p>
            <ul>
              <li><strong>Layout</strong> — where elements sit and how much space surrounds them.</li>
              <li><strong>Typography</strong> — fonts, sizes and spacing that make text easy to read.</li>
              <li><strong>Color</strong> — palettes that express a brand and guide attention.</li>
              <li><strong>Components</strong> — reusable buttons, cards, inputs, navigation bars and icons.</li>
              <li><strong>States and feedback</strong> — hover, focus, active, error and success states.</li>
            </ul>
          </Prose>
          <div className="ui-anatomy" aria-label="Anatomy of a simple mobile screen">
            <div className="ui-anatomy__phone" aria-hidden="true">
              <span className="ua ua--nav">≡ &nbsp; Study Notes</span>
              <span className="ua ua--title">Good morning!</span>
              <span className="ua ua--card"><b>Biology</b> 3 notes</span>
              <span className="ua ua--card"><b>Multimedia</b> 5 notes</span>
              <span className="ua ua--fab">+ New note</span>
            </div>
            <ul className="ui-anatomy__labels">
              <li><span className="dot" style={{ background: 'var(--periwinkle)' }} /> <strong>Navigation bar</strong> — tells you where you are.</li>
              <li><span className="dot" style={{ background: 'var(--lavender)' }} /> <strong>Typography</strong> — a large greeting sets hierarchy.</li>
              <li><span className="dot" style={{ background: 'var(--aqua)' }} /> <strong>Cards</strong> — group related content into tappable units.</li>
              <li><span className="dot" style={{ background: 'var(--pink)' }} /> <strong>Primary button</strong> — the most important action, styled to stand out.</li>
            </ul>
          </div>
        </Section>

        <Section id="what-is-ux" title="What is User Experience (UX)?">
          <Definition term="User Experience (UX)" presenter bubble="This one is bigger than screens.">
            <strong>User experience</strong> covers every aspect of a person’s interaction with a product, service or company — how
            easy it is to use, how efficient it feels, and the emotions it leaves behind. Don Norman, who coined the term, uses it to
            describe the whole experience, not only the interface.
          </Definition>
          <Prose>
            <p>
              UX asks whether people can actually achieve their goals. A product can be beautiful and still have poor UX: if the
              checkout takes eight steps, if the search returns nothing useful, or if an error message blames the user without
              explaining how to fix the problem.
            </p>
            <p>UX design commonly involves:</p>
            <ul>
              <li><strong>User research</strong> — interviews, surveys and observation to understand real needs.</li>
              <li><strong>Information architecture</strong> — organizing and labeling content so it can be found.</li>
              <li><strong>User flows and wireframes</strong> — planning the steps and the structure of each screen.</li>
              <li><strong>Prototyping and usability testing</strong> — trying ideas with real users before building them.</li>
            </ul>
          </Prose>
          <div className="journey">
            <div className="journey__steps" role="tablist" aria-label="A user journey">
              {journey.map((s, i) => (
                <button key={s.t} role="tab" aria-selected={i === journeyStep} onClick={() => setJourneyStep(i)} className="journey__step">
                  <span className="journey__dot">{i + 1}</span>
                  <span>{s.t}</span>
                </button>
              ))}
            </div>
            <div className="journey__panel" role="tabpanel">
              <p className="journey__d">{js.d}</p>
              <div className="journey__cols">
                <div><span className="label">UI provides</span><p>{js.ui}</p></div>
                <div><span className="label">UX outcome</span><p>{js.ux}</p></div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="ui-vs-ux" title="Difference between UI and UX">
          <Prose>
            <p>
              UI and UX are related but not the same. A simple way to remember it: <strong>UI is what you interact with; UX is how
              that interaction feels and whether it works for you.</strong> UI is part of UX — a very visible part — but UX also
              includes things you cannot see on a single screen, such as the number of steps in a task or how quickly a page loads.
            </p>
          </Prose>
          <div className="table-wrap">
            <table className="compare">
              <thead><tr><th scope="col">Aspect</th><th scope="col">User Interface (UI)</th><th scope="col">User Experience (UX)</th></tr></thead>
              <tbody>
                {COMPARE.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}
              </tbody>
            </table>
          </div>
          <Callout type="note" title="The door example">
            Don Norman’s book <em>The Design of Everyday Things</em> describes doors whose handles invite you to pull when you must
            push. The handle is the interface; the confusion you feel is a UX failure. Good design makes the correct action obvious.
          </Callout>
        </Section>

        <Section id="why-it-matters" title="Importance of UI/UX in digital products">
          <div className="reasons">
            {[
              ['Users decide quickly', 'People judge a website within moments. A clear, trustworthy interface keeps them long enough to discover its value.', 'Timer'],
              ['Fewer errors, less support', 'When forms, labels and messages are clear, fewer people make mistakes or need help.', 'LifeBuoy'],
              ['Business results', 'Smoother sign-up and checkout flows mean more completed purchases, registrations and enrollments.', 'TrendingUp'],
              ['Inclusion', 'Accessible design lets people with different abilities, devices and connections use the product too.', 'Accessibility'],
              ['Cheaper to fix early', 'Problems found in a Photoshop mockup cost minutes to fix; the same problem after launch costs days of development.', 'PiggyBank'],
            ].map(([t, d, i]) => (
              <div key={t} className="reason">
                <Icon name={i} size={20} />
                <div><strong>{t}</strong><p>{d}</p></div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="together" title="How UI and UX work together">
          <Prose>
            <p>
              In a real project, UX work usually comes first and UI work builds on it. Research reveals what users need; wireframes
              plan the structure; then the UI designer turns those grey boxes into a polished, branded interface — often in a tool
              like Adobe Photoshop. Testing the finished UI then feeds back into UX decisions.
            </p>
          </Prose>
          <div className="flow" aria-label="UX and UI process">
            {[['Research', 'UX'], ['User flow', 'UX'], ['Wireframe', 'UX'], ['Visual design', 'UI'], ['Prototype', 'UI + UX'], ['Test & improve', 'UX']].map(([t, k], i, arr) => (
              <div key={t} className="flow__item">
                <span className={`flow__box flow__box--${k === 'UI' ? 'ui' : k === 'UX' ? 'ux' : 'both'}`}><strong>{t}</strong><small>{k}</small></span>
                {i < arr.length - 1 && <Icon name="ArrowRight" size={16} className="flow__arrow" />}
              </div>
            ))}
          </div>
          <Prose>
            <p>
              Neither works alone. A well-researched product with a confusing, unattractive interface will struggle to earn trust,
              and a beautiful interface built on the wrong idea will look good while failing its users.
            </p>
          </Prose>
        </Section>

        <Section id="examples" title="Examples of effective and ineffective interfaces" lead="Compare two versions of the same sign-up form. The fields are identical — only the design decisions change.">
          <SignupDemo />
          <Prose>
            <h3>Patterns you can see in everyday products</h3>
            <ul>
              <li><strong>Search engines</strong> put a single search field in the center of their home page. There is one obvious thing to do, so nobody has to think about where to start.</li>
              <li><strong>Online stores</strong> that offer guest checkout remove a step that many shoppers resent. Baymard Institute’s checkout research lists being forced to create an account among the common reasons people abandon a purchase.</li>
              <li><strong>Ride-hailing and delivery apps</strong> show live status (“Your driver is 3 minutes away”), turning waiting time into something you can see and plan around.</li>
              <li><strong>Ineffective</strong>: government or school portals with long menus of unexplained acronyms, tiny links and error messages such as “Invalid input” that do not say which field is wrong.</li>
            </ul>
          </Prose>
        </Section>

        <Section id="satisfaction" title="How UI/UX affects user satisfaction and usability">
          <Prose>
            <p>
              <strong>Usability</strong> describes how easy an interface is to use. The Nielsen Norman Group breaks it into five
              qualities that are useful when reviewing any design — including your own Photoshop mockups:
            </p>
          </Prose>
          <dl className="qualities">
            {[
              ['Learnability', 'How easy is it to accomplish basic tasks the first time?'],
              ['Efficiency', 'Once learned, how quickly can people perform tasks?'],
              ['Memorability', 'After time away, how easily can people return to it?'],
              ['Errors', 'How many errors do people make, how serious are they, and can they recover?'],
              ['Satisfaction', 'How pleasant is it to use?'],
            ].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
          <Callout type="try">
            Open an app you use every day. Try to find one thing that is <em>effortless</em> and one thing that <em>annoys</em> you.
            Decide whether each is mainly a UI issue (how it looks) or a UX issue (how the task works).
          </Callout>
        </Section>

        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Here’s something important to remember."
            items={[
              'UI is the interface people see and interact with: layout, type, color, components and their states.',
              'UX is the overall experience of using a product — whether people can reach their goals easily and how they feel doing it.',
              'UI is one part of UX. Great visuals cannot save a broken flow, and a good flow still needs a clear interface.',
              'Usability can be judged by learnability, efficiency, memorability, errors and satisfaction.',
              'Design problems are cheapest to fix in the mockup stage — which is exactly where Photoshop comes in.',
            ]}
          />
        </Section>

        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
