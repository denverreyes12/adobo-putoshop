import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useApp } from '../hooks/AppContext.jsx';
import { ALL_PAGES, LESSONS } from '../data/pages.js';
import { TOOLS, toolSlug } from '../data/tools.js';

/* Lesson finder (Ctrl/Cmd+K). Opens instantly — no animation on a keyboard-driven surface. */
export default function CommandPalette({ onClose }) {
  const { openPage } = useApp();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const listRef = useRef(null);

  const index = useMemo(() => {
    const items = [];
    ALL_PAGES.forEach((p) => {
      const lesson = LESSONS.find((l) => l.id === p.id);
      items.push({ key: p.id, title: p.title, sub: lesson ? `Lesson 0${lesson.number}` : 'Page', icon: p.icon, page: p.id, text: `${p.title} ${p.summary || ''} ${(p.keyConcepts || []).join(' ')}` });
      (p.sections || []).forEach((s) => items.push({ key: `${p.id}/${s.id}`, title: s.title, sub: p.short, icon: 'Hash', page: p.id, section: s.id, text: `${s.title} ${p.title}` }));
    });
    TOOLS.forEach((t) => items.push({ key: `tool/${t.name}`, title: t.name, sub: 'Photoshop tool', icon: 'Wrench', page: 'tools', section: `tool-${toolSlug(t.name)}`, text: `${t.name} ${t.function} ${t.shortcut || ''}` }));
    return items;
  }, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return index.filter((i) => !i.section).slice(0, 12);
    const words = term.split(/\s+/);
    return index
      .map((i) => {
        const t = i.title.toLowerCase();
        const all = i.text.toLowerCase();
        if (!words.every((w) => all.includes(w))) return null;
        const score = (t.startsWith(term) ? 3 : 0) + (t.includes(term) ? 2 : 0) + (i.section ? 0 : 1);
        return { ...i, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 14);
  }, [q, index]);

  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }, [sel]);

  const choose = (r) => { if (!r) return; openPage(r.page, r.section); onClose(); };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(results[sel]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
  };

  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Find a lesson">
        <div className="palette__input">
          <Icon name="Search" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search lessons, sections and tools…"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[sel] ? `pr-${sel}` : undefined}
            aria-label="Search"
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette__list" id="palette-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className="palette__empty">No matches for “{q}”. Try a tool name like “pen” or a topic like “contrast”.</li>}
          {results.map((r, i) => (
            <li key={r.key} id={`pr-${i}`} role="option" aria-selected={i === sel} onMouseMove={() => setSel(i)} onClick={() => choose(r)}>
              <Icon name={r.icon} size={16} />
              <span className="palette__title">{r.title}</span>
              <span className="palette__sub">{r.sub}</span>
            </li>
          ))}
        </ul>
        <div className="palette__foot"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div>
      </div>
    </div>
  );
}
