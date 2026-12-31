/**
 * Smoothly scrolls to an element matching the given hash or selector.
 * Falls back gracefully when reduced motion is preferred or target is absent.
 */
export function scrollToSection(href: string, reducedMotion = false): void {
  if (typeof document === 'undefined') return;

  const targetId = href.startsWith('#') ? href.slice(1) : href;
  const targetElement = document.getElementById(targetId);

  if (!targetElement) {
    // Update URL hash cleanly even if future-phase section isn't mounted yet
    if (href.startsWith('#') && window.location.hash !== href) {
      window.history.replaceState(null, '', href);
    }
    return;
  }

  targetElement.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  if (href.startsWith('#') && window.location.hash !== href) {
    window.history.replaceState(null, '', href);
  }
}
