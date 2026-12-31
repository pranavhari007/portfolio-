import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/common/SectionHeader';
import { PROJECTS } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ProjectVisual } from './ProjectVisual';

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      itemsRef.current.filter(Boolean).forEach((el) => {
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="05"
          eyebrow="Selected Works"
          title="FEATURED"
          highlight="PROJECTS"
          subtitle="Full-stack web platforms, interactive real-time experiences, and role-based systems."
        />

        <div className="space-y-24 lg:space-y-32">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                ref={(el) => {
                  if (el) itemsRef.current[index] = el;
                }}
                className="min-h-[75vh] lg:min-h-0 flex flex-col justify-center grid-cols-1 gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {/* Visually dominant presentation */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectVisual project={project} />
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#FF6B35]">
                      Project {project.number}
                    </span>
                    {project.role && (
                      <>
                        <span className="text-theme-muted">/</span>
                        <span className="font-mono-code text-[11px] uppercase tracking-wider text-theme-muted">
                          {project.role}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-theme-primary">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-theme-muted">
                    {project.description}
                  </p>

                  {/* Confirmed Features */}
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-theme-subtle pt-5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs sm:text-sm text-theme-primary/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-theme-subtle bg-theme-secondary px-2.5 py-1 font-mono-code text-[11px] text-theme-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Status + External Links */}
                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-theme-subtle pt-5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 bg-[#F5F5F5] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-colors hover:bg-[#FF6B35]"
                      >
                        <span>Live Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 border border-theme-subtle px-5 py-2.5 font-mono-code text-xs uppercase tracking-[0.14em] text-theme-primary transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub Repo</span>
                      </a>
                    )}

                    {project.status && (
                      <span className="font-mono-code text-[11px] text-theme-muted">
                        {project.status}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
