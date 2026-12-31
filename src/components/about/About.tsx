import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import pranavCutout from '@/assets/pranav-cutout.png';
import { SectionHeader } from '@/components/common/SectionHeader';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(portraitRef.current, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from(copyRef.current?.children ?? [], {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: copyRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="CRAFTING"
          highlight="INTERFACES"
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Integration */}
          <div ref={portraitRef} className="lg:col-span-5">
            <div className="relative overflow-hidden border border-theme-subtle bg-theme-secondary">
              <div className="flex items-center justify-between border-b border-theme-subtle px-4 py-2.5">
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-theme-muted">
                  Profile / {PORTFOLIO_PROFILE.shortName}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
              </div>

              <div className="relative flex items-end justify-center pt-6 px-6">
                <img
                  src={pranavCutout}
                  alt="Pranav Hari SRM portrait"
                  loading="lazy"
                  decoding="async"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 72%, transparent 98%)',
                    maskImage:
                      'linear-gradient(to bottom, black 72%, transparent 98%)',
                  }}
                  className="h-auto w-full max-w-[260px] object-contain grayscale contrast-125"
                />
              </div>

              <div className="grid grid-cols-2 border-t border-theme-subtle text-[11px] font-mono-code">
                <div className="border-r border-theme-subtle p-3.5">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-theme-muted">
                    Base
                  </span>
                  <span className="mt-1 block text-theme-primary">Tiruchirappalli, IN</span>
                </div>
                <div className="p-3.5">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-theme-muted">
                    Experience
                  </span>
                  <span className="mt-1 block text-[#FF6B35]">2 Years Hands-on</span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Bio & Identity */}
          <div ref={copyRef} className="lg:col-span-7 flex flex-col justify-between">
            <p className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.2] tracking-tight text-theme-primary">
              {PORTFOLIO_PROFILE.bio[0]}
            </p>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-theme-muted">
              {PORTFOLIO_PROFILE.bio[1]}
            </p>

            {/* Roles */}
            <div className="mt-10 border-t border-theme-subtle pt-8">
              <span className="block font-mono-code text-[11px] uppercase tracking-[0.22em] text-theme-muted mb-4">
                Professional Identities
              </span>
              <div className="flex flex-wrap gap-2.5">
                {PORTFOLIO_PROFILE.roles.map((role) => (
                  <span
                    key={role}
                    className="border border-theme-subtle bg-theme-secondary px-3.5 py-2 font-mono-code text-xs uppercase tracking-wider text-theme-primary transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Facts Row */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-theme-subtle pt-8">
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-theme-muted">
                  Degree
                </span>
                <p className="mt-1.5 font-heading text-sm font-semibold text-theme-primary">
                  {PORTFOLIO_PROFILE.education}
                </p>
              </div>
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-theme-muted">
                  Institution
                </span>
                <p className="mt-1.5 font-heading text-sm font-semibold text-theme-primary">
                  {PORTFOLIO_PROFILE.college}
                </p>
              </div>
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-theme-muted">
                  Status
                </span>
                <p className="mt-1.5 font-heading text-sm font-semibold text-[#FF6B35]">
                  {PORTFOLIO_PROFILE.currentYear} &bull; {PORTFOLIO_PROFILE.expectedGraduation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
