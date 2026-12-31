import gsap from 'gsap';

export interface HeroAnimationRefs {
  section: HTMLElement;
  lightDot: HTMLDivElement;
  lightLine: HTMLDivElement;
  lightAura: HTMLDivElement;
  nameChars: HTMLElement[];
  portfolioWord: HTMLElement;
  portraitWrap: HTMLDivElement;
  tagline: HTMLElement;
  roles: HTMLElement;
  metaRow: HTMLElement;
  ctaGroup: HTMLDivElement;
  scrollCue: HTMLDivElement;
}

export function runHeroTimeline(
  refs: HeroAnimationRefs,
  onNavbarReveal: () => void,
  reducedMotion: boolean
): gsap.Context {
  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set(
        [
          refs.lightDot,
          refs.lightLine,
          refs.lightAura,
          refs.portfolioWord,
          refs.portraitWrap,
          refs.tagline,
          refs.roles,
          refs.metaRow,
          refs.ctaGroup,
          refs.scrollCue,
        ],
        { autoAlpha: 1, clearProps: 'transform' }
      );
      gsap.set(refs.nameChars, { autoAlpha: 1, y: 0 });
      onNavbarReveal();
      return;
    }

    gsap.set(refs.lightDot, { scale: 0, autoAlpha: 0 });
    gsap.set(refs.lightLine, { scaleX: 0, autoAlpha: 0, transformOrigin: 'left center' });
    gsap.set(refs.lightAura, { scale: 0.4, autoAlpha: 0 });
    gsap.set(refs.nameChars, { y: 18, autoAlpha: 0 });
    gsap.set(refs.portfolioWord, { y: 56, autoAlpha: 0, letterSpacing: '0.08em' });
    gsap.set(refs.portraitWrap, { y: 0, autoAlpha: 1 });
    gsap.set([refs.tagline, refs.roles, refs.metaRow, refs.ctaGroup], {
      y: 18,
      autoAlpha: 0,
    });
    gsap.set(refs.scrollCue, { autoAlpha: 0 });

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    // 1–2. Small luminous point on matte-black canvas
    tl.to(refs.lightDot, {
      scale: 1,
      autoAlpha: 1,
      duration: 0.35,
      ease: 'power2.out',
    })
      // 3. Subtle light movement
      .to(
        refs.lightLine,
        {
          scaleX: 1,
          autoAlpha: 0.8,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        '-=0.1'
      )
      .to(
        refs.lightAura,
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
        '<'
      )
      // 4. Reveal name through animated letter transformations
      .to(
        refs.nameChars,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.024,
        },
        '-=0.45'
      )
      // 5. Transition into massive PORTFOLIO title
      .to(
        refs.portfolioWord,
        {
          y: 0,
          autoAlpha: 1,
          letterSpacing: '-0.02em',
          duration: 0.9,
          ease: 'power4.out',
        },
        '-=0.2'
      )
      // 6. Portrait wrapper stays mounted & stable while particle assembly runs
      // 7. Reveal supporting tagline, designation, metadata & CTAs
      .to(
        refs.tagline,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.55,
        },
        '-=0.35'
      )
      .to(
        refs.roles,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
        },
        '-=0.38'
      )
      .to(
        refs.metaRow,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
        },
        '-=0.34'
      )
      .to(
        refs.ctaGroup,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
        },
        '-=0.32'
      )
      // 8. Bring in minimal navbar with subtle transition
      .call(onNavbarReveal, undefined, '-=0.25')
      .to(
        refs.scrollCue,
        {
          autoAlpha: 1,
          duration: 0.5,
        },
        '-=0.15'
      );
  }, refs.section);

  return ctx;
}
