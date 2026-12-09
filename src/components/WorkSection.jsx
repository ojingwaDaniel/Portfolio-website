import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Section } from '../ui';

const Projects = lazy(() => import('./Projects'));

export default function WorkSection() {
  const marker = useRef(null);
  const [ready, setReady] = useState(() => window.location.hash === '#projects' || !('IntersectionObserver' in window));

  useEffect(() => {
    if (ready) return undefined;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setReady(true);
    }, { rootMargin: '600px 0px' });
    observer.observe(marker.current);
    const onHashChange = () => {
      if (window.location.hash === '#projects') setReady(true);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [ready]);

  return <Section id="projects" title="Selected work" className="work-section">
    {ready ? <Suspense fallback={<div className="project-grid" role="status">
        <span className="sr-only">Loading projects…</span>
        {Array.from({ length: 6 }, (_, index) => <div key={index} aria-hidden="true"
          className={'project-detail-skeleton project-skeleton' + (index < 2 ? ' project--featured' : '')} />)}
      </div>}><Projects /></Suspense>
      : <div ref={marker}><button type="button" className="button button--secondary" onClick={() => setReady(true)}>View projects</button></div>}
  </Section>;
}
