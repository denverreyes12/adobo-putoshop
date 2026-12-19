import { useMemo, useState } from 'react';
import AppIcon from '../components/AppIcon.jsx';
import Wordmark from '../components/Wordmark.jsx';
import Icon from '../components/Icon.jsx';
import LessonThumb from '../components/LessonThumb.jsx';
import Presenter from '../components/Presenter.jsx';
import { BRAND } from '../config/assets.js';
import { LESSONS } from '../data/pages.js';
import { useApp } from '../hooks/AppContext.jsx';

/* STEP 3 — the Home / Start screen of the app. */
export default function Welcome() {
  const { openPage, progress, lessonsDone, navigate, resetProgress, settings, setSetting } = useApp();
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('recent');
  const [view, setView] = useState('grid');

  const status = (id) => (progress.completed.includes(id) ? 'done' : progress.visited.includes(id) ? 'progress' : 'new');
  const lastVisited = [...progress.visited].reverse().find((id) => LESSONS.some((l) => l.id === id));
  const nextLesson = LESSONS.find((l) => !progress.completed.includes(l.id)) || LESSONS[0];

  const fileName = (l) => `lesson-0${l.number}-${l.thumb}.ap`;
  const ago = (id) => {
    const t = progress.seen?.[id];
    if (!t) return progress.visited.includes(id) ? 'Opened earlier' : 'Not opened yet';
    const d = Math.floor((Date.now() - t) / 86400000);
    return d === 0 ? 'Today' : d === 1 ? '1 day ago' : `${d} days ago`;
  };
  const files = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = LESSONS.filter((l) => !q || `${l.title} ${fileName(l)}`.toLowerCase().includes(q));
    if (sort === 'recent') return [...list].sort((x, y) => (progress.seen?.[y.id] || 0) - (progress.seen?.[x.id] || 0));
    if (sort === 'name') return [...list].sort((x, y) => fileName(x).localeCompare(fileName(y)));
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, sort, progress]);

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const startNew = () => {
    if (progress.completed.length || progress.visited.length) {
      if (!window.confirm('Start a new learning session? Your lesson progress will be cleared.')) return;
      resetProgress();
    }
    openPage(LESSONS[0].id);
  };

  const actions = [
    { icon: 'FilePlus2', label: 'New Learning Session', desc: 'Start fresh from Lesson 01', onClick: startNew },
    { icon: 'BookOpen', label: 'Explore Lessons', desc: 'See the full learning path', onClick: () => openPage('overview', 'path') },
    { icon: 'PanelsTopLeft', label: 'Open Learning Workspace', desc: lastVisited ? 'Resume where you left off' : 'Open the course overview', onClick: () => openPage(lastVisited || 'overview') },
    { icon: 'GalleryHorizontalEnd', label: 'View Creative Showcase', desc: 'Multimedia and design work', onClick: () => openPage('multimedia') },
  ];

  return (
    <div className="welcome">
      <header className="welcome__bar">
        <button className="welcome__brand" onClick={() => navigate('#/start')} aria-label="Back to the app icon screen">
          <AppIcon size={26} />
          <Wordmark className="welcome__wm" />
        </button>
        <div className="welcome__bar-right">
          <button className="theme-toggle" onClick={() => setSetting('light', !settings.light)} aria-label={settings.light ? 'Switch to dark interface' : 'Switch to light interface'} title={settings.light ? 'Dark mode' : 'Light mode'}><Icon name={settings.light ? 'Moon' : 'Sun'} size={15} /></button>
          <button className="icon-btn" onClick={() => openPage('overview', 'path')} aria-label="Search lessons"><Icon name="Search" size={17} /></button>
          <button className="welcome__avatar" onClick={() => openPage('about')} aria-label="About the creators">DR</button>
        </div>
      </header>

      <div className="welcome__body">
        <nav className="welcome__rail" aria-label="Home navigation">
          <button className="btn btn--primary btn--sm welcome__new" onClick={startNew}>New file</button>
          <button className="btn btn--sm welcome__open" onClick={() => openPage(lastVisited || 'overview')}>Open</button>
          <button className="rail-item is-active" aria-current="page"><Icon name="House" size={16} /><span>Home</span></button>
          <span className="rail-label">Files</span>
          <button className="rail-item" onClick={() => openPage('overview', 'path')}><Icon name="BookOpen" size={16} /><span>Lessons</span></button>
          <button className="rail-item" onClick={() => openPage('multimedia')}><Icon name="GalleryHorizontalEnd" size={16} /><span>Showcase</span></button>
          <button className="rail-item" onClick={() => openPage('references')}><Icon name="BookMarked" size={16} /><span>Sources</span></button>
          <button className="rail-item" onClick={() => openPage('references')}><Icon name="Folder" size={16} /><span>References</span></button>
          <button className="rail-item" onClick={() => openPage('about')}><Icon name="Users" size={16} /><span>About</span></button>
        </nav>

        <main className="welcome__main" id="main">
          <h1 id="welcome-title" className="welcome__title">Welcome to PutoShop, creative</h1>

          <div className="welcome__banners">
            <section className="featured" aria-labelledby="featured-title">
              <div className="featured__art" aria-hidden="true">
                <span className="featured__blob featured__blob--1" />
                <span className="featured__blob featured__blob--2" />
              </div>
              <div className="featured__text">
                <h2 id="featured-title" className="featured__title">UI/UX Designing Using Adobe Photoshop</h2>
                <p>Eight lessons, from what UI and UX mean to Photoshop’s tools, workflow and design principles. {lessonsDone} of {LESSONS.length} done.</p>
                <button className="btn btn--primary btn--sm" onClick={() => openPage(lessonsDone ? nextLesson.id : 'overview', lessonsDone ? undefined : 'path')}>
                  {lessonsDone ? `Continue Lesson 0${nextLesson.number}` : 'Browse lessons'}
                </button>
              </div>
              <Presenter className="featured__presenter" pose="wave" size="md" bubble="Hi! I’ll walk you through every lesson." bubbleSide="left" />
            </section>
            <section className="tut-card" aria-labelledby="tut-title">
              <h2 id="tut-title" className="tut-card__title">Find more tutorials</h2>
              <p>Watch our video walkthrough of designing a website UI.</p>
              <button className="btn btn--sm" onClick={() => openPage('video')}>Open Lesson 07</button>
            </section>
          </div>

          <section aria-labelledby="recent-title" className="welcome__section">
            <div className="recent-bar">
              <h2 id="recent-title" className="welcome__h2">Recent</h2>
              <label className="recent-bar__sort">Sort
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="recent">Recent</option>
                  <option value="name">Name</option>
                  <option value="order">Lesson order</option>
                </select>
              </label>
              <input className="recent-bar__filter" type="search" placeholder="Filter recent files" aria-label="Filter recent files" value={filter} onChange={(e) => setFilter(e.target.value)} />
              <div className="seg" role="group" aria-label="View">
                <button aria-pressed={view === 'list'} onClick={() => setView('list')} aria-label="List view"><Icon name="ListTree" size={15} /></button>
                <button aria-pressed={view === 'grid'} onClick={() => setView('grid')} aria-label="Grid view"><Icon name="LayoutGrid" size={15} /></button>
              </div>
            </div>
            {files.length === 0 ? (
              <p className="empty-note">No files match “{filter}”.</p>
            ) : (
              <ul className={`files files--${view}`}>
                {files.map((l) => {
                  const s = status(l.id);
                  return (
                    <li key={l.id}>
                      <button className="file" onClick={() => openPage(l.id)}>
                        <span className="file__thumb">
                          <LessonThumb kind={l.thumb} />
                          {s !== 'new' && <span className={`file__state file__state--${s}`}>{s === 'done' ? <><Icon name="Check" size={12} /> Done</> : 'In progress'}</span>}
                        </span>
                        <span className="file__name">{fileName(l)}</span>
                        <span className="file__meta">{ago(l.id)} · {l.short}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <footer className="welcome__foot">
            <span><Wordmark /> — {BRAND.tagline}</span>
            <span>{BRAND.course} · {BRAND.creators.join(' & ')} · Not affiliated with Adobe.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
