import { ArrowUp } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { scrollToSection } from '@/utils/scroll';

export function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer className="w-full border-t border-theme-subtle bg-theme-primary px-5 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <BrandLogo className="h-5 w-5 text-theme-primary" />
          <span className="font-mono-code text-xs uppercase tracking-[0.18em] text-theme-muted">
            &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono-code text-[11px] uppercase tracking-[0.16em] text-theme-muted">
          <a
            href={PORTFOLIO_PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF6B35] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO_PROFILE.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF6B35] transition-colors"
          >
            Instagram
          </a>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
            className="hover:text-[#FF6B35] transition-colors"
          >
            Email
          </a>
          <a
            href={PORTFOLIO_PROFILE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF6B35] transition-colors"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('#home', reducedMotion)}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 border border-theme-subtle px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.18em] text-theme-muted transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35]"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
