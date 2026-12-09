import { useRef } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const spring = { stiffness: 320, damping: 25 };

export default function MagneticLink({ href, children, className = '' }) {
  const reduced = useReducedMotion();
  const bounds = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, spring);
  const smoothY = useSpring(y, spring);

  return <a className={'button button--primary ' + className} href={href}
    onPointerEnter={event => {
      if (!reduced && event.pointerType === 'mouse') bounds.current = event.currentTarget.getBoundingClientRect();
    }}
    onPointerMove={event => {
      if (!bounds.current) return;
      const { left, top, width, height } = bounds.current;
      x.set((event.clientX - left - width / 2) * 0.09);
      y.set((event.clientY - top - height / 2) * 0.14);
    }}
    onPointerLeave={() => {
      bounds.current = null;
      x.set(0);
      y.set(0);
    }}>
    <m.span className="magnetic-label" style={reduced ? undefined : { x: smoothX, y: smoothY }}>{children}</m.span>
  </a>;
}
