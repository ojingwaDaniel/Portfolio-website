import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button, Container, Reveal } from '../ui';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Ojingwa Daniel';
  }, []);

  return <main className="system-page">
    <Container>
      <Reveal intro>
        <p className="mono project-category">404</p>
        <h1>Page not found.</h1>
        <p>The address may have changed or the page may have moved.</p>
        <Button href={process.env.PUBLIC_URL + '/'}><ArrowLeft size={17} aria-hidden="true" /> Return to portfolio</Button>
      </Reveal>
    </Container>
  </main>;
}
