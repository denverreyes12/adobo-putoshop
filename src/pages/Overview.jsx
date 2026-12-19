import Icon from '../components/Icon.jsx';
import Presenter from '../components/Presenter.jsx';
import { Artboard, Section, LessonEnd } from '../components/LessonKit.jsx';
import { LESSONS, SHOWCASE } from '../data/pages.js';
import { BRAND } from '../config/assets.js';
import { useApp } from '../hooks/AppContext.jsx';

export default function Overview() {
  const { openPage, progress } = useApp();
  const state = (id) => (progress.completed.includes(id) ? 'done' : progress.visited.includes(id) ? 'progress' : 'new');

  return (
    <Artboard name="Artboard — Course overview">
      <header className="lhero lhero--overview">
        <div className="lhero__text">
          <h1 className="lhero__title">UI/UX Designing Using Adobe Photoshop</h1>
          <p className="lhero__summary">
            This workspace is a course in eight lessons. You will learn what makes an interface usable, how Adobe Photoshop is
            used to design one, and which principles separate a pretty screen from a screen that works.
          </p>
          <div className="lhero__meta">
            <button className="btn btn--primary" onClick={() => openPage(LESSONS[0].id)}>Start Lesson 01 <Icon name="ArrowRight" /></button>
            <button className="btn" onClick={() => openPage('multimedia')}><Icon name="GalleryHorizontalEnd" /> Creative showcase</button>
          </div>
        </div>
        <Presenter className="lhero__presenter" pose="wave" size="md" bubble="Hi, I’m Jhayciel! I’ll guide you through each lesson." bubbleSide="left" />
      </header>

      <div className="lbody">
        <Section id="start" title="Start here">
          <div className="prose">
            <p>
              <strong>{BRAND.name}</strong> is built to feel like a creative application: the lessons live in the panel on the
              left, the lesson you are reading sits on the artboard in the middle, and the <em>Properties</em> panel on the right
              shows the outline, key concepts and related Photoshop tools for whatever is open.
            </p>
            <p>
              You do not need Photoshop installed to follow along, but if you have it, keep it open — every lesson ends with
              something you can try yourself. Your progress is saved in this browser, so you can stop and come back later.
            </p>
          </div>
          <div className="goals">
            <h3 className="goals__title">By the end you will be able to</h3>
            <ul>
              <li>Explain the difference between UI and UX, and why both matter.</li>
              <li>Find your way around the Photoshop workspace and its key tools.</li>
              <li>Follow a step-by-step workflow to design a website interface.</li>
              <li>Apply design principles such as hierarchy, contrast and consistency.</li>
              <li>Work faster and non-destructively with shortcuts, Smart Objects and masks.</li>
            </ul>
          </div>
        </Section>

        <Section id="path" title="Learning path" lead="Lessons build on each other, so going in order works best — but every lesson also stands on its own.">
          <ol className="path">
            {LESSONS.map((l) => {
              const s = state(l.id);
              return (
                <li key={l.id} className={`path__item path__item--${s}`}>
                  <span className="path__node" aria-hidden="true">{s === 'done' ? <Icon name="Check" size={16} /> : String(l.number).padStart(2, '0')}</span>
                  <button className="path__card" onClick={() => openPage(l.id)}>
                    <span className="path__title">{l.title}</span>
                    <span className="path__sum">{l.summary}</span>
                    <span className="path__meta">
                      {l.minutes} min · {s === 'done' ? 'Completed' : s === 'progress' ? 'In progress' : 'Not started'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="path__after">
            After the lessons, the <button className="linklike" onClick={() => openPage('multimedia')}>Creative Showcase</button> demonstrates
            multimedia and design concepts — {SHOWCASE.map((s) => s.short.toLowerCase()).join(', ')} — with working examples.
          </p>
        </Section>

        <Section id="how" title="How to use the workspace">
          <div className="ws-map" role="img" aria-label="Diagram of the workspace: top bar, lessons panel on the left, artboard in the middle, properties panel on the right and status bar at the bottom.">
            <div className="ws-map__top">Top bar — home, search (Ctrl K), display settings</div>
            <div className="ws-map__left">Lessons panel</div>
            <div className="ws-map__mid">Artboard — the lesson you are reading</div>
            <div className="ws-map__right">Properties — outline, concepts, tools</div>
            <div className="ws-map__bottom">Status bar — where you are · previous / next</div>
          </div>
          <ul className="hints">
            <li><Icon name="Search" size={18} /><span>Press <kbd>Ctrl</kbd> <kbd>K</kbd> (<kbd>⌘</kbd> <kbd>K</kbd> on Mac) to jump to any lesson, section or tool.</span></li>
            <li><Icon name="PanelRight" size={18} /><span>The outline in <em>Properties</em> follows you as you scroll; click a heading to jump to it.</span></li>
            <li><Icon name="Settings2" size={18} /><span>Use the settings button to hide the presenter, reduce motion or turn interface sounds on (they start off).</span></li>
            <li><Icon name="CircleCheck" size={18} /><span>A lesson is marked complete when you reach its end. You can also mark it yourself.</span></li>
          </ul>
        </Section>

        <LessonEnd pageId="overview" />
      </div>
    </Artboard>
  );
}
