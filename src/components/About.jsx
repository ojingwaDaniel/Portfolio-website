import { Check, Quote } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal, Section, Tags } from '../ui';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <Reveal className="panel about-bio">
          <h3>{profile.name}</h3>
          {profile.bio.map(text => <p key={text}>{text}</p>)}
          <ul className="checks">{profile.highlights.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
        </Reveal>
        <Reveal className="panel philosophy" delay={0.08}>
          <Quote size={28} aria-hidden="true" />
          <h3>My philosophy</h3>
          <blockquote>{profile.philosophy}</blockquote>
          <p className="mono">{profile.motto}</p>
          <Tags items={profile.interests} label="Interests" />
        </Reveal>
      </div>
    </Section>
  );
}
