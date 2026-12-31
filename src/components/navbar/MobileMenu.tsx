import { useEffect, useRef } from 'react';
import { ArrowUpRight, Moon, Sun, X } from 'lucide-react';
import gsap from 'gsap';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ThemeMode } from '@/hooks/useTheme';
import type { NavItem } from '@/types/portfolio';

interface MobileMenuProps {
  isOpen: boolean;
  items: readonly NavItem[];
  activeId: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelect: (item: NavItem) => void;
  onClose: () => void;
}

export function MobileMenu({
  isOpen,
  items,
  activeId,
  theme,
  onToggleTheme,
  onSelect,
  onClose,
}: MobileMenuProps) {
  const reducedMotion = useReducedMotion();
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLButtonElement[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Scroll lock & Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Slide-in side drawer animation
  useEffect(() => {
    if (!isOpen || !drawerRef.current || !backdropRef.current) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(backdropRef.current, { autoAlpha: 1 });
        gsap.set(drawerRef.current, { xPercent: 0 });
        gsap.set(linksRef.current, { autoAlpha: 1, x: 0 });
        return;
      }

      gsap.fromTo(
        backdropRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.25, ease: 'power2.out' }
      );

      gsap.fromTo(
        drawerRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.36, ease: 'power3.out' }
      );

      gsap.fromTo(
        linksRef.current.filter(Boolean),
        { autoAlpha: 0, x: 20 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.035,
          delay: 0.08,
          ease: 'power2.out',
        }
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-slide-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop overlay */}
      <div
        ref={backdropRef}
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Slide-in side panel */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-theme-primary border-l border-theme-subtle p-6 shadow-2xl overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-theme-subtle">
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-theme-muted">
              Navigation
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="inline-flex h-8 w-8 items-center justify-center border border-theme-subtle text-theme-muted transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35]"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center border border-theme-subtle text-theme-primary transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <nav className="flex flex-col divide-y divide-white/[0.06]">
            {items.map((item, idx) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    if (el) linksRef.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelect(item)}
                  className={`group flex w-full items-center justify-between py-3.5 text-left text-sm font-medium tracking-wider uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                    isActive
                      ? 'text-[#FF6B35]'
                      : 'text-theme-primary/85 hover:text-[#FF6B35]'
                  }`}
                >
                  <span className="flex items-center gap-3 font-heading">
                    <span className="font-mono-code text-[10px] text-theme-muted">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 pt-4 border-t border-theme-subtle flex flex-col gap-2 text-[11px] font-mono-code text-theme-muted">
          <div className="flex items-center justify-between">
            <span>{PORTFOLIO_PROFILE.location}</span>
            <span className="text-[#FF6B35]">{PORTFOLIO_PROFILE.expectedGraduation}</span>
          </div>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
            className="text-theme-primary/80 hover:text-[#FF6B35] transition-colors truncate"
          >
            {PORTFOLIO_PROFILE.contact.email}
          </a>
        </div>
      </div>
    </div>
  );
}
