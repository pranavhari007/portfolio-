import { useEffect, useRef } from 'react';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { runPreloaderTimeline } from './preloaderAnimations';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const lightBeamRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressValueRef = useRef<HTMLSpanElement>(null);
  const statusTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const dot = dotRef.current;
    const lightBeam = lightBeamRef.current;
    const glow = glowRef.current;
    const titleWrap = titleWrapRef.current;
    const progressBar = progressBarRef.current;
    const progressValue = progressValueRef.current;
    const statusText = statusTextRef.current;

    if (
      !container ||
      !dot ||
      !lightBeam ||
      !glow ||
      !titleWrap ||
      !progressBar ||
      !progressValue ||
      !statusText
    ) {
      onComplete();
      return;
    }

    const ctx = runPreloaderTimeline(
      {
        container,
        dot,
        lightBeam,
        glow,
        titleWrap,
        letters: lettersRef.current.filter(Boolean),
        progressBar,
        progressValue,
        statusText,
      },
      onComplete,
      reducedMotion
    );

    return () => {
      ctx.revert();
    };
  }, [onComplete, reducedMotion]);

  const titleChars = PORTFOLIO_PROFILE.shortName.split('');

  return (
    <div
      ref={containerRef}
      aria-label="Loading portfolio"
      role="status"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] px-6 select-none overflow-hidden"
    >
      {/* Luminous point & horizontal light sweep */}
      <div className="relative flex items-center justify-center mb-10 w-64 sm:w-80">
        <div
          ref={glowRef}
          className="absolute h-40 w-40 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,107,53,0.28) 0%, rgba(255,48,48,0.1) 45%, rgba(8,8,8,0) 75%)',
          }}
        />
        <div
          ref={lightBeamRef}
          className="absolute h-[1px] w-full pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,8,8,0) 0%, rgba(255,107,53,0.75) 50%, rgba(8,8,8,0) 100%)',
          }}
        />
        <div
          ref={dotRef}
          className="relative h-2 w-2 rounded-full bg-[#FF6B35]"
          style={{
            boxShadow: '0 0 18px 4px rgba(255, 107, 53, 0.6)',
          }}
        />
      </div>

      {/* Brand name reveal */}
      <div ref={titleWrapRef} className="flex flex-col items-center w-full max-w-xs sm:max-w-sm">
        <div className="overflow-hidden mb-5">
          <h1 className="font-display text-lg sm:text-xl font-bold tracking-[0.28em] text-[#F5F5F5] text-center">
            {titleChars.map((char, index) => (
              <span
                key={`${char}-${index}`}
                ref={(el) => {
                  if (el) lettersRef.current[index] = el;
                }}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
        </div>

        {/* Hairline progress bar */}
        <div className="w-full h-[1px] bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full"
            style={{
              background: 'linear-gradient(90deg, #FF6B35 0%, #FF3030 100%)',
            }}
          />
        </div>

        {/* Minimal readout */}
        <div className="mt-3 flex w-full items-center justify-between text-[10px] font-mono-code tracking-[0.22em] uppercase text-[#999999]">
          <span ref={statusTextRef}>Loading</span>
          <span ref={progressValueRef} className="text-[#F5F5F5] tabular-nums">
            00%
          </span>
        </div>
      </div>
    </div>
  );
}
