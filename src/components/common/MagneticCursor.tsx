import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Subtle editorial magnetic cursor for desktop pointer devices.
 * Automatically disabled on touch screens and when reduced motion is enabled.
 */
export function MagneticCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' });

    let visible = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      }
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [data-magnetic="true"]');
      if (interactive) {
        gsap.to(ring, {
          scale: 1.65,
          borderColor: '#FF6B35',
          duration: 0.22,
          ease: 'power2.out',
        });
        gsap.to(dot, { scale: 0.6, backgroundColor: '#FF6B35', duration: 0.2 });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [data-magnetic="true"]');
      if (interactive) {
        gsap.to(ring, {
          scale: 1,
          borderColor: 'rgba(255, 107, 53, 0.45)',
          duration: 0.22,
          ease: 'power2.out',
        });
        gsap.to(dot, { scale: 1, backgroundColor: '#FF6B35', duration: 0.2 });
      }
    };

    const onMouseLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-[#FF6B35]/45 opacity-0 transition-colors"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#FF6B35] opacity-0"
      />
    </div>
  );
}
