import { useEffect, useState } from 'react';

/**
 * Returns true only on pointer-capable devices (desktop mouse/trackpad).
 * Used to disable hover-dependent effects (magnetic pull, 3D tilt, spotlight) on touch screens.
 */
export function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return canHover;
}
