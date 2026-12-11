import { Braces, Cable, Code2, Database, FileCode, Gem, Layout, Server, Smartphone } from 'lucide-react';
import { skillGroups, tools } from '../data/skills';
import { Reveal, Section, Tags } from '../ui';

const categoryIcons = [Layout, Server, Smartphone];
const technologyIcons = [
  [FileCode, Braces, Code2, Code2, Layout],
  [Braces, Gem, Server, Cable],
  [Smartphone, Smartphone, Database, Database, Database],
];

export default function Skills() {
  return (
    <Section id="skills" title="Technical stack" className="stack-section">
      <p className="stack-note">Proficiency levels are self-assessed.</p>
      <div className="stack-groups">
        {skillGroups.map(({ title, items }, groupIndex) => {
          const Category = categoryIcons[groupIndex];
          return (
            <div key={title} className="stack-group">
              <Reveal className="stack-heading">
                <span className="tile-icon"><Category size={20} aria-hidden="true" /></span>
                <h3>{title}</h3>
              </Reveal>
              <Reveal as="ul" className="skills-grid" onViewportEnter={entry => { entry.target.dataset.skillsVisible = 'true'; }}>
                {items.map(({ name, level }, index) => {
                  const Icon = technologyIcons[groupIndex][index];
                  return (
                    <li key={name} className="panel skill">
                      <div className="skill-meta">
                        <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
                        {level && <span className="mono skill-level" aria-label={level + ' percent self-assessed proficiency'}>{level}%</span>}
                      </div>
                      <strong>{name}</strong>
                      {level && (
                        <span className="skill-track" aria-hidden="true">
                          <span className="skill-fill" style={{ '--skill-level': level / 100, '--skill-delay': index * 45 + 'ms' }} />
                        </span>
                      )}
                    </li>
                  );
                })}
              </Reveal>
            </div>
          );
        })}
      </div>
      <Reveal className="panel stack-tools">
        <h3>Tools & infrastructure</h3>
        <Tags items={tools} />
      </Reveal>
    </Section>
  );
}
