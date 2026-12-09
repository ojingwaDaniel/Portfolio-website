import { ArrowDownToLine, Award, Briefcase, MapPin } from 'lucide-react';
import { certifications, experiences } from '../data/experience';
import { profile } from '../data/profile';
import { Button, Reveal, Section, Tags } from '../ui';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" action={<Button href={profile.resume} download variant="secondary">Download CV <ArrowDownToLine size={16} aria-hidden="true" /></Button>}>
      <div className="experience-grid">
        <ol className="timeline">
          {experiences.map((role, index) => <Reveal as="li" key={role.role} delay={index * 0.05}>
            <span className="timeline-point"><Briefcase size={16} aria-hidden="true" /></span>
            <div className="timeline-card panel">
              <div className="timeline-meta mono"><span>{role.period}</span>{role.location && <span><MapPin size={14} aria-hidden="true" />{role.location}</span>}</div>
              <h3>{role.role}</h3>
              <p className="company">{role.company}</p>
              <p>{role.description}</p>
              <Tags items={role.achievements} label="Areas of work" />
            </div>
          </Reveal>)}
        </ol>
        <Reveal as="aside" className="panel credentials" delay={0.08} aria-labelledby="credentials">
          <span className="tile-icon"><Award size={21} aria-hidden="true" /></span>
          <h3 id="credentials">Certifications</h3>
          <ul>{certifications.map(cert => <li key={cert.name}><strong>{cert.name}</strong><span className="mono">{cert.issuer} · {cert.year}</span></li>)}</ul>
        </Reveal>
      </div>
    </Section>
  );
}
