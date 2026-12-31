import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/common/SectionHeader';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Academic Background"
          title="EDUCATION"
        />

        {/* Premium Glassmorphism Education Card */}
        <div
          ref={cardRef}
          className="glass-editorial relative overflow-hidden p-6 sm:p-10 lg:p-12"
        >
          {/* Subtle top-right ember glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none -right-20 -top-20 absolute h-64 w-64 rounded-full blur-3xl opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(255,107,53,0.45) 0%, rgba(255,48,48,0.12) 50%, transparent 75%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex items-center gap-2.5 border border-[#FF6B35]/30 bg-[#FF6B35]/10 px-3 py-1 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{PORTFOLIO_PROFILE.currentYear} Undergraduate</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-theme-primary">
                {PORTFOLIO_PROFILE.education}
              </h3>

              <p className="mt-2 font-heading text-lg sm:text-xl font-medium text-theme-primary/90">
                {PORTFOLIO_PROFILE.college}
              </p>

              <p className="mt-3 inline-flex items-center gap-2 font-mono-code text-xs text-theme-muted">
                <MapPin className="h-3.5 w-3.5 text-[#FF6B35]" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </p>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-theme-subtle pt-6">
                <span className="border border-theme-subtle px-3 py-1.5 font-mono-code text-[11px] uppercase tracking-wider text-theme-muted">
                  Computer Science Foundations
                </span>
                <span className="border border-theme-subtle px-3 py-1.5 font-mono-code text-[11px] uppercase tracking-wider text-theme-muted">
                  Placement Ambassador
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end justify-between border-t lg:border-t-0 lg:border-l border-theme-subtle pt-6 lg:pt-0 lg:pl-10">
              <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-theme-muted">
                Expected Graduation
              </span>
              <span className="mt-2 font-display text-5xl sm:text-6xl font-extrabold text-gradient-ember leading-none">
                {PORTFOLIO_PROFILE.expectedGraduation}
              </span>
              <span className="mt-3 font-mono-code text-xs uppercase tracking-[0.18em] text-[#FF6B35]">
                Currently in {PORTFOLIO_PROFILE.currentYear}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
