import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// ── Scroll reveal observer ──
function initReveal() {
  document.documentElement.classList.add('reveal-ready');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.in = '1';
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
  );

  function scan() {
    document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in="1"])').forEach((el) => {
      io.observe(el);
    });
  }

  scan();
  // Re-scan periodically so newly mounted sections are picked up
  setInterval(scan, 700);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReveal);
} else {
  initReveal();
}

createRoot(document.getElementById('root')!).render(<App />);
