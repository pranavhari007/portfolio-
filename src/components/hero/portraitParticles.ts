export interface PortraitParticle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  delay: number;
  color: string;
}

export interface ParticleAssemblyOptions {
  canvas: HTMLCanvasElement;
  imageSrc: string;
  onAssembled: () => void;
}

/**
 * Extracts target particle coordinates from the actual alpha channel of the cutout portrait.
 * Adapts sampling density to device width and hardware concurrency for smooth 60fps rendering.
 */
export function extractPortraitParticles(
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
): PortraitParticle[] {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const isTablet =
    typeof window !== 'undefined' &&
    window.innerWidth >= 640 &&
    window.innerWidth < 1024;

  // Offscreen sampling grid scaled for balanced particle count
  const sampleWidth = isMobile ? 110 : isTablet ? 145 : 185;
  const aspect = img.naturalHeight > 0 && img.naturalWidth > 0
    ? img.naturalHeight / img.naturalWidth
    : 520 / 420;
  const sampleHeight = Math.round(sampleWidth * aspect);

  const offscreen = document.createElement('canvas');
  offscreen.width = sampleWidth;
  offscreen.height = sampleHeight;
  const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!offCtx) return [];

  offCtx.clearRect(0, 0, sampleWidth, sampleHeight);
  offCtx.drawImage(img, 0, 0, sampleWidth, sampleHeight);

  const { data } = offCtx.getImageData(0, 0, sampleWidth, sampleHeight);

  const scaleX = canvasWidth / sampleWidth;
  const scaleY = canvasHeight / sampleHeight;
  const step = isMobile ? 2 : 1;
  const particles: PortraitParticle[] = [];

  for (let y = 0; y < sampleHeight; y += step) {
    for (let x = 0; x < sampleWidth; x += step) {
      const idx = (y * sampleWidth + x) * 4;
      const a = data[idx + 3];
      if (a < 28) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      // Monochrome luminance matching grayscale contrast-125 portrait treatment
      const lum = Math.min(255, Math.round((0.299 * r + 0.587 * g + 0.114 * b) * 1.08));

      const tx = x * scaleX;
      const ty = y * scaleY;

      // Scatter particles across and slightly beyond the portrait stage
      const angle = Math.random() * Math.PI * 2;
      const spread = (0.35 + Math.random() * 0.95) * Math.max(canvasWidth, canvasHeight);
      const sx = canvasWidth * 0.5 + Math.cos(angle) * spread * 0.72;
      const sy = canvasHeight * 0.48 + Math.sin(angle) * spread * 0.68;

      // Subtle orange/red rim accent on a small fraction of bright edge pixels
      const isEmberSpark = lum > 175 && Math.random() < 0.08;
      const color = isEmberSpark
        ? Math.random() < 0.7
          ? '255, 107, 53'
          : '255, 48, 48'
        : `${lum}, ${lum}, ${lum}`;

      particles.push({
        sx,
        sy,
        tx,
        ty,
        size: isMobile ? 1.4 + Math.random() * 1.3 : 1.1 + Math.random() * 1.4,
        alpha: Math.min(0.95, (a / 255) * (0.55 + Math.random() * 0.45)),
        delay: Math.random() * 0.22,
        color,
      });
    }
  }

  return particles;
}

/**
 * Runs a single-pass requestAnimationFrame particle assembly into the portrait silhouette.
 * Returns a cleanup function that cancels any pending frame or image load.
 */
export function startPortraitAssembly({
  canvas,
  imageSrc,
  onAssembled,
}: ParticleAssemblyOptions): () => void {
  let cancelled = false;
  let rafId = 0;

  const img = new Image();
  img.crossOrigin = 'anonymous';

  img.onload = () => {
    if (cancelled) return;

    const rect = canvas.getBoundingClientRect();
    const cssWidth = Math.max(rect.width || 320, 220);
    const cssHeight = Math.max(rect.height || 400, 260);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onAssembled();
      return;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let particles = extractPortraitParticles(img, cssWidth, cssHeight);
    if (particles.length === 0) {
      onAssembled();
      return;
    }

    const isMobile = window.innerWidth < 640;
    const durationMs = isMobile ? 1400 : 1850;
    let startTime = 0;

    const renderFrame = (now: number) => {
      if (cancelled) return;
      if (startTime === 0) startTime = now;

      const elapsed = now - startTime;
      const globalT = Math.min(1, elapsed / durationMs);

      ctx.clearRect(0, 0, cssWidth, cssHeight);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const localT = Math.max(
          0,
          Math.min(1, (globalT - p.delay) / (1 - p.delay))
        );
        // Quartic ease-out for crisp deceleration into exact pixel targets
        const eased = 1 - Math.pow(1 - localT, 3.6);

        const x = p.sx + (p.tx - p.sx) * eased;
        const y = p.sy + (p.ty - p.sy) * eased;
        const fade = Math.min(1, 0.25 + eased * 0.75) * p.alpha;

        ctx.fillStyle = `rgba(${p.color}, ${fade})`;
        ctx.fillRect(x, y, p.size, p.size);
      }

      if (globalT < 1) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        // Release particle array once assembled
        particles = [];
        onAssembled();
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
  };

  img.onerror = () => {
    if (!cancelled) onAssembled();
  };

  img.src = imageSrc;

  return () => {
    cancelled = true;
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
