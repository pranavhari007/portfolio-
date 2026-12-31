import { useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
}

/**
 * Visually dominant editorial UI preview frame with subtle 3D tilt on desktop hover.
 */
export function ProjectVisual({ project }: ProjectVisualProps) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 7,
      ry: x * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1100px',
      }}
      className="group relative w-full"
    >
      <div
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.25s ease-out',
        }}
        className="relative overflow-hidden border border-theme-subtle bg-theme-secondary aspect-[16/10] flex flex-col justify-between p-5 sm:p-8"
      >
        {/* Subtle directional accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full blur-3xl opacity-25 transition-opacity duration-500 group-hover:opacity-45"
          style={{
            background: `radial-gradient(circle, ${project.accent} 0%, transparent 70%)`,
          }}
        />

        {/* Top Window Chrome */}
        <div className="relative z-10 flex items-center justify-between border-b border-theme-subtle pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF3030]" />
            <span className="h-2 w-2 rounded-full bg-[#FF6B35]" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-theme-muted">
            Project {project.number}
          </span>
        </div>

        {/* Center Bespoke Editorial Composition */}
        <div className="relative z-10 my-auto py-4">
          <p className="font-mono-code text-[10px] uppercase tracking-[0.24em] text-[#FF6B35] mb-2">
            {project.technologies.slice(0, 3).join(' • ')}
          </p>
          <h4 className="font-display text-[clamp(1.75rem,3.6vw,3.1rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-theme-primary">
            {project.title}
          </h4>

          {/* Feature Matrix */}
          <div className="mt-5 grid grid-cols-2 gap-2 max-w-md">
            {project.features.slice(0, 4).map((feature) => (
              <div
                key={feature}
                className="border border-theme-subtle bg-theme-primary/70 px-3 py-2 font-mono-code text-[10px] sm:text-[11px] text-theme-primary/85 truncate"
              >
                <span className="text-[#FF6B35] mr-1.5">/</span>
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Status Strip */}
        <div className="relative z-10 flex items-center justify-between border-t border-theme-subtle pt-3 font-mono-code text-[10px] uppercase tracking-[0.18em] text-theme-muted">
          <span>{project.status ?? 'Project'}</span>
          <span className="text-[#FF6B35]">
            {project.liveUrl ? 'Live' : project.githubUrl ? 'Source' : 'Local'}
          </span>
        </div>
      </div>
    </div>
  );
}
