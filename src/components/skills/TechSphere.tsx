import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_SKILLS } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { SkillItem } from '@/types/portfolio';

interface TechSphereProps {
  selectedSkill: SkillItem | null;
  onSelectSkill: (skill: SkillItem) => void;
}

interface SpherePoint {
  skill: SkillItem;
  x: number;
  y: number;
  z: number;
}

/**
 * Generates evenly distributed points on a unit sphere using the Fibonacci lattice.
 */
function createFibonacciPoints(skills: readonly SkillItem[]): SpherePoint[] {
  const count = skills.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return skills.map((skill, idx) => {
    const y = 1 - (idx / Math.max(count - 1, 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * idx;

    return {
      skill,
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    };
  });
}

export function TechSphere({ selectedSkill, onSelectSkill }: TechSphereProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const basePoints = useMemo(() => createFibonacciPoints(ALL_SKILLS), []);

  const rotationRef = useRef({ x: 0.25, y: 0.4 });
  const velocityRef = useRef({ x: 0.0022, y: 0.0042 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const [radius, setRadius] = useState(145);

  const [projected, setProjected] = useState<
    Array<{
      skill: SkillItem;
      px: number;
      py: number;
      scale: number;
      alpha: number;
      zIndex: number;
    }>
  >([]);

  // Responsive radius based on container width
  useEffect(() => {
    const updateRadius = () => {
      const width = containerRef.current?.clientWidth ?? 340;
      setRadius(Math.min(Math.max(width * 0.34, 105), 165));
    };

    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // Animation loop
  useEffect(() => {
    let rafId = 0;

    const projectPoints = () => {
      const rx = rotationRef.current.x;
      const ry = rotationRef.current.y;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const fov = 360;

      const next = basePoints.map((pt) => {
        // Rotate around Y
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.z * cosY + pt.x * sinY;
        // Rotate around X
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX;

        const worldZ = z2 * radius;
        const perspective = fov / (fov + worldZ + radius * 0.35);
        const px = x1 * radius * perspective;
        const py = y2 * radius * perspective;

        const normalizedDepth = (z2 + 1) / 2; // 0 (front) .. 1 (back)
        const alpha = Math.max(0.28, Math.min(1, 1 - normalizedDepth * 0.68));
        const scale = Math.max(0.72, Math.min(1.18, perspective));
        const zIndex = Math.round((1 - z2) * 100);

        return {
          skill: pt.skill,
          px,
          py,
          scale,
          alpha,
          zIndex,
        };
      });

      setProjected(next);
    };

    const tick = () => {
      if (!draggingRef.current && !reducedMotion) {
        rotationRef.current.x += velocityRef.current.x;
        rotationRef.current.y += velocityRef.current.y;

        // Gentle damping back toward idle auto-rotation
        velocityRef.current.x += (0.0014 - velocityRef.current.x) * 0.02;
        velocityRef.current.y += (0.0038 - velocityRef.current.y) * 0.02;
      }

      projectPoints();
      rafId = window.requestAnimationFrame(tick);
    };

    projectPoints();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [basePoints, radius, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button')) {
      return;
    }
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    const rotY = dx * 0.0065;
    const rotX = -dy * 0.0065;

    rotationRef.current.y += rotY;
    rotationRef.current.x += rotX;
    velocityRef.current = { x: rotX * 0.55, y: rotY * 0.55 };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture was already released
    }
  };

  return (
    <div className="flex flex-col border border-theme-subtle bg-theme-secondary">
      <div className="flex items-center justify-between border-b border-theme-subtle px-4 py-3">
        <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-theme-muted">
          Interactive 3D Sphere
        </span>
        <span className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#FF6B35]">
          Drag &bull; Click
        </span>
      </div>

      {/* Sphere Viewport */}
      <div
        ref={containerRef}
        role="region"
        aria-label="Interactive 3D technology sphere. Drag to rotate and click a technology name to inspect."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative flex h-[320px] sm:h-[380px] w-full cursor-grab active:cursor-grabbing items-center justify-center overflow-hidden select-none touch-none"
      >
        {/* Subtle orbital ring */}
        <div
          aria-hidden="true"
          style={{ width: radius * 2.1, height: radius * 2.1 }}
          className="pointer-events-none absolute rounded-full border border-theme-subtle opacity-60"
        />
        <div
          aria-hidden="true"
          style={{ width: radius * 1.4, height: radius * 1.4 }}
          className="pointer-events-none absolute rounded-full border border-[#FF6B35]/15"
        />

        {/* Projected 3D Tech Labels */}
        <div className="relative h-0 w-0">
          {projected.map(({ skill, px, py, scale, alpha, zIndex }) => {
            const isSelected = selectedSkill?.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSkill(skill);
                }}
                style={{
                  transform: `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${scale})`,
                  opacity: isSelected ? 1 : alpha,
                  zIndex: isSelected ? 220 : zIndex,
                }}
                className={`absolute left-0 top-0 whitespace-nowrap px-2.5 py-1 font-mono-code text-[11px] sm:text-xs tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                  isSelected
                    ? 'bg-[#FF6B35] text-[#080808] font-semibold'
                    : 'text-theme-primary hover:text-[#FF6B35]'
                }`}
              >
                {skill.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Tech Readout */}
      <div className="flex items-center justify-between border-t border-theme-subtle px-4 py-3 text-xs font-mono-code">
        {selectedSkill ? (
          <>
            <span className="text-theme-primary font-medium">
              {selectedSkill.name}{' '}
              <span className="text-theme-muted uppercase">
                / {selectedSkill.category}
              </span>
            </span>
            <span className="text-[#FF6B35]">
              ~{selectedSkill.approxEstimate}% (Est.)
            </span>
          </>
        ) : (
          <span className="text-theme-muted">
            Click any technology node to inspect details
          </span>
        )}
      </div>
    </div>
  );
}
