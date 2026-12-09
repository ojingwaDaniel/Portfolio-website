import { External, Photo, Tags } from '../ui';

export default function ProjectDetail({ project }) {
  const isSupportPhoto = project.category === 'it-support';
  const gallery = [{ name: project.image, size: project.imageSize, alt: 'Preview of ' + project.title }, ...(project.gallery || [])];

  return <>
    <div className="project-gallery" role="group" aria-label="Project gallery">
      {gallery.map(({ name, size, alt }, index) => (
        <figure className={'project-detail-image' + (isSupportPhoto ? ' project-detail-image--photo' : '')} key={name}
          style={isSupportPhoto ? { '--photo-backdrop': 'url("' + process.env.PUBLIC_URL + '/work/' + name + '-480.webp")' } : undefined}>
          <Photo name={name} alt={alt} width={size[0]} height={size[1]}
            sizes="(max-width: 900px) 90vw, 820px" loading={index === 0 ? 'eager' : 'lazy'} />
        </figure>
      ))}
    </div>
    <dl className="project-facts">
      <div><dt>Problem</dt><dd>{project.problem || 'Problem statement pending.'}</dd></div>
      <div><dt>Project overview</dt><dd>{project.description}</dd></div>
      <div><dt>My role</dt><dd>{project.role}</dd></div>
      <div><dt>Full stack</dt><dd><Tags items={project.tags} /></dd></div>
      <div><dt>Results</dt><dd>{project.results || 'Results pending.'}</dd></div>
    </dl>
    <div className="project-links">
      {project.live && <External href={project.live} className="work-link">Live site</External>}
      {project.github && <External href={project.github} className="work-link">Code</External>}
    </div>
  </>;
}
