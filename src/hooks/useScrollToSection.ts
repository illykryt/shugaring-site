import { useCallback } from 'react';

export const useScrollToSection = () => {
  return useCallback((event: React.MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);
};
