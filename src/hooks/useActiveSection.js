import { useEffect, useState } from 'react';

export function useActiveSection(ids) {
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    let observer;
    const track = () => {
      observer?.disconnect();
      const offset = Math.min(128, Math.round(window.innerHeight * 0.3));
      observer = new IntersectionObserver(entries => {
        const current = entries.find(entry => entry.isIntersecting);
        if (current) setActive(current.target.id);
      }, { rootMargin: `-${offset}px 0px -${window.innerHeight - offset - 1}px 0px` });
      ids.forEach(id => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      });
    };
    track();
    window.addEventListener('resize', track);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', track);
    };
  }, [ids]);
  return active;
}
