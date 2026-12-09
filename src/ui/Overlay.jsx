import { useLayoutEffect, useRef } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ease } from './index';

export default function Overlay({ className, labelledBy, onClose, children }) {
  const dialog = useRef(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  function loopFocus(event) {
    if (event.key !== 'Tab') return;
    const focusable = [...event.currentTarget.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable.at(-1);
    const from = event.shiftKey ? first : last;
    const to = event.shiftKey ? last : first;
    if (to && document.activeElement === from) {
      event.preventDefault();
      to.focus();
    }
  }

  return <dialog ref={dialog} data-lenis-prevent className={className} aria-labelledby={labelledBy} onKeyDown={loopFocus}
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <m.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.4, ease }}>
      {children}
    </m.div>
  </dialog>;
}
