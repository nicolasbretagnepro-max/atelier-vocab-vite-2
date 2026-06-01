import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((registration) => console.log('SW registered:', registration.scope))
      .catch((error) => console.warn('SW error:', error));
  });
}

if (import.meta.env.PROD) {
  registerServiceWorker();
}

createRoot(document.getElementById('root')).render(<App />);
