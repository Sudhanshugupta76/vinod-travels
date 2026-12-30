import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';
import { AdminApp } from './components/AdminApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      {window.location.pathname.startsWith('/admin') ? <AdminApp /> : <App />}
    </LanguageProvider>
  </StrictMode>
);
