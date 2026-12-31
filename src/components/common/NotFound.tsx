import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center bg-theme-primary px-6 text-center">
      <div className="mb-8 flex items-center gap-3">
        <BrandLogo className="h-6 w-6 text-theme-primary" />
        <span className="font-mono-code text-xs uppercase tracking-[0.24em] text-theme-muted">
          Pranav Hari SRM
        </span>
      </div>

      <h1 className="font-display text-[clamp(5rem,20vw,12rem)] font-extrabold leading-none tracking-tighter text-theme-primary">
        4<span className="text-[#FF6B35]">0</span>4
      </h1>

      <p className="mt-4 max-w-md font-heading text-lg text-theme-muted">
        The requested route does not exist on this portfolio.
      </p>

      <button
        type="button"
        onClick={onGoHome}
        className="mt-8 inline-flex items-center gap-3 bg-[#F5F5F5] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#FF6B35]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </button>
    </section>
  );
}
