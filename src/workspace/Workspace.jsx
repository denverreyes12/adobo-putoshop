import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '../hooks/AppContext.jsx';
import { PAGE_BY_ID, pageKind } from '../data/pages.js';
import TopBar from './TopBar.jsx';
import Sidebar, { Toolbar } from './Sidebar.jsx';
import RightPanel from './RightPanel.jsx';
import StatusBar from './StatusBar.jsx';
import DocTab from './DocTab.jsx';
import CommandPalette from './CommandPalette.jsx';
import PageView from '../pages/PageView.jsx';

/* STEP 4 — the learning workspace: top bar, lesson "layers" sidebar,
   artboard canvas, properties panel and status bar. */
export default function Workspace() {
  const { route, settings, setSetting, markVisited, openPage } = useApp();
  const pageId = PAGE_BY_ID[route.page] ? route.page : 'overview';
  const page = PAGE_BY_ID[pageId];
  const canvasRef = useRef(null);
  const [activeSection, setActiveSection] = useState(page.sections?.[0]?.id);
  const [navOpen, setNavOpen] = useState(false);       // mobile drawer
  const [navCollapsed, setNavCollapsed] = useState(false); // desktop icon rail
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [hiddenLayers, setHiddenLayers] = useState([]);
  useEffect(() => { setHiddenLayers([]); }, [pageId]);
  // Eye icon in the Layers panel: hide/show a lesson section (layout is kept, like a hidden layer)
  useEffect(() => {
    const root = canvasRef.current; if (!root || !page.sections) return;
    page.sections.forEach((s) => root.querySelector(`#${CSS.escape(s.id)}`)?.classList.toggle('is-layer-hidden', hiddenLayers.includes(s.id)));
  }, [hiddenLayers, page.sections]);
  const toggleLayer = (id) => setHiddenLayers((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 1279px)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1279px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  // On narrower screens the properties panel starts closed and floats over the canvas
  const [panelOverlayOpen, setPanelOverlayOpen] = useState(false);
  const panelOpen = narrow ? panelOverlayOpen : settings.rightPanel;
  const togglePanel = () => (narrow ? setPanelOverlayOpen((v) => !v) : setSetting('rightPanel', !settings.rightPanel));

  useEffect(() => { markVisited(pageId); }, [pageId, markVisited]);
  useEffect(() => { document.title = `${page.title} · Adobo PutoShop`; return () => { document.title = 'Adobo PutoShop | A Creative Learning Experience'; }; }, [page.title]);

  // Page change → scroll to the requested section (or top) and close drawers
  useEffect(() => {
    setNavOpen(false);
    setPanelOverlayOpen(false);
    const el = canvasRef.current;
    if (!el) return;
    if (route.section) {
      requestAnimationFrame(() => {
        const target = el.querySelector(`#${CSS.escape(route.section)}`) || el.querySelector(`[data-anchor="${route.section}"]`);
        if (target) target.scrollIntoView({ block: 'start' });
      });
    } else {
      el.scrollTo({ top: 0 });
    }
  }, [pageId, route.section]);

  // Section spy for the outline + status bar
  useEffect(() => {
    const root = canvasRef.current;
    if (!root || !page.sections) return;
    setActiveSection(page.sections[0]?.id);
    const ids = page.sections.map((s) => s.id);
    const els = ids.map((id) => root.querySelector(`#${CSS.escape(id)}`)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActiveSection(vis[0].target.id);
      },
      { root, rootMargin: '0px 0px -65% 0px', threshold: 0 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pageId, page.sections]);

  const goSection = useCallback((id) => {
    const el = canvasRef.current?.querySelector(`#${CSS.escape(id)}`);
    if (el) {
      el.scrollIntoView({ behavior: document.documentElement.dataset.motion === 'reduce' ? 'auto' : 'smooth', block: 'start' });
      el.focus?.({ preventScroll: true });
    }
    setPanelOverlayOpen(false);
  }, []);

  // Global shortcuts: Ctrl/Cmd+K search, [ and ] previous/next section? keep it simple and predictable
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen(true); }
      if (e.key === 'Escape') { setNavOpen(false); setPanelOverlayOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const kind = pageKind(pageId);

  return (
    <div
      className="ws"
      data-nav={navCollapsed ? 'collapsed' : 'open'}
      data-panel={panelOpen ? 'open' : 'closed'}
      data-narrow={narrow || undefined}
    >
      <a href="#main-content" className="skip-link" onClick={(e) => { e.preventDefault(); canvasRef.current?.focus(); }}>Skip to lesson content</a>
      <TopBar
        onSearch={() => setPaletteOpen(true)}
        onToggleNav={() => (window.matchMedia('(max-width: 900px)').matches ? setNavOpen((v) => !v) : setNavCollapsed((v) => !v))}
        navOpen={navOpen || !navCollapsed}
        onTogglePanel={togglePanel}
        panelOpen={panelOpen}
        pageId={pageId}
      />
      <Toolbar section={pageId === 'tools' ? route.section : null} />
      <Sidebar pageId={pageId} collapsed={navCollapsed} mobileOpen={navOpen} onClose={() => setNavOpen(false)} onCollapse={() => setNavCollapsed(true)} />
      {(navOpen || (narrow && panelOverlayOpen)) && (
        <button className="ws__scrim" aria-label="Close panel" onClick={() => { setNavOpen(false); setPanelOverlayOpen(false); }} />
      )}

      <main className="ws__center">
        <DocTab page={page} kind={kind} />
        <div className="ruler ruler--top" aria-hidden="true" />
        <div className="ws__rowcanvas">
        <div className="ruler ruler--left" aria-hidden="true" />
        <div className="ws__canvas" ref={canvasRef} id="main-content" tabIndex={-1} aria-label={`${page.title} content`}>
          <PageView key={pageId} pageId={pageId} section={route.section} openPage={openPage} />
        </div>
        </div>
      </main>

      <RightPanel page={page} kind={kind} open={panelOpen} activeSection={activeSection} onSection={goSection} onClose={togglePanel} onTogglePanel={togglePanel} hidden={hiddenLayers} onToggleLayer={toggleLayer} />
      <StatusBar page={page} kind={kind} activeSection={activeSection} />
      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
    </div>
  );
}
