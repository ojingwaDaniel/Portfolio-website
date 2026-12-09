import { Cable, Code2, Network } from 'lucide-react';
import { services } from '../data/profile';
import { Reveal, Section } from '../ui';

const icons = [Code2, Cable, Network];

export default function Services() {
  return (
    <Section id="services" title="How I can help">
      <div className="services-grid">{services.map(({ title, description }, index) => {
        const Icon = icons[index];
        return <Reveal key={title} as="article" delay={index * 0.06} className="panel service">
          <span className="tile-icon"><Icon size={21} aria-hidden="true" /></span>
          <h3>{title}</h3><p>{description}</p>
        </Reveal>;
      })}</div>
    </Section>
  );
}
