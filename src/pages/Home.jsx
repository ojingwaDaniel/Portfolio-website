import { useEffect } from 'react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WorkSection from '../components/WorkSection';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Services from '../components/Services';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  useSmoothScroll();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.({ behavior: 'instant' });
  }, []);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Hero />
      <About />
      <Skills />
      <WorkSection />
      <Experience />
      <Services />
      <Contact />
    </main>
    <Footer />
  </>;
}
