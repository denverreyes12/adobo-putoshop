import { useEffect, useRef, useState } from 'react';
import AppIcon from '../components/AppIcon.jsx';
import Wordmark from '../components/Wordmark.jsx';
import Icon from '../components/Icon.jsx';
import { useApp } from '../hooks/AppContext.jsx';
import { LESSONS, READING_ORDER, PAGE_BY_ID } from '../data/pages.js';

export default function TopBar({ onSearch, onToggleNav, navOpen, onTogglePanel, panelOpen, pageId }) {
  const { navigate, openPage, settings, setSetting, resetProgress, progress, setCompleted } = useApp();
  const [openMenu, setOpenMenu] = useState(null);
  const barRef = useRef(null);
  const i = READING_ORDER.indexOf(pageId);
  const prev = READING_ORDER[i - 1]; const next = READING_ORDER[i + 1];
  const page = PAGE_BY_ID[pageId];
  const isLesson = LESSONS.some((l) => l.id === pageId);
  const done = progress.completed.includes(pageId);
  const L = (n) => LESSONS[n - 1];
  /* Photoshop's menu names, each pointing at pages of this course */
  const MENUS = {
    File: [['New learning session…', () => openPage(L(1).id)], ['Open overview', () => openPage('overview')], ['Close and go Home', () => navigate('#/home')], ['Replay launch screen', () => navigate('#/start')]],
    Edit: [['Find…  Ctrl K', onSearch], ['Shortcuts (Lesson 06)', () => openPage('tips')], ['Reset progress…', () => { if (window.confirm('Clear all lesson progress?')) resetProgress(); }]],
    Image: [['Raster vs. Vector', () => openPage('raster-vector')], ['Photo Editing', () => openPage('photo-editing')], ['Computer Graphics', () => openPage('computer-graphics')]],
    Layer: [['Layers & groups (Lesson 02)', () => openPage('photoshop')], ['Layers Panel tool', () => openPage('tools', 'tool-layers-panel')], ['Artboards', () => openPage('tools', 'tool-artboards')]],
    Type: [['Type Tool', () => openPage('tools', 'tool-type-tool')], ['Typography techniques', () => openPage('tips')]],
    Select: [['Marquee Tool', () => openPage('tools', 'tool-marquee-tool')], ['Lasso Tool', () => openPage('tools', 'tool-lasso-tool')], ['Quick Selection Tool', () => openPage('tools', 'tool-quick-selection-tool')]],
    Filter: [['Design Elements', () => openPage('design-elements')], ['Design Principles', () => openPage('design-principles')], ['UI/UX Principles (Lesson 05)', () => openPage('principles')]],
    View: [[settings.light ? 'Dark interface' : 'Light interface', () => setSetting('light', !settings.light)], [panelOpen ? 'Hide panels' : 'Show panels', onTogglePanel], [navOpen ? 'Hide lesson panel' : 'Show lesson panel', onToggleNav], ['Guides and Grids', () => openPage('tools', 'tool-guides-and-grids')]],
    Window: [...LESSONS.map((l) => [`Lesson 0${l.number} · ${l.short}`, () => openPage(l.id)]), ['Multimedia showcase', () => openPage('multimedia')]],
    Help: [['Video tutorial (Lesson 07)', () => openPage('video')], ['References', () => openPage('references')], ['About Adobo PutoShop', () => openPage('about')]],
  };
  useEffect(() => {
    if (!openMenu) return;
    const close = (e) => { if (!barRef.current?.contains(e.target)) setOpenMenu(null); };
    const esc = (e) => { if (e.key === 'Escape') setOpenMenu(null); };
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [openMenu]);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    if (!menu) return;
    const close = (e) => { if (!menuRef.current?.contains(e.target)) setMenu(false); };
    const esc = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [menu]);


  return (
    <header className="topbar">
      <div className="menubar" ref={barRef}>
      <button className="topbar__brand" onClick={() => navigate('#/home')} aria-label="Adobo PutoShop home screen">
        <AppIcon size={20} />
      </button>
      <nav className="menubar__menus" aria-label="Menu bar">
        {Object.entries(MENUS).map(([name, items]) => (
          <div key={name} className="menubar__item">
            <button className={`menubar__btn ${openMenu === name ? 'is-open' : ''}`} aria-haspopup="true" aria-expanded={openMenu === name}
              onClick={() => setOpenMenu(openMenu === name ? null : name)} onMouseEnter={() => openMenu && setOpenMenu(name)}>{name}</button>
            {openMenu === name && (
              <div className="menubar__drop" role="menu">
                {items.map(([label, fn]) => (
                  <button key={label} role="menuitem" onClick={() => { setOpenMenu(null); fn(); }}>{label}</button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      <Wordmark className="topbar__wm" />
      <div className="topbar__right">
        <button className="theme-toggle" onClick={() => setSetting('light', !settings.light)} aria-label={settings.light ? 'Switch to dark interface' : 'Switch to light interface'} title={settings.light ? 'Dark mode' : 'Light mode'}><Icon name={settings.light ? 'Moon' : 'Sun'} size={15} /></button>
        <button className="icon-btn topbar__searchicon" onClick={onSearch} aria-label="Search lessons"><Icon name="Search" /></button>
        <button className="icon-btn" onClick={onTogglePanel} aria-label={panelOpen ? 'Hide properties panel' : 'Show properties panel'} aria-pressed={panelOpen}>
          <Icon name="PanelRight" />
        </button>
        <div className="menu-wrap" ref={menuRef}>
          <button className="icon-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-haspopup="true" aria-label="Display settings">
            <Icon name="Settings2" />
          </button>
          {menu && (
            <div className="popover popover--right" role="group" aria-label="Display settings">
              <span className="label popover__title">Display</span>
              <Toggle label="Show presenter" checked={settings.showPresenter} onChange={(v) => setSetting('showPresenter', v)} />
              <Toggle label="Reduce motion" checked={settings.reduceMotion} onChange={(v) => setSetting('reduceMotion', v)} />
              <Toggle label="Dark interface" checked={!settings.light} onChange={(v) => setSetting('light', !v)} />
              <Toggle label="Interface sounds" hint="Off by default" checked={settings.uiSounds} onChange={(v) => setSetting('uiSounds', v)} />
              <div className="popover__sep" />
              <button className="popover__item" onClick={() => { setMenu(false); navigate('#/start'); }}><Icon name="RotateCcw" size={16} /> Replay launch sequence</button>
              <button className="popover__item" onClick={() => { if (window.confirm('Clear all lesson progress?')) { resetProgress(); setMenu(false); } }}><Icon name="Eraser" size={16} /> Reset learning progress</button>
            </div>
          )}
        </div>
      </div>
      </div>
      <div className="optbar" role="toolbar" aria-label="Options">
        <button className="icon-btn optbar__home" onClick={() => navigate('#/home')} aria-label="Home screen"><Icon name="House" size={15} /></button>
        <button className="icon-btn" onClick={onToggleNav} aria-label={navOpen ? 'Collapse lesson panel' : 'Expand lesson panel'} aria-pressed={navOpen}><Icon name="PanelLeft" size={15} /></button>
        <span className="optbar__sep" />
        <span className="optbar__tool"><Icon name={page?.icon || 'BookOpen'} size={14} /> {page?.short}</span>
        <span className="optbar__sep" />
        <button className="optbar__btn" onClick={onSearch}>Select Lesson…</button>
        <button className="optbar__btn" onClick={() => prev && openPage(prev)} disabled={!prev}>Previous</button>
        <button className="optbar__btn" onClick={() => next && openPage(next)} disabled={!next}>Next</button>
        {isLesson && <button className={`optbar__btn ${done ? 'is-on' : ''}`} onClick={() => setCompleted(pageId, !done)} aria-pressed={done}>{done ? 'Completed ✓' : 'Mark as Complete…'}</button>}
        <button className="optbar__btn" onClick={() => openPage('tools')}>Tools and Masks…</button>
      </div>
    </header>
  );
}

function Toggle({ label, hint, checked, onChange }) {
  return (
    <label className="toggle">
      <span className="toggle__text">{label}{hint && <small>{hint}</small>}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="toggle__track" aria-hidden="true"><span /></span>
    </label>
  );
}
