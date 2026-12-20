import { EXPLODED_LABELS, LINEUP_TAGS, MEDIA } from './menuData';

const BG = '#110E09';

interface LenisInstance {
  raf: (time: number) => void;
  scrollTo: (target: number | string | HTMLElement, options?: { duration?: number; offset?: number }) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    Lenis?: new (options: {
      duration?: number;
      easing?: (t: number) => number;
      smoothWheel?: boolean;
    }) => LenisInstance;
  }
}

export interface TacoStoryRefs {
  story: HTMLElement;
  stage: HTMLElement;
  plate: HTMLImageElement;
  canvas: HTMLCanvasElement;
  s1a: HTMLElement;
  s1b: HTMLElement;
  s2t: HTMLElement;
  labels: HTMLElement[];
  labelLines: HTMLElement[];
  prevBtn: HTMLButtonElement;
  nextBtn: HTMLButtonElement;
  dash: HTMLElement;
  dashItems: HTMLElement[];
  s3t: HTMLElement;
  tags: HTMLElement[];
  reveals: HTMLElement[];
}

export interface TacoStoryController {
  scrollToSection: (selector: string) => void;
  destroy: () => void;
}

const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const seg = (v: number, a: number, b: number): number => clamp((v - a) / (b - a), 0, 1);
const smoothstep = (t: number): number => t * t * (3 - 2 * t);
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function setVis(el: HTMLElement, opacity: number): void {
  const o = clamp(opacity, 0, 1);
  el.style.opacity = o < 0.001 ? '0' : o > 0.999 ? '1' : o.toFixed(4);
  el.style.visibility = o < 0.001 ? 'hidden' : 'visible';
}

interface LoadedImg {
  img: HTMLImageElement;
  ready: boolean;
}

