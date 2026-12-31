import { useEffect, useRef } from 'react';
import { Award, Briefcase, CheckCircle2, Code2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  EXPERIENCE_TIMELINE,
  HACKATHONS,
  LEADERSHIP_EXPERIENCE,
} from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !blocksRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(blocksRef.current?.children ?? [], {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: blocksRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="04"
          eyebrow="Track Record"
          title="EXPERIENCE &"
          highlight="LEADERSHIP"
        />

        <div ref={blocksRef} className="space-y-14">
          {/* Compact Editorial Internship Timeline */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <Briefcase className="h-4 w-4 text-[#FF6B35]" />
              <h3 className="font-mono-code text-xs uppercase tracking-[0.22em] text-theme-muted">
                Industry Experience
              </h3>
            </div>

            <div className="space-y-6 border-l border-theme-subtle pl-6 sm:pl-8">
              {EXPERIENCE_TIMELINE.map((item) => (
                <article
                  key={item.id}
                  className="relative border border-theme-subtle bg-theme-secondary p-6 sm:p-8 transition-colors hover:border-[#FF6B35]/45"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-8 h-2.5 w-2.5 rounded-full bg-[#FF6B35] ring-4 ring-[var(--bg-primary)]"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                        {item.year} &bull; {item.location}
                      </span>
                      <h4 className="mt-1.5 font-display text-xl sm:text-2xl font-bold uppercase text-theme-primary">
                        {item.role}
                      </h4>
                      <p className="mt-1 font-heading text-base text-theme-primary/85">
                        {item.organization}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 border border-[#FF6B35]/35 bg-[#FF6B35]/10 px-3 py-1 font-mono-code text-[11px] uppercase tracking-wider text-[#FF6B35]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.status}
                    </span>
                  </div>

                  {item.project && (
                    <div className="mt-5 border-t border-theme-subtle pt-4">
                      <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-theme-muted">
                        Internship Project
                      </span>
                      <p className="mt-1 font-heading text-base font-medium text-theme-primary">
                        {item.project}
                      </p>
                    </div>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-theme-subtle bg-theme-primary px-2.5 py-1 font-mono-code text-[11px] text-theme-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Dedicated Leadership Experience */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <Award className="h-4 w-4 text-[#FF6B35]" />
              <h3 className="font-mono-code text-xs uppercase tracking-[0.22em] text-theme-muted">
                Leadership Experience
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {LEADERSHIP_EXPERIENCE.map((item) => (
                <article
                  key={item.id}
                  className="border border-theme-subtle bg-theme-secondary p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div>
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#FF6B35]">
                      Campus Leadership
                    </span>
                    <h4 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold uppercase text-theme-primary">
                      {item.role}
                    </h4>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-heading text-base sm:text-lg font-medium text-theme-primary">
                      {item.institution}
                    </p>
                    <p className="mt-1 font-mono-code text-xs uppercase tracking-wider text-theme-muted">
                      {item.period}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Hackathons & Technical Participation */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <Code2 className="h-4 w-4 text-[#FF6B35]" />
              <h3 className="font-mono-code text-xs uppercase tracking-[0.22em] text-theme-muted">
                Hackathons &amp; Submissions
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HACKATHONS.map((hack) => (
                <article
                  key={hack.id}
                  className="glass-editorial p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#FF6B35]/45"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                        {hack.event}
                      </span>
                      {hack.category && (
                        <span className="border border-theme-subtle px-2.5 py-0.5 font-mono-code text-[10px] uppercase tracking-wider text-theme-muted">
                          {hack.category}
                        </span>
                      )}
                    </div>

                    <h4 className="font-heading text-lg sm:text-xl font-semibold text-theme-primary">
                      {hack.title}
                    </h4>

                    {hack.problemStatementId && (
                      <p className="mt-2 font-mono-code text-xs text-theme-muted">
                        Problem Statement ID:{' '}
                        <span className="text-theme-primary">{hack.problemStatementId}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-theme-subtle pt-4">
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-theme-muted">
                      Status:{' '}
                      <span className="text-theme-primary">{hack.status}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
