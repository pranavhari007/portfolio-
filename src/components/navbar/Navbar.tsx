import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { NAV_ITEMS } from '@/constants/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ThemeMode } from '@/hooks/useTheme';
import type { NavItem } from '@/types/portfolio';
import { scrollToSection } from '@/utils/scroll';
import { MobileMenu } from './MobileMenu';
import { animateNavbarEntrance } from './navbarAnimations';

interface NavbarProps {
  ready: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ ready, theme, onToggleTheme }: NavbarProps) {
  const reducedMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const observedActiveId = useActiveSection(sectionIds);
  const [manualActiveId, setManualActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const activeId = manualActiveId ?? observedActiveId;

  useEffect(() => {
    setManualActiveId(null);
  }, [observedActiveId]);

  useEffect(() => {
    if (!ready || !navRef.current) return;

    const ctx = animateNavbarEntrance(navRef.current, reducedMotion, 0.05);
    return () => ctx.revert();
  }, [ready, reducedMotion]);

  const handleNavClick = (item: NavItem) => {
    setManualActiveId(item.id);
    setMobileOpen(false);
    scrollToSection(item.href, reducedMotion);
  };

  return (
    <>
      <header className="fixed top-4 sm:top-5 inset-x-0 z-40 flex justify-center px-4 sm:px-8 lg:px-14 pointer-events-none">
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          style={{ opacity: 0 }}
          className="pointer-events-auto glass-pill flex w-full max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3"
        >
          {/* Brand mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(NAV_ITEMS[0]);
            }}
            className="group flex items-center gap-2.5 py-0.5 text-theme-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
          >
            <BrandLogo className="h-5 w-5 text-theme-primary transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-xs font-bold tracking-[0.22em] text-theme-primary group-hover:text-[#FF6B35] transition-colors">
              PRANAV
            </span>
          </a>

          {/* Minimal horizontal links */}
          <ul className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className={`relative py-1 font-mono-code text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                      isActive
                        ? 'text-theme-primary'
                        : 'text-theme-muted hover:text-[#FF6B35]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#FF6B35]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right controls: Theme Toggle + Status + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-8 w-8 items-center justify-center border border-theme-subtle text-theme-muted transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(NAV_ITEMS[NAV_ITEMS.length - 1]);
              }}
              className="hidden sm:inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.18em] text-theme-muted hover:text-[#FF6B35] transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3030]" />
              2027
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-slide-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-8 w-8 items-center justify-center border border-theme-subtle text-theme-primary transition-colors hover:border-[#FF6B35]/60 hover:text-[#FF6B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        items={NAV_ITEMS}
        activeId={activeId}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onSelect={handleNavClick}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