function loadImg(src: string): LoadedImg {
  const img = new Image();
  img.decoding = 'async';
  const entry: LoadedImg = { img, ready: false };
  img.onload = () => {
    entry.ready = true;
  };
  img.src = src;
  return entry;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function initTacoStory(refs: TacoStoryRefs): TacoStoryController {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = refs.canvas.getContext('2d', { alpha: true });

  let disposed = false;
  let rafId = 0;

  let W = window.innerWidth;
  let H = refs.stage.clientHeight || window.innerHeight;
  let isMobile = W <= 820;
  let u = isMobile ? 1 : Math.min(W / 1440, H / 810);
  let scrollSpan = (isMobile ? 3.8 : 4.2) * H;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Load 4 cohesive dark-stage taco visuals
  const heroEntry = loadImg(MEDIA.heroTaco);
  const explodedEntry = loadImg(MEDIA.explodedLayers);
  const pourEntry = loadImg(MEDIA.consomePour);
  refs.plate.src = MEDIA.lineupPlate;

  function getSceneRect(scaleMult: number, shiftX = 0, shiftY = 0): Rect {
    if (isMobile) {
      const baseW = W * 1.18 * scaleMult;
      const baseH = (baseW * 9) / 16;
      return {
        x: (W - baseW) / 2 + shiftX,
        y: (H - baseH) / 2 + shiftY,
        w: baseW,
        h: baseH,
      };
    }
    const baseW = 1220 * u * scaleMult;
    const baseH = (baseW * 9) / 16;
    return {
      x: (W - baseW) / 2 + shiftX * u,
      y: (H - baseH) / 2 + shiftY * u,
      w: baseW,
      h: baseH,
    };
  }

  function getPlateRect(): Rect {
    if (isMobile) {
      const pw = Math.min(W * 1.02, 740);
      const ph = (pw * 9) / 16;
      const px = (W - pw) / 2;
      const s3Bottom = refs.s3t.offsetTop + refs.s3t.offsetHeight || 220;
      const availTop = s3Bottom + 24;
      const availBottom = H - 72;
      const py = availTop + Math.max(0, (availBottom - availTop - ph) / 2);
      return { x: px, y: py, w: pw, h: ph };
    }
    const pw = 1400 * u;
    const ph = (pw * 9) / 16;
    return {
      x: (W - pw) / 2,
      y: H / 2 - ph / 2 + 50 * u,
      w: pw,
      h: ph,
    };
  }

  function getExplodedRect(): Rect {
    if (isMobile) {
      const fw = W * 1.32;
      const fh = (fw * 9) / 16;
      return {
        x: 0.36 * W - 0.5 * fw,
        y: 0.55 * H - 0.5 * fh,
        w: fw,
        h: fh,
      };
    }
    const fw = 1220 * u;
    const fh = (fw * 9) / 16;
    return {
      x: W / 2 - 0.5 * fw - 20 * u,
      y: H / 2 - 0.5 * fh + 32 * u,
      w: fw,
      h: fh,
    };
  }

  function updateLayout(): void {
    W = window.innerWidth;
    H = refs.stage.clientHeight || window.innerHeight;
    isMobile = W <= 820;
    u = isMobile ? 1 : Math.min(W / 1440, H / 810);
    scrollSpan = (isMobile ? 3.8 : 4.2) * H;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    document.documentElement.style.setProperty('--u', isMobile ? '1px' : `${u}px`);
    refs.story.style.height = `${H + scrollSpan}px`;

    const cw = Math.max(1, Math.round(W * dpr));
    const ch = Math.max(1, Math.round(H * dpr));
    if (refs.canvas.width !== cw || refs.canvas.height !== ch) {
      refs.canvas.width = cw;
      refs.canvas.height = ch;
    }

    // Plate positioning
    const pr = getPlateRect();
    refs.plate.style.left = `${pr.x}px`;
    refs.plate.style.top = `${pr.y}px`;
    refs.plate.style.width = `${pr.w}px`;
    refs.plate.style.height = `${pr.h}px`;

    // Line-up tags centered above each stone plinth
    for (let i = 0; i < LINEUP_TAGS.length; i++) {
      const t = LINEUP_TAGS[i];
      const el = refs.tags[i];
      if (!el) continue;
      el.style.left = `${pr.x + t.x * pr.w}px`;
      el.style.top = `${pr.y + t.y * pr.h}px`;
    }

    // Exploded taco leader lines
    const ex = getExplodedRect();
    for (let i = 0; i < EXPLODED_LABELS.length; i++) {
      const spec = EXPLODED_LABELS[i];
      const lab = refs.labels[i];
      const line = refs.labelLines[i];
      if (!lab || !line) continue;

      if (isMobile) {
        const startX = ex.x + spec.fx * ex.w;
        const y = ex.y + spec.fy * ex.h;
        const wordEst = spec.text.length * 6.8 + 14;
        const clampedStart = Math.min(startX, Math.max(16, W - wordEst - 26));
        const endX = Math.max(clampedStart + 14, Math.min(spec.mEndX * W, W - wordEst - 12));
        lab.style.left = `${clampedStart}px`;
        lab.style.top = `${y}px`;
        line.style.width = `${Math.max(12, endX - clampedStart)}px`;
      } else {
        const startX = ex.x + spec.fx * ex.w;
        const y = ex.y + spec.fy * ex.h;
        const endX = W / 2 + 235 * u;
        lab.style.left = `${startX}px`;
        lab.style.top = `${y}px`;
        line.style.width = `${Math.max(36 * u, endX - startX)}px`;
      }
    }
  }

  function drawFeatheredImage(
    target: CanvasRenderingContext2D,
    entry: LoadedImg,
    rect: Rect,
    alpha: number,
    softBandRatio = 0.14
  ): void {
    if (!entry.ready || alpha <= 0.001) return;
    target.save();
    target.globalAlpha = alpha;
    target.drawImage(entry.img, rect.x, rect.y, rect.w, rect.h);
    target.restore();

    // Blend edges seamlessly into #110E09 stage
    const fx = Math.max(36, rect.w * softBandRatio);
    const fy = Math.max(30, rect.h * (softBandRatio * 0.85));

    target.save();
    target.globalAlpha = alpha;

    const gL = target.createLinearGradient(rect.x, 0, rect.x + fx, 0);
    gL.addColorStop(0, BG);
    gL.addColorStop(1, 'rgba(17,14,9,0)');
    target.fillStyle = gL;
    target.fillRect(rect.x - 1, rect.y - 1, fx + 1, rect.h + 2);

    const gR = target.createLinearGradient(rect.x + rect.w, 0, rect.x + rect.w - fx, 0);
    gR.addColorStop(0, BG);
    gR.addColorStop(1, 'rgba(17,14,9,0)');
    target.fillStyle = gR;
    target.fillRect(rect.x + rect.w - fx, rect.y - 1, fx + 1, rect.h + 2);

    const gT = target.createLinearGradient(0, rect.y, 0, rect.y + fy);
    gT.addColorStop(0, BG);
    gT.addColorStop(1, 'rgba(17,14,9,0)');
    target.fillStyle = gT;
    target.fillRect(rect.x - 1, rect.y - 1, rect.w + 2, fy + 1);

    const gB = target.createLinearGradient(0, rect.y + rect.h, 0, rect.y + rect.h - fy);
    gB.addColorStop(0, BG);
    gB.addColorStop(1, 'rgba(17,14,9,0)');
    target.fillStyle = gB;
    target.fillRect(rect.x - 1, rect.y + rect.h - fy, rect.w + 2, fy + 1);

    target.restore();
  }

  // Reveal section 1 copy on load
  let failsafeTimer: number | null = null;
  function revealSection1(): void {
    if (reducedMotion) {
      for (const el of refs.reveals) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
      return;
    }

    document.fonts.ready.then(() => {
      if (disposed) return;
      refs.reveals.forEach((el, i) => {
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translateY(16px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 950,
            delay: 120 + 75 * i,
            easing: 'cubic-bezier(.2,.7,.2,1)',
            fill: 'forwards',
          }
        );
        anim.onfinish = () => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        };
      });
    });

    failsafeTimer = window.setTimeout(() => {
      if (disposed) return;
      for (const el of refs.reveals) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    }, 2200);
  }

  // Lenis smooth scrolling
  let lenis: LenisInstance | null = null;
  let lenisPollTimer: number | null = null;

  function initLenis(): void {
    if (disposed || lenis) return;
    if (typeof window.Lenis === 'function') {
      lenis = new window.Lenis({
        duration: 1.25,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
    }
  }

  initLenis();
  if (!lenis) {
    let attempts = 0;
    lenisPollTimer = window.setInterval(() => {
      attempts++;
      initLenis();
      if (lenis || attempts > 30) {
        if (lenisPollTimer !== null) {
          clearInterval(lenisPollTimer);
          lenisPollTimer = null;
        }
      }
    }, 100);
  }

  const scrollToProgress = (targetS: number): void => {
    const targetY = clamp(targetS, 0, 1) * scrollSpan;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.15 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const scrollToSection = (selector: string): void => {
    if (selector === '#story') {
      scrollToProgress(0);
      return;
    }
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.15, offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const onPrevClick = (e: MouseEvent): void => {
    e.preventDefault();
    scrollToProgress(0.0);
  };
  const onNextClick = (e: MouseEvent): void => {
    e.preventDefault();
    const s = scrollSpan > 0 ? clamp(window.scrollY / scrollSpan, 0, 1) : 0;
    scrollToProgress(s < 0.3 ? 0.36 : 0.65);
  };
  refs.prevBtn.addEventListener('click', onPrevClick);
  refs.nextBtn.addEventListener('click', onNextClick);

  updateLayout();
  const onResize = (): void => updateLayout();
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('orientationchange', onResize, { passive: true });

  revealSection1();

  const startMs = performance.now();

  const frame = (now: number): void => {
    if (disposed) return;
    if (lenis) lenis.raf(now);

    const s = scrollSpan > 0 ? clamp(window.scrollY / scrollSpan, 0, 1) : 0;
    const elapsed = (now - startMs) / 1000;

    // Gentle living float only when reduced motion is off
    const idleFloat = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 5;

    // Scene crossfade weights
    // Hero al pastor: 0 -> 0.22
    const heroAlpha = 1 - smoothstep(seg(s, 0.14, 0.26));
    // Exploded layers: 0.14 -> 0.56
    const explodedIn = smoothstep(seg(s, 0.14, 0.26));
    const explodedOut = 1 - smoothstep(seg(s, 0.48, 0.58));
    const explodedAlpha = explodedIn * explodedOut;
    // Consomé pour: 0.48 -> 0.84
    const pourIn = smoothstep(seg(s, 0.48, 0.58));
    const pourOut = 1 - smoothstep(seg(s, 0.74, 0.84));
    const pourAlpha = pourIn * pourOut;
    // 6-item stone plinth line-up plate: 0.74 -> 1
    const plateAlpha = smoothstep(seg(s, 0.74, 0.85));
    setVis(refs.plate, plateAlpha);

    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (plateAlpha <= 0.001) {
        ctx.fillStyle = BG;
        ctx.fillRect(0, 0, W, H);
      } else {
        ctx.clearRect(0, 0, W, H);
      }

      // Draw Stage 1: Hero Al Pastor Taco
      if (heroAlpha > 0.001) {
        const z = lerp(isMobile ? 0.85 : 0.72, isMobile ? 0.94 : 0.84, easeOutCubic(seg(s, 0, 0.26)));
        const hr = getSceneRect(z, 0, isMobile ? idleFloat : 18 + idleFloat - seg(s, 0, 0.26) * 28);
        drawFeatheredImage(ctx, heroEntry, hr, heroAlpha, 0.12);
      }

      // Draw Stage 2: Exploded Taco Layers
      if (explodedAlpha > 0.001) {
        const exBase = getExplodedRect();
        const zoom = lerp(0.95, 1.02, easeOutCubic(seg(s, 0.18, 0.52)));
        const exW = exBase.w * zoom;
        const exH = exBase.h * zoom;
        const exRect: Rect = {
          x: exBase.x + (exBase.w - exW) / 2,
          y: exBase.y + (exBase.h - exH) / 2 + idleFloat * 0.6,
          w: exW,
          h: exH,
        };
        // Feather strongly on sides to dissolve inner vertical edges cleanly into #110E09
        drawFeatheredImage(ctx, explodedEntry, exRect, explodedAlpha, 0.28);
      }

      // Draw Stage 3a: Quesabirria & Consomé Pour
      if (pourAlpha > 0.001) {
        const pz = lerp(isMobile ? 0.92 : 0.88, isMobile ? 1.02 : 0.98, easeInOutCubic(seg(s, 0.48, 0.82)));
        const pr = getSceneRect(pz, 0, lerp(16, -12, seg(s, 0.48, 0.82)));
        drawFeatheredImage(ctx, pourEntry, pr, pourAlpha, 0.18);
      }
    }

    // ---- UI Timing over scroll ----
    // Section 1 copy
    const s1Op = 1 - smoothstep(seg(s, 0.08, 0.19));
    const s1Shift = -seg(s, 0, 0.2) * 56 * u;
    setVis(refs.s1a, s1Op);
    refs.s1a.style.transform = `translate3d(0, ${s1Shift.toFixed(2)}px, 0)`;
    setVis(refs.s1b, s1Op);
    refs.s1b.style.transform = `translate3d(0, ${s1Shift.toFixed(2)}px, 0)`;

    // Section 2 title
    const s2InOp = smoothstep(seg(s, 0.18, 0.26));
    const s2InY = (1 - easeOutCubic(seg(s, 0.18, 0.27))) * 24 * u;
    const s2OutOp = 1 - smoothstep(seg(s, 0.64, 0.74));
    const s2OutY = -easeInOutCubic(seg(s, 0.64, 0.74)) * 0.22 * H;
    setVis(refs.s2t, s2InOp * s2OutOp);
    refs.s2t.style.transform = `translate3d(-50%, ${(s2InY + s2OutY).toFixed(2)}px, 0)`;

    // Exploded layer labels & leader lines
    const labOut = 1 - smoothstep(seg(s, 0.47, 0.54));
    for (let i = 0; i < refs.labels.length; i++) {
      const tIn = seg(s, 0.25 + 0.025 * i, 0.33 + 0.025 * i);
      const op = smoothstep(tIn) * labOut;
      setVis(refs.labels[i], op);
      const lineScale = 0.2 + 0.8 * easeOutCubic(tIn);
      refs.labelLines[i].style.transform = `scaleX(${lineScale.toFixed(4)})`;
    }

    // Side chevron arrows
    const arrowOp = smoothstep(seg(s, 0.16, 0.24)) * (1 - smoothstep(seg(s, 0.68, 0.76)));
    setVis(refs.prevBtn, arrowOp);
    setVis(refs.nextBtn, arrowOp);

    // Slider dashes
    const activeDashIdx = s < 0.2 ? 0 : s < 0.72 ? 1 : 2;
    refs.dashItems.forEach((d, idx) => {
      d.classList.toggle('on', idx === activeDashIdx);
    });
    const dashOp = 1 - smoothstep(seg(s, 0.9, 0.99));
    setVis(refs.dash, dashOp);

    // Section 3 copy
    const s3T = seg(s, 0.78, 0.87);
    const s3Op = smoothstep(s3T);
    const s3Y = (1 - easeOutCubic(s3T)) * 28 * u;
    setVis(refs.s3t, s3Op);
    refs.s3t.style.transform = `translate3d(0, ${s3Y.toFixed(2)}px, 0)`;

    // Section 3 tags over the 6 stone plinths
    for (let i = 0; i < refs.tags.length; i++) {
      const tg = seg(s, 0.8 + 0.015 * i, 0.88 + 0.015 * i);
      const tgOp = smoothstep(tg);
      const tgY = (1 - easeOutCubic(tg)) * 10;
      setVis(refs.tags[i], tgOp);
      refs.tags[i].style.transform = `translate3d(0, ${tgY.toFixed(2)}px, 0)`;
    }

    rafId = requestAnimationFrame(frame);
  };

  rafId = requestAnimationFrame(frame);

  return {
    scrollToSection,
    destroy: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (failsafeTimer !== null) clearTimeout(failsafeTimer);
      if (lenisPollTimer !== null) clearInterval(lenisPollTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      refs.prevBtn.removeEventListener('click', onPrevClick);
      refs.nextBtn.removeEventListener('click', onNextClick);
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    },
  };
}
