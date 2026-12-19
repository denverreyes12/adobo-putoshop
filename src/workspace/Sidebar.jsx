import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useApp } from '../hooks/AppContext.jsx';
import { LESSONS, SHOWCASE, OVERVIEW_PAGE, ABOUT_PAGE, REFERENCES_PAGE } from '../data/pages.js';

/* Lesson navigation, styled after a Layers panel: each lesson is a "layer",
   the active one is highlighted, completed ones carry a check. */
export default function Sidebar({ pageId, collapsed, mobileOpen, onClose, onCollapse }) {
  const { openPage, progress, lessonsDone } = useApp();
  const [open, setOpen] = useState({ lessons: true, showcase: true });
  const go = (id) => { openPage(id); onClose?.(); };
  const done = (id) => progress.completed.includes(id);

  const Item = ({ p, num, child }) => {
    const active = pageId === p.id;
    return (
      <li>
        <button
          className={`nav-item ${active ? 'is-active' : ''} ${child ? 'nav-item--child' : ''}`}
          onClick={() => go(p.id)}
          aria-current={active ? 'page' : undefined}
          title={collapsed ? p.title : undefined}
        >
          <span className="nav-item__icon">
            {num ? <span className="nav-item__num">{String(num).padStart(2, '0')}</span> : <Icon name={p.icon} size={17} />}
          </span>
          <span className="nav-item__label">{p.short}</span>
          {num && done(p.id) && <span className="nav-item__done" aria-label="completed"><Icon name="Check" size={13} /></span>}
        </button>
      </li>
    );
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'is-open' : ''}`} aria-label="Lesson navigation">
      <div className="panel-head">
        <span className="panel-tab is-active">Lessons</span>
        <span className="panel-tab">History</span>
        <button className="panel-menu" onClick={onCollapse} aria-label="Collapse lesson panel" title="Collapse">«</button>
        <button className="panel-menu" aria-hidden="true" tabIndex={-1}>≡</button>
        <button className="icon-btn sidebar__close" onClick={onClose} aria-label="Close lesson navigation"><Icon name="X" /></button>
      </div>
      <nav className="sidebar__scroll">
        <ul className="nav-list">
          <Item p={OVERVIEW_PAGE} />
        </ul>

        <Group id="lessons" title="Course lessons" icon="BookOpen" open={open.lessons} onToggle={() => setOpen((o) => ({ ...o, lessons: !o.lessons }))} collapsed={collapsed}>
          {LESSONS.map((l) => (
            <Item key={l.id} p={l} num={l.number} />
          ))}
          <Item p={REFERENCES_PAGE} child />
        </Group>

        <Group id="showcase" title="Creative showcase" icon="GalleryHorizontalEnd" open={open.showcase} onToggle={() => setOpen((o) => ({ ...o, showcase: !o.showcase }))} collapsed={collapsed}>
          {SHOWCASE.map((s) => <Item key={s.id} p={s} />)}
        </Group>

        <ul className="nav-list nav-list--sep">
          <Item p={ABOUT_PAGE} />
        </ul>
      </nav>
      <div className="sidebar__foot">
        <div className="sidebar__progress">
          <span className="label">Progress</span>
          <span className="sidebar__count">{lessonsDone}/{LESSONS.length}</span>
        </div>
        <div className="meter meter--full" role="progressbar" aria-valuemin={0} aria-valuemax={LESSONS.length} aria-valuenow={lessonsDone} aria-label="Lessons completed">
          <span style={{ transform: `scaleX(${lessonsDone / LESSONS.length})` }} />
        </div>
      </div>
    </aside>
  );
}

function Group({ id, title, icon, open, onToggle, collapsed, children }) {
  return (
    <div className="nav-group">
      <button className="nav-group__head" onClick={onToggle} aria-expanded={open} aria-controls={`grp-${id}`} title={collapsed ? title : undefined}>
        <Icon name="ChevronRight" size={15} className="nav-group__chev" />
        <span className="nav-group__title">{title}</span>
        <Icon name={icon} size={15} className="nav-group__icon" />
      </button>
      <ul id={`grp-${id}`} className="nav-list" hidden={!open}>
        {children}
      </ul>
    </div>
  );
}

/* Photoshop-style tool strip: each tool opens its entry in Lesson 03. */
const STRIP = [
  ['Move', 'Move', 'move-tool', 'V'], ['Marquee', 'SquareDashed', 'marquee-tool', 'M'], ['Lasso', 'Lasso', 'lasso-tool', 'L'],
  ['Crop', 'Crop', 'crop-tool', 'C'], ['Brush', 'Brush', 'brush-tool', 'B'], ['Eraser', 'Eraser', null, 'E'],
  ['Type', 'Type', 'type-tool', 'T'], ['Pen', 'PenTool', 'pen-tool', 'P'], ['Hand', 'Hand', 'hand-tool', 'H'], ['Zoom', 'ZoomIn', 'zoom-tool', 'Z'],
];
export function Toolbar({ section }) {
  const { openPage } = useApp();
  return (
    <nav className="toolstrip" aria-label="Tools">
      <span className="toolstrip__grip" aria-hidden="true">»</span>
      {STRIP.map(([name, icon, slug, key]) => (
        <button key={name} className={`toolstrip__btn ${section === `tool-${slug}` ? 'is-active' : ''}`} title={`${name} (${key})`} aria-label={`${name} tool lesson`} onClick={() => (slug ? openPage('tools', `tool-${slug}`) : openPage('tips', 'techniques'))}>
          <Icon name={icon} size={16} />
        </button>
      ))}
      <div className="toolstrip__swatch" aria-hidden="true"><span className="fg" /><span className="bg" /></div>
    </nav>
  );
}
