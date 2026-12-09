import { useEffect } from 'react';

export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    let instance;
    let generation = 0;

    async function update() {
      const current = ++generation;
      instance?.destroy();
      instance = undefined;
      if (!preference.matches) return;

      try {
        const { default: Lenis } = await import('lenis');
        if (current === generation) {
          instance = new Lenis({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true, lerp: 0.12 });
        }
      } catch {
        // Native scrolling remains available if the optional motion chunk cannot load.
      }
    }

    update();
    preference.addEventListener('change', update);
    return () => {
      generation++;
      preference.removeEventListener('change', update);
      instance?.destroy();
    };
  }, []);
}
