import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Entry from './screens/Entry.jsx';
import Splash from './screens/Splash.jsx';
import Welcome from './screens/Welcome.jsx';
import { useApp, playTone } from './hooks/AppContext.jsx';
/* The workspace (all lessons and showcases) is its own chunk; it is prefetched
   as soon as the app opens, so it is ready long before the splash ends. */
const loadWorkspace = () => import('./workspace/Workspace.jsx');
const Workspace = lazy(loadWorkspace);

/* Screen flow: entry (icon) → splash → welcome (#/home) → workspace (#/learn/...)
   Deep links to #/learn/... open the workspace directly. */
export default function App() {
  const { route, navigate, reducedMotion, settings } = useApp();
  const [phase, setPhase] = useState('idle'); // idle | launching | splash
  useEffect(() => { loadWorkspace(); }, []);

  const launch = useCallback(() => {
    if (settings.uiSounds) playTone('launch');
    setPhase('launching');
    setTimeout(() => setPhase('splash'), reducedMotion ? 0 : 440);
  }, [reducedMotion, settings.uiSounds]);

  const finishSplash = useCallback(() => {
    setPhase('idle');
    navigate('#/home');
  }, [navigate]);

  if (route.screen === 'workspace') return <Suspense fallback={<div className="ws-loading" role="status">Opening workspace…</div>}><Workspace /></Suspense>;
  if (route.screen === 'welcome') return <Welcome />;
  if (phase === 'splash') return <Splash onDone={finishSplash} reduced={reducedMotion} />;
  return <Entry onLaunch={launch} launching={phase === 'launching'} />;
}
