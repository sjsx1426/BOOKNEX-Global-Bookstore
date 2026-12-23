import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { StoreProvider } from './context/StoreContext.jsx';
import { SoundProvider } from './context/SoundContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <SoundProvider>
          <StoreProvider>
            <App />
          </StoreProvider>
        </SoundProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);
