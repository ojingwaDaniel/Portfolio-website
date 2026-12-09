import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { Container, External } from '../ui';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <span>© {new Date().getFullYear()} {profile.shortName}</span>
        <div className="footer-social">{profile.social.map(link => <External key={link.label} href={link.href}>{link.label}</External>)}</div>
        <a className="icon-button" href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
      </Container>
    </footer>
  );
}
