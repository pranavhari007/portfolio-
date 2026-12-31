import gsap from 'gsap';

export interface PreloaderAnimationRefs {
  container: HTMLDivElement;
  dot: HTMLDivElement;
  lightBeam: HTMLDivElement;
  glow: HTMLDivElement;
  titleWrap: HTMLDivElement;
  letters: HTMLElement[];
  progressBar: HTMLDivElement;
  progressValue: HTMLSpanElement;
  statusText: HTMLSpanElement;
}

export function runPreloaderTimeline(
  refs: PreloaderAnimationRefs,
  onComplete: () => void,
  reducedMotion: boolean
): gsap.Context {
  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set(refs.container, { autoAlpha: 0, display: 'none' });
      onComplete();
      return;
    }

    const counter = { value: 0 };

    gsap.set(refs.dot, { scale: 0, autoAlpha: 0 });
    gsap.set(refs.glow, { scale: 0.25, autoAlpha: 0 });
    gsap.set(refs.lightBeam, { scaleX: 0, autoAlpha: 0, transformOrigin: 'center center' });
    gsap.set(refs.letters, { y: 28, autoAlpha: 0, letterSpacing: '0.45em' });
    gsap.set(refs.progressBar, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(refs.statusText, { autoAlpha: 0, y: 6 });

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        onComplete();
      },
    });

    // 1. Pure black screen -> small luminous point appears
    tl.to(refs.dot, {
      scale: 1,
      autoAlpha: 1,
      duration: 0.4,
      ease: 'power2.out',
    })
      // 2. Subtle light movement & radial aura
      .to(
        refs.glow,
        {
          scale: 1,
          autoAlpha: 0.75,
          duration: 0.7,
        },
        '-=0.15'
      )
      .to(
        refs.lightBeam,
        {
          scaleX: 1,
          autoAlpha: 0.7,
          duration: 0.65,
          ease: 'power2.inOut',
        },
        '-=0.5'
      )
      // 3. Name revealed through animated letter transformations
      .to(
        refs.letters,
        {
          y: 0,
          autoAlpha: 1,
          letterSpacing: '0.28em',
          duration: 0.55,
          stagger: 0.03,
        },
        '-=0.35'
      )
      .to(
        refs.statusText,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
        },
        '-=0.35'
      )
      // 4. Elegant loading progress
      .to(
        refs.progressBar,
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        '-=0.25'
      )
      .to(
        counter,
        {
          value: 100,
          duration: 0.85,
          ease: 'power2.inOut',
          onUpdate: () => {
            refs.progressValue.textContent = `${Math.round(counter.value)
              .toString()
              .padStart(2, '0')}%`;
          },
        },
        '<'
      )
      // 5. Smooth transition out into hero
      .to([refs.titleWrap, refs.dot, refs.glow, refs.lightBeam, refs.statusText], {
        y: -12,
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.in',
      })
      .to(
        refs.container,
        {
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        '-=0.1'
      )
      .set(refs.container, { display: 'none' });
  }, refs.container);

  return ctx;
}
