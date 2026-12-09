import { Component, lazy, Suspense } from 'react';
import { LazyMotion, domMax, MotionConfig } from 'framer-motion';
import { Button, Container } from './ui';

const Home = lazy(() => import('./pages/Home'));
const NotFound = lazy(() => import('./pages/NotFound'));
const basePath = new URL((process.env.PUBLIC_URL || '') + '/', window.location.origin).pathname.replace(/\/$/, '');

function Loading() {
  return <div className="system-page"><Container>
    <div className="loading-status mono" role="status"><span className="status-dot" />Loading portfolio…</div>
  </Container></div>;
}

class ErrorBoundary extends Component {
  state = { error: false };

  static getDerivedStateFromError() { return { error: true }; }

  render() {
    if (!this.state.error) return this.props.children;
    return <main className="system-page"><Container>
      <h1>Something went wrong.</h1>
      <p>Reload the page to try again.</p>
      <Button onClick={() => window.location.reload()}>Reload page</Button>
    </Container></main>;
  }
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  const isHome = path === basePath || path === basePath + '/index.html';
  return <ErrorBoundary>
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<Loading />}>{isHome ? <Home /> : <NotFound />}</Suspense>
      </MotionConfig>
    </LazyMotion>
  </ErrorBoundary>;
}
