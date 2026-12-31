import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ALL_SKILLS, SKILL_CATEGORIES } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { SkillItem } from '@/types/portfolio';
import { TechSphere } from './TechSphere';

gsap.registerPlugin(ScrollTrigger);

export function Skills() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(ALL_SKILLS[3] ?? null);
  const [showEstimates, setShowEstimates] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current?.children ?? [], {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="TECHNICAL"
          highlight="ARSENAL"
          subtitle="Frontend engineering, full-stack web architecture, interactive motion, and core programming foundations."
        />

        {/* Animated Technology Marquee */}
        <div
          aria-label="Technology stack marquee"
          className="mb-14 overflow-hidden border-y border-theme-subtle py-4"
        >
          <div className="flex w-max animate-marquee items-center gap-8">
            {[...ALL_SKILLS, ...ALL_SKILLS].map((skill, idx) => (
              <div key={`${skill.name}-${idx}`} className="flex items-center gap-8">
                <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-theme-primary/90 whitespace-nowrap">
                  {skill.name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Combined Grid + 3D Interactive Sphere */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Categorized Skills Grid */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-theme-muted">
                Categorized Stack
              </span>
              <button
                type="button"
                onClick={() => setShowEstimates((prev) => !prev)}
                className="border border-theme-subtle px-3 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.16em] text-theme-muted transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35]"
              >
                {showEstimates ? 'Hide AI Estimates' : 'Show Approximate Familiarity'}
              </button>
            </div>

            {showEstimates && (
              <p className="mb-4 border-l-2 border-[#FF6B35] pl-3 font-mono-code text-[11px] text-theme-muted">
                Note: Familiarity percentages below are approximate AI-assisted estimates for
                quick reference only, not verified benchmarks.
              </p>
            )}

            <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="border border-theme-subtle bg-theme-secondary p-5 transition-colors hover:border-[#FF6B35]/40"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-theme-subtle pb-2.5">
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-theme-primary">
                      {category.label}
                    </h3>
                    <span className="font-mono-code text-[10px] text-[#FF6B35]">
                      {String(category.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => {
                      const isActive = selectedSkill?.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelectedSkill(skill)}
                          className={`border px-2.5 py-1.5 font-mono-code text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                            isActive
                              ? 'border-[#FF6B35] bg-[#FF6B35]/15 text-[#FF6B35]'
                              : 'border-theme-subtle bg-theme-primary text-theme-primary/90 hover:border-[#FF6B35]/60'
                          }`}
                        >
                          <span>{skill.name}</span>
                          {showEstimates && (
                            <span className="ml-1.5 text-[10px] text-theme-muted">
                              ~{skill.approxEstimate}%
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Interactive Technology Sphere */}
          <div className="lg:col-span-5">
            <TechSphere selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />
          </div>
        </div>
      </div>
    </section>
  );
}
