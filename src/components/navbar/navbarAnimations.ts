import gsap from 'gsap';

export function animateNavbarEntrance(
  navEl: HTMLElement,
  reducedMotion: boolean,
  delay = 0
): gsap.Context {
  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set(navEl, { autoAlpha: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      navEl,
      { y: -28, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        delay,
        ease: 'power3.out',
      }
    );
  }, navEl);

  return ctx;
}
