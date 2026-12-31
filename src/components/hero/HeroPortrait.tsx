import { forwardRef, useEffect, useRef, useState } from 'react';
import pranavCutout from '@/assets/pranav-cutout.png';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { startPortraitAssembly } from './portraitParticles';

interface HeroPortraitProps {
  shouldAssemble?: boolean;
}

export const HeroPortrait = forwardRef<HTMLDivElement, HeroPortraitProps>(
  ({ shouldAssemble = false }, ref) => {
    const reducedMotion = useReducedMotion();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const hasCompletedRef = useRef(false);
    const [isAssembled, setIsAssembled] = useState<boolean>(reducedMotion);

    useEffect(() => {
      if (reducedMotion) {
        hasCompletedRef.current = true;
        setIsAssembled(true);
        return;
      }

      if (!shouldAssemble || hasCompletedRef.current || !canvasRef.current) {
        return;
      }

      const cleanup = startPortraitAssembly({
        canvas: canvasRef.current,
        imageSrc: pranavCutout,
        onAssembled: () => {
          hasCompletedRef.current = true;
          setIsAssembled(true);
        },
      });

      return cleanup;
    }, [shouldAssemble, reducedMotion]);

    return (
      <div
        ref={ref}
        className="relative flex w-full max-w-[230px] sm:max-w-[280px] lg:max-w-[340px] aspect-[675/1040] items-end justify-center select-none pointer-events-none"
      >
        {/* Subtle orange/red edge rim lighting behind the silhouette, revealed on assembly */}
        <div
          aria-hidden="true"
          className={`absolute -inset-x-6 top-8 bottom-12 rounded-full blur-3xl transition-opacity duration-700 ease-out ${
            isAssembled ? 'opacity-55' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 60% 38%, rgba(255, 107, 53, 0.28) 0%, rgba(255, 48, 48, 0.16) 45%, rgba(8, 8, 8, 0) 75%)',
          }}
        />

        {/* Particle Canvas + Seamless B&W Cutout Portrait */}
        <div className="relative h-full w-full">
          {!reducedMotion && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`absolute inset-0 z-20 h-full w-full transition-opacity duration-500 ease-out ${
                isAssembled ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}

          <img
            src={pranavCutout}
            alt="Pranav Hari SRM — Black and white cutout portrait"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, black 68%, transparent 96%)',
              maskImage: 'linear-gradient(to bottom, black 68%, transparent 96%)',
            }}
            className={`relative z-10 mx-auto block h-full w-full object-contain grayscale contrast-125 transition-opacity duration-500 ease-out ${
              isAssembled ? 'opacity-100' : 'opacity-0'
            }`}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    );
  }
);

HeroPortrait.displayName = 'HeroPortrait';
