import Icon from '../components/Icon.jsx';
import { useApp } from '../hooks/AppContext.jsx';
import { LESSONS, PAGE_BY_ID, READING_ORDER } from '../data/pages.js';

export default function StatusBar({ page, kind, activeSection }) {
  const { openPage, lessonsDone } = useApp();
  const i = READING_ORDER.indexOf(page.id);
  const prev = PAGE_BY_ID[READING_ORDER[i - 1]];
  const next = PAGE_BY_ID[READING_ORDER[i + 1]];
  const section = page.sections?.find((s) => s.id === activeSection);

  return (
    <footer className="statusbar">
      <div className="statusbar__where">
        <span className="statusbar__doc">{kind === 'lesson' ? `Lesson 0${page.number}` : page.short}</span>
        {section && <><Icon name="ChevronRight" size={13} /><span className="statusbar__sec">{section.title}</span></>}
      </div>
      <div className="statusbar__prog" title="Lessons completed">
        <span className="statusbar__zoom">100%</span>
        <span className="statusbar__dim">1185 px × 1280 px (72 ppi)</span>
        <Icon name="CircleCheck" size={13} /> {lessonsDone}/{LESSONS.length}
      </div>
      <div className="statusbar__nav">
        <button onClick={() => prev && openPage(prev.id)} disabled={!prev} aria-label={prev ? `Previous: ${prev.title}` : 'No previous page'}>
          <Icon name="ChevronLeft" size={15} /> <span>Previous</span>
        </button>
        <button onClick={() => next && openPage(next.id)} disabled={!next} aria-label={next ? `Next: ${next.title}` : 'No next page'}>
          <span>Next</span> <Icon name="ChevronRight" size={15} />
        </button>
      </div>
    </footer>
  );
}
