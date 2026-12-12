import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './app/App';
import '../../../shared/ui/tokens.css';
import './styles/global.css';
import '../../../shared/ui/map-tabs.css';
const reviewBuild = import.meta.env.VITE_REVIEW_HASH_ROUTER === 'true';
const Router = reviewBuild ? HashRouter : BrowserRouter;

// Offline support (public/sw.js): a guide opened once keeps working on a bad connection. Production only,
// after load so it never competes with the first paint.
if (import.meta.env.PROD && !reviewBuild && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // The worker saves what passes through it. On a first visit this page's files loaded before it was there, so
    // once it takes over, ask for them again: they come from the browser's own cache and the open guide is saved.
    if (!navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        const files = performance.getEntriesByType('resource').map(({ name }) => name);
        new Set(files.filter((name) => name.startsWith(`${window.location.origin}/assets/`))).forEach((name) => fetch(name).catch(() => {}));
      }, { once: true });
    }
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
);
