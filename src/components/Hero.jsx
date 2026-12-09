import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import HeroNetwork from './HeroNetwork';
import MagneticLink from '../ui/MagneticLink';
import TechTicker from './TechTicker';
import { profile } from '../data/profile';
import { Button, Container, Reveal } from '../ui';

const icons = [Github, Linkedin, null];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero-inner">
        <div className="hero-stage">
          <div className="hero-scene"><HeroNetwork /></div>
          <div className="hero-meta mono">
            <span><span className="status-dot" />{profile.available}</span>
            <span><MapPin size={14} aria-hidden="true" />{profile.location}</span>
          </div>
          <div className="hero-copy">
            <Reveal intro className="hero-role mono">{profile.role}</Reveal>
            <Reveal intro as="h1" id="hero-title" className="hero-title" delay={0.07}>
              <span>{profile.shortName}</span>{' '}<span>{profile.name.slice(profile.shortName.length).trim()}</span>
            </Reveal>
            <Reveal intro delay={0.15}><p className="hero-intro">{profile.intro}</p></Reveal>
            <Reveal intro delay={0.22} className="hero-actions">
              <MagneticLink href="#projects">View my work <ArrowUpRight size={16} aria-hidden="true" /></MagneticLink>
              <Button href={profile.resume} variant="secondary" download>Download CV <Download size={16} aria-hidden="true" /></Button>
            </Reveal>
          </div>
          <div className="hero-edge">
            <a href="#about" className="hero-scroll mono"><ArrowDown size={16} aria-hidden="true" /> Explore</a>
            <div className="hero-social">
              {profile.social.map(({ label, href }, index) => {
                const Icon = icons[index];
                return <a className="icon-button" href={href} key={label} aria-label={label} target="_blank" rel="noopener noreferrer">
                  {Icon ? <Icon size={17} aria-hidden="true" /> : <span aria-hidden="true">𝕏</span>}
                </a>;
              })}
            </div>
          </div>
        </div>
        <TechTicker />
      </Container>
    </section>
  );
}
