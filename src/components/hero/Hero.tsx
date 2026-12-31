import { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { scrollToSection } from '@/utils/scroll';
import { HeroPortrait } from './HeroPortrait';
import { runHeroTimeline } from './heroAnimations';

interface HeroProps {
  canAnimate: boolean;
  onNavbarReveal: () => void;
}

export function Hero({ canAnimate, onNavbarReveal }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const lightDotRef = useRef<HTMLDivElement>(null);
  const lightLineRef = useRef<HTMLDivElement>(null);
  const lightAuraRef = useRef<HTMLDivElement>(null);
  const nameCharsRef = useRef<HTMLSpanElement[]>([]);
  const portfolioWordRef = useRef<HTMLHeadingElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const rolesRef = useRef<HTMLParagraphElement>(null);
  const metaRowRef = useRef<HTMLDivElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canAnimate) return;

    const section = sectionRef.current;
    const lightDot = lightDotRef.current;
    const lightLine = lightLineRef.current;
    const lightAura = lightAuraRef.current;
    const portfolioWord = portfolioWordRef.current;
    const portraitWrap = portraitWrapRef.current;
    const tagline = taglineRef.current;
    const roles = rolesRef.current;
    const metaRow = metaRowRef.current;
    const ctaGroup = ctaGroupRef.current;
    const scrollCue = scrollCueRef.current;

    if (
      !section ||
      !lightDot ||
      !lightLine ||
      !lightAura ||
      !portfolioWord ||
      !portraitWrap ||
      !tagline ||
      !roles ||
      !metaRow ||
      !ctaGroup ||
      !scrollCue
    ) {
      onNavbarReveal();
      return;
    }

    const ctx = runHeroTimeline(
      {
        section,
        lightDot,
        lightLine,
        lightAura,
        nameChars: nameCharsRef.current.filter(Boolean),
        portfolioWord,
        portraitWrap,
        tagline,
        roles,
        metaRow,
        ctaGroup,
        scrollCue,
      },
      onNavbarReveal,
      reducedMotion
    );

    return () => ctx.revert();
  }, [canAnimate, onNavbarReveal, reducedMotion]);

  const fullNameChars = PORTFOLIO_PROFILE.name.toUpperCase().split('');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between bg-theme-primary px-5 pt-24 pb-7 sm:px-10 sm:pt-28 lg:px-16 lg:pt-32 overflow-hidden"
    >
      {/* Subtle directional ember light source */}
      <div
        ref={lightAuraRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute -top-20 right-[12%] h-[420px] w-[420px] rounded-full blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,107,53,0.12) 0%, rgba(255,48,48,0.05) 45%, rgba(8,8,8,0) 72%)',
          }}
        />
      </div>

      {/* Main Editorial Composition */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl">
        {/* Top Row: Luminous point + light trace + Name reveal */}
        <div className="mb-4 sm:mb-6 flex items-center gap-3">
          <div
            ref={lightDotRef}
            style={{
              opacity: 0,
              boxShadow: '0 0 14px 3px rgba(255, 107, 53, 0.65)',
            }}
            className="h-2 w-2 shrink-0 rounded-full bg-[#FF6B35]"
          />
          <div
            ref={lightLineRef}
            style={{ opacity: 0 }}
            className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-[#FF6B35] to-[#FF3030]/20"
          />
          <div className="overflow-hidden">
            <p className="font-mono-code text-[11px] sm:text-xs font-medium tracking-[0.26em] text-theme-primary/85">
              {fullNameChars.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  ref={(el) => {
                    if (el) nameCharsRef.current[index] = el;
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Centerpiece: Oversized PORTFOLIO title behind Integrated B&W Portrait */}
        <div className="relative">
          {/* Massive Display Title spanning full width (behind portrait) */}
          <div className="relative z-10 w-full overflow-hidden pointer-events-none">
            <h1
              ref={portfolioWordRef}
              style={{ opacity: 0 }}
              className="font-display text-[clamp(2.05rem,8.8vw,8.25rem)] font-extrabold leading-[0.86] uppercase text-theme-primary/90 select-none whitespace-nowrap"
            >
              PORT<span className="text-[#FF6B35]/90">FOLIO</span>
            </h1>
          </div>

          {/* Integrated Portrait (z-20 in front of typography) + Editorial Supporting Content */}
          <div className="relative z-20 -mt-6 sm:-mt-10 lg:-mt-24 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Lower-left Editorial Copy & CTAs */}
            <div className="lg:col-span-6 lg:pt-28 lg:pb-6 flex flex-col items-start order-2 lg:order-1">
              <p
                ref={taglineRef}
                style={{ opacity: 0 }}
                className="font-heading text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-theme-primary"
              >
                {PORTFOLIO_PROFILE.tagline}
              </p>

              <p
                ref={rolesRef}
                style={{ opacity: 0 }}
                className="mt-2 text-sm sm:text-base font-normal tracking-wide text-theme-muted"
              >
                {PORTFOLIO_PROFILE.primaryRoles}
              </p>

              <div
                ref={metaRowRef}
                style={{ opacity: 0 }}
                className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-l border-[#FF6B35] pl-3.5 text-xs font-mono-code tracking-wider text-theme-muted"
              >
                <span>{PORTFOLIO_PROFILE.location}</span>
                <span className="text-[#FF3030]" aria-hidden="true">/</span>
                <span>{PORTFOLIO_PROFILE.experience}</span>
              </div>

              <div
                ref={ctaGroupRef}
                style={{ opacity: 0 }}
                className="mt-8 flex w-full flex-col sm:w-auto sm:flex-row items-stretch sm:items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#projects', reducedMotion)}
                  className="group inline-flex items-center justify-center gap-3 bg-[#F5F5F5] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors duration-300 hover:bg-[#FF6B35] hover:text-[#080808] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#contact', reducedMotion)}
                  className="group inline-flex items-center justify-center gap-2.5 border-b border-theme-subtle px-2 py-3 text-xs font-medium uppercase tracking-[0.18em] text-theme-primary transition-colors duration-300 hover:border-[#FF6B35] hover:text-[#FF6B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                >
                  <span>Contact Me</span>
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#FF6B35] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Right / Integrated B&W Portrait with particle assembly (in front of PORTFOLIO) */}
            <div className="lg:col-span-6 flex items-end justify-center lg:justify-end order-1 lg:order-2 relative z-20">
              <HeroPortrait ref={portraitWrapRef} shouldAssemble={canAnimate} />
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Hairline Editorial Footer */}
      <div
        ref={scrollCueRef}
        style={{ opacity: 0 }}
        className="relative z-10 mx-auto mt-8 flex w-full max-w-7xl items-center justify-between border-t border-theme-subtle pt-4 text-[10px] sm:text-[11px] font-mono-code uppercase tracking-[0.22em] text-theme-muted"
      >
        <span>
          {PORTFOLIO_PROFILE.education} &bull; {PORTFOLIO_PROFILE.expectedGraduation}
        </span>
        <span className="hidden sm:inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
          {PORTFOLIO_PROFILE.college}
        </span>
      </div>
    </section>
  );
}
