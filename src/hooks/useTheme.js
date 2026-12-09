import { useState } from 'react';

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#101010' : '#f7f7f7');
    try { localStorage.setItem('portfolio-theme', next); } catch {}
    setTheme(next);
  }
  return { theme, toggleTheme };
}
