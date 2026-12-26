import Lenis from '@studio-freight/lenis';
import { useEffect } from 'react';

const useLenisSmoothScroll = (enabled: boolean) => {
  useEffect(() => {
    if (!enabled || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;

    const lenis = new Lenis();

    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [enabled]);
};

export default useLenisSmoothScroll;
