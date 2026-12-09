import { lazy, Suspense, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, m, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { projects } from '../data/projects';
import { Button, ease } from '../ui';
import Overlay from '../ui/Overlay';
import ProjectCard from './ProjectCard';

const ProjectDetail = lazy(() => import('./ProjectDetail'));
const categories = { all: 'All projects', fullstack: 'Full stack', frontend: 'Frontend', 'it-support': 'IT support' };
const initialLimit = 6;
const featuredIds = new Set([1, 15]);
const isFeatured = project => featuredIds.has(project.id) || project.featured;

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);
  const grid = useRef(null);
  const reduced = useReducedMotion();
  const matches = projects.filter(project => filter === 'all' || project.category === filter);
  const featured = matches.filter(isFeatured).slice(0, 2);
  const regular = matches.filter(project => !featured.includes(project));
  const visible = [...featured, ...regular].slice(0, expanded ? undefined : initialLimit);

  function openDetails(project, element) {
    trigger.current = element;
    setSelected(project);
  }

  function closeDetails() {
    setSelected(null);
    window.requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  function showAll() {
    setExpanded(true);
    window.requestAnimationFrame(() => grid.current?.querySelectorAll('.project-hit')[initialLimit]?.focus());
  }

  return (
    <>
      <LayoutGroup id="work-filters">
        <m.div layoutScroll className="filters" aria-label="Project filters" role="group">
          {Object.entries(categories).map(([id, label]) => (
            <button type="button" key={id} aria-pressed={id === filter} onClick={() => { if (id !== filter) setExpanded(false); setFilter(id); }}>
              {id === filter && <m.span className="filter-indicator" layoutId={reduced ? undefined : 'selected'}
                transition={{ duration: reduced ? 0 : 0.3, ease }} />}
              <span>{label}</span>
            </button>
          ))}
        </m.div>
      </LayoutGroup>
      <p className="sr-only" role="status">{visible.length} of {matches.length} projects shown</p>
      <div className="project-grid" ref={grid} id="project-grid">
        <AnimatePresence initial={false} mode={reduced ? 'sync' : 'popLayout'}>
          {visible.map(project => <ProjectCard key={project.id} project={project}
            category={categories[project.category]} featured={featured.includes(project)} onDetails={openDetails} />)}
        </AnimatePresence>
      </div>
      {!expanded && matches.length > initialLimit &&
        <div className="project-more"><Button variant="secondary" onClick={showAll} aria-controls="project-grid">View all projects</Button></div>}
      {selected && <Overlay className="project-modal" labelledBy="project-detail-title" onClose={closeDetails}>
        <div className="project-detail-content">
          <div className="project-detail-top">
            <span className="mono project-category">{categories[selected.category]}</span>
            <button type="button" className="icon-button" onClick={closeDetails} autoFocus aria-label="Close project details"><X size={21} /></button>
          </div>
          <h2 id="project-detail-title">{selected.title}</h2>
          <Suspense fallback={<div className="project-detail-skeleton project-skeleton" role="status"><span className="sr-only">Loading project details…</span></div>}>
            <ProjectDetail project={selected} />
          </Suspense>
        </div>
      </Overlay>}
    </>
  );
}
