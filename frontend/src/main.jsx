import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const firebaseConfigured = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_PROJECT_ID &&
  import.meta.env.VITE_FIREBASE_APP_ID
);
const useDemo = import.meta.env.VITE_MARKETPLACE_DEMO === 'true' ||
  new URLSearchParams(window.location.search).has('demo') || !firebaseConfigured;
const Marketplace = useDemo ? lazy(() => import('./pages/MarketplaceDemo.jsx')) : lazy(() => import('./App.jsx'));

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={<p role="status">Loading EcoTextile Marketplace…</p>}>
      <Marketplace />
    </Suspense>
  </React.StrictMode>
);
