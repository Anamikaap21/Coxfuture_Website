import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './styles/variables.css';
import './styles/global.css';
import { AppContent } from './App';

const rootElement = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  </StrictMode>
);

function loadInitialRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return import('./pages/Home');
  if (path === '/about' || path === '/team') return import('./pages/About');
  if (path === '/services') return import('./pages/Services');
  if (path.startsWith('/services/')) return import('./pages/ServiceDetail');
  if (path === '/industries') return import('./pages/Industries');
  if (path === '/portfolio') return import('./pages/Portfolio');
  if (path === '/contact') return import('./pages/Contact');
  if (path === '/careers' || path === '/privacy-policy' || path === '/terms-of-service') {
    return import('./pages/Legal');
  }
  return import('./pages/NotFound');
}

if (rootElement.hasChildNodes()) {
  loadInitialRoute(window.location.pathname)
    .then(() =>
      hydrateRoot(rootElement, app, {
        onRecoverableError(error, errorInfo) {
          console.error('React recovered from a rendering error:', error, errorInfo.componentStack);
        },
      })
    )
    .catch((error) => {
      console.error('Failed to load the page before hydration:', error);
    });
} else {
  createRoot(rootElement).render(app);
}
