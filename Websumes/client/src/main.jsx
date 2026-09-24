import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ErrorBoundary from './components/common/ErrorBoundary';
import './index.css'; // <-- Make sure your main CSS (for Tailwind) is imported
import { DarkModeProvider } from './context/DarkModeContext';
import ScrollToTop from './components/common/scrollToTop';

import { initAnalytics } from './analytics';

// Initialize Google Analytics once on app startup
initAnalytics();

const container = document.getElementById('root');

if (!container) {
  throw new Error("Root element '#root' was not found.");
}

const app = (
  <ErrorBoundary>
    <DarkModeProvider>
      <BrowserRouter>
        <ScrollToTop/>
        <App />
      </BrowserRouter>
    </DarkModeProvider>
  </ErrorBoundary>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
