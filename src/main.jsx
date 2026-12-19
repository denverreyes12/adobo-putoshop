import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/figtree';
import './styles/tokens.css';
import './styles/base.css';
import './styles/screens.css';
import './styles/workspace.css';
import './styles/lesson.css';
import './styles/lessons-extra.css';
import './styles/showcase.css';
import './styles/about.css';
import { AppProvider } from './hooks/AppContext.jsx';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
);
