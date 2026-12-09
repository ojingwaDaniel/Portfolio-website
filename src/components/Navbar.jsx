import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, m, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navigation, profile } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';
import { Container, ease } from '../ui';
import MagneticLink from '../ui/MagneticLink';
import Overlay from '../ui/Overlay';

const ids = navigation.map(item => item.id);

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(ids);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [open, setOpen] = useState(false);
  const current = hovered || active;

  useMotionValueEvent(scrollY, 'change', value => setScrolled(value > 32));

  useEffect(() => {
    if (!open) return undefined;
    const desktop = window.matchMedia('(min-width: 960px)');
    const closeOnDesktop = event => { if (event.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  function visitSection(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(false);
    window.requestAnimationFrame(() => {
      window.location.hash = id;
      document.getElementById(id)?.focus({ preventScroll: true });
    });
  }

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <Container className="header-inner">
        <a className="brand" href="#home" aria-label={profile.shortName + ' home'}>
          <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
            <path className="brand-o" d="M23 16.5a8 8 0 1 0 0 11" />
            <path className="brand-d" d="M22 14h4.5a8 8 0 0 1 0 16H22V14Z" />
          </svg>
        </a>
        <LayoutGroup id="desktop-navigation">
          <nav className="main-nav" aria-label="Main navigation" onPointerLeave={() => setHovered(null)}>
            {navigation.map(({ id, label }) => (
              <a href={'#' + id} key={id} onPointerEnter={event => {
                if (event.pointerType === 'mouse') setHovered(id);
              }} aria-current={active === id ? 'location' : undefined}>
                {current === id && <m.span className="nav-indicator" layoutId={reduced ? undefined : 'active'}
                  transition={{ duration: reduced ? 0 : 0.35, ease }} />}
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </LayoutGroup>
        <div className="header-actions">
          <button className="icon-button theme-button" type="button" onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            <AnimatePresence initial={false} mode="wait">
              <m.span key={theme} aria-hidden="true" initial={reduced ? false : { rotate: -60, opacity: 0, scale: 0.75 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 60, opacity: 0, scale: 0.75 }}
                transition={{ duration: reduced ? 0 : 0.16 }}>
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </m.span>
            </AnimatePresence>
          </button>
          <MagneticLink className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></MagneticLink>
          <button className="icon-button menu-toggle" type="button" onClick={() => setOpen(true)}
            aria-haspopup="dialog" aria-expanded={open} aria-label="Open menu"><Menu size={21} /></button>
        </div>
      </Container>
      {open && <Overlay className="site-menu" labelledBy="menu-title" onClose={() => setOpen(false)}>
        <Container className="mobile-menu-content">
          <div className="mobile-menu-top">
            <h2 id="menu-title" className="mono">Menu</h2>
            <button className="icon-button" type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map(({ id, label }, index) => <m.a key={id} href={'#' + id}
              aria-current={active === id ? 'location' : undefined} onClick={event => visitSection(event, id)}
              initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0 : index * 0.04, duration: reduced ? 0 : 0.35, ease }}>
              {label}<ArrowUpRight size={20} aria-hidden="true" />
            </m.a>)}
          </nav>
        </Container>
      </Overlay>}
    </header>
  );
}
