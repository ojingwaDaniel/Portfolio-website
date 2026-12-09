import { forwardRef, useRef, useState } from 'react';
import { m, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ease, Photo } from '../ui';

const ProjectCard = forwardRef(function ProjectCard({ project, category, featured, onDetails }, ref) {
  const reduced = useReducedMotion();
  const bounds = useRef(null);
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);
  const [imageReady, setImageReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const hiddenTech = project.tags.length - 3;
  const title = 'project-title-' + project.id;
  const summary = 'project-summary-' + project.id;

  function moveSpotlight(event) {
    if (!bounds.current) return;
    spotlightX.set(event.clientX - bounds.current.left);
    spotlightY.set(event.clientY - bounds.current.top);
  }

  return (
    <m.article ref={ref} className={'project' + (featured ? ' project--featured' : '')}
      layout={reduced ? false : 'position'} initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.3, ease }}>
      <div className="project-card"
        onPointerEnter={event => {
          if (reduced || event.pointerType !== 'mouse') return;
          bounds.current = event.currentTarget.getBoundingClientRect();
          moveSpotlight(event);
        }}
        onPointerMove={moveSpotlight} onPointerLeave={() => { bounds.current = null; }}>
        {!reduced && <m.span className="project-spotlight" aria-hidden="true" style={{ x: spotlightX, y: spotlightY }} />}
        <div className="project-frame">
          <div className="project-browser" aria-hidden="true"><i /><i /><i /></div>
          <div className={'project-image' + (project.category === 'it-support' ? ' project-image--photo' : '') + (imageReady ? '' : ' is-loading')}>
            {imageFailed ? <span className="project-image-error">Preview unavailable</span> :
              <Photo name={project.image} alt="" width={project.imageSize[0]} height={project.imageSize[1]}
                sizes={featured ? '(max-width: 619px) calc(100vw - 34px), (max-width: 1099px) 46vw, 610px' : '(max-width: 619px) calc(100vw - 34px), (max-width: 1099px) 46vw, 305px'}
                onLoad={() => setImageReady(true)} onError={() => { setImageReady(true); setImageFailed(true); }} />}
          </div>
          <span className="project-badge">{category}</span>
        </div>
        <div className="project-body">
          <h3 id={title}>{project.title}</h3>
          <p className="project-summary" id={summary}>{project.summary}</p>
          <ul className="project-chips" aria-label="Technologies">
            {project.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
            {hiddenTech > 0 && <li className="project-chip-more"><span aria-hidden="true">+{hiddenTech}</span><span className="sr-only">{hiddenTech} more technologies</span></li>}
          </ul>
          <ArrowUpRight className="project-arrow" size={21} aria-hidden="true" />
        </div>
        <button type="button" className="project-hit" aria-labelledby={title} aria-describedby={summary} aria-haspopup="dialog"
          onClick={event => onDetails(project, event.currentTarget)} />
      </div>
    </m.article>
  );
});

export default ProjectCard;
