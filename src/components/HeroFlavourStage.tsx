import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  FLAVOURS,
  FlavourConfig,
  MINT_BOXES,
  SEED_BOXES,
  SPRITE_RECTS,
  TIN_MOUTH,
} from '../data/flavours';
import { formatEgp } from '../data/products';

interface HeroFlavourStageProps {
  cartCount: number;
  onAddFlavourToCart: (flavour: FlavourConfig, quantity: number) => void;
  onOpenCart: () => void;
  onOpenIngredients: (flavour: FlavourConfig) => void;
  onNavigateSection: (sectionId: string) => void;
}

interface PreparedFlavourAssets {
  splash: HTMLCanvasElement;
  tin: HTMLCanvasElement;
  mints: HTMLCanvasElement[];
  lid: HTMLImageElement;
  fruit: HTMLCanvasElement | HTMLImageElement;
}

interface SharedAssets {
  logo: HTMLCanvasElement;
  seeds: HTMLCanvasElement[];
  selectors: HTMLCanvasElement[];
}

interface LayoutMetrics {
  isMobile: boolean;
  Ws: number;
  Hs: number;
  scale: number;
  stageOffsetX: number;
  artS: number;
  artX: number;
  artY: number;
  sb: number;
  showNav: boolean;
  headlineFontSize: number;
}

function buildStarburstPoints(): string {
  const pts: string[] = [];
  for (let i = 0; i < 32; i++) {
    const angle = (i / 32) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 51 : 43;
    pts.push(`${(Math.cos(angle) * r).toFixed(2)},${(Math.sin(angle) * r).toFixed(2)}`);
  }
  return pts.join(' ');
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.onload = async () => {
      try {
        if (img.decode) await img.decode();
      } catch {
        // decode fallback
      }
      resolve(img);
    };
    img.onerror = reject;
    img.src = src;
  });
}

function cutSprite(sheet: HTMLImageElement, key: string): HTMLCanvasElement {
  const rect = SPRITE_RECTS[key];
  const canvas = document.createElement('canvas');
  canvas.width = rect.w;
  canvas.height = rect.h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(sheet, rect.x, rect.y, rect.w, rect.h, 0, 0, rect.w, rect.h);
  }
  return canvas;
}

function cloneCanvas(source: HTMLCanvasElement): HTMLCanvasElement {
  const copy = document.createElement('canvas');
  copy.width = source.width;
  copy.height = source.height;
  const ctx = copy.getContext('2d');
  if (ctx) ctx.drawImage(source, 0, 0);
  return copy;
}

const STARBURST_POINTS = buildStarburstPoints();
const FLY_MINT_INDICES = [4, 0, 6, 3, 5];

export const HeroFlavourStage: React.FC<HeroFlavourStageProps> = ({
  cartCount,
  onAddFlavourToCart,
  onOpenCart,
  onOpenIngredients,
  onNavigateSection,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [assetsReady, setAssetsReady] = useState(false);
  const [metrics, setMetrics] = useState<LayoutMetrics>({
    isMobile: false,
    Ws: 1344,
    Hs: 752,
    scale: 1,
    stageOffsetX: 0,
    artS: 1,
    artX: 0,
    artY: 0,
    sb: 0,
    showNav: true,
    headlineFontSize: 148,
  });

  const activeFlavour = FLAVOURS[activeIndex];
  const activeIndexRef = useRef(0);
  const transitioningRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const metricsRef = useRef(metrics);
  metricsRef.current = metrics;

  // Prepared sprite assets
  const preparedRef = useRef<(PreparedFlavourAssets | null)[]>(FLAVOURS.map(() => null));
  const sharedRef = useRef<SharedAssets | null>(null);

  // DOM refs
  const rootRef = useRef<HTMLElement | null>(null);
  const sbProbeRef = useRef<HTMLDivElement | null>(null);
  const bgBaseRef = useRef<HTMLDivElement | null>(null);
  const bgFloodRef = useRef<HTMLDivElement | null>(null);
  const artGroupRef = useRef<HTMLDivElement | null>(null);
  const logoSlotRef = useRef<HTMLDivElement | null>(null);
  const selSlotsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Animated art target refs
  const splashAnimRef = useRef<HTMLDivElement | null>(null);
  const splashSlotRef = useRef<HTMLDivElement | null>(null);
  const tinAnimRef = useRef<HTMLDivElement | null>(null);
  const tinSlotRef = useRef<HTMLDivElement | null>(null);
  const lidAnimRef = useRef<HTMLDivElement | null>(null);
  const lidSlotRef = useRef<HTMLDivElement | null>(null);
  const fruitAnimRef = useRef<HTMLDivElement | null>(null);
  const fruitSlotRef = useRef<HTMLDivElement | null>(null);
  const stickerAnimRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const qtyNumRef = useRef<HTMLSpanElement | null>(null);
  const cartPillRef = useRef<HTMLButtonElement | null>(null);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);

  const mintAnimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mintSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seedAnimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seedSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seedsContainerRef = useRef<HTMLDivElement | null>(null);

  // Parallax & float refs
  const pxFruitRef = useRef<HTMLDivElement | null>(null);
  const pxSplashRef = useRef<HTMLDivElement | null>(null);
  const pxSeedsRef = useRef<HTMLDivElement | null>(null);
  const pxHeadlineRef = useRef<HTMLDivElement | null>(null);
  const pxTinRef = useRef<HTMLDivElement | null>(null);
  const pxLidRef = useRef<HTMLDivElement | null>(null);
  const pxStickerRef = useRef<HTMLDivElement | null>(null);
  const pxMintRefs = useRef<(HTMLDivElement | null)[]>([]);

  const flFruitRef = useRef<HTMLDivElement | null>(null);
  const flSplashRef = useRef<HTMLDivElement | null>(null);
  const flStickerRef = useRef<HTMLDivElement | null>(null);
  const flMintRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flSeedRefs = useRef<(HTMLDivElement | null)[]>([]);

  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  // Compute responsive design-pixel stage metrics
  const computeLayout = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const W = el.clientWidth || window.innerWidth;
    const H = el.clientHeight || window.innerHeight;
    const isMobile = W / H < 0.8 || W < 560;
    const rawSb = sbProbeRef.current ? sbProbeRef.current.offsetHeight : 0;

    if (!isMobile) {
      const Wd = Math.max(900, (752 * W) / H);
      const scale = Math.min(H / 752, W / Wd);
      const Ws = Math.min(W / scale, 1560);
      const Hs = H / scale;
      const stageOffsetX = (W - Ws * scale) / 2;
      const artS = Math.min(1, (Ws - 527) / 592);
      const artX = Ws - 81 - 1263 * artS;
      const artY = Hs - 752 * artS;
      setMetrics({
        isMobile: false,
        Ws,
        Hs,
        scale,
        stageOffsetX,
        artS,
        artX,
        artY,
        sb: 0,
        showNav: Ws >= 1130,
        headlineFontSize: 148,
      });
    } else {
      const Dw = Math.max(430, (760 * W) / H);
      const scale = W / Dw;
      const Ws = Dw;
      const Hs = H / scale;
      const sb = rawSb / scale;
      const bottom = Hs - 224 - sb;
      const artS = Math.max(0.44, Math.min(0.62, (bottom - 395) / 466));
      const artX = Dw + 6 - 1263 * artS;
      const artY = bottom - 847 * artS;
      const fittedSize = Math.min(104, Math.max(72, (Dw - 70) * 0.23));
      setMetrics({
        isMobile: true,
        Ws,
        Hs,
        scale,
        stageOffsetX: 0,
        artS,
        artX,
        artY,
        sb,
        showNav: false,
        headlineFontSize: fittedSize,
      });
    }
  }, []);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    computeLayout();
    window.addEventListener('resize', computeLayout);
    return () => window.removeEventListener('resize', computeLayout);
  }, [computeLayout]);

  // Helper to mount prepared art into DOM slots
  const mountFlavourArt = useCallback((idx: number) => {
    const assets = preparedRef.current[idx];
    const flav = FLAVOURS[idx];
    if (!assets) return;

    if (splashSlotRef.current) splashSlotRef.current.replaceChildren(assets.splash);
    if (tinSlotRef.current) tinSlotRef.current.replaceChildren(assets.tin);
    if (lidSlotRef.current) lidSlotRef.current.replaceChildren(assets.lid);
    if (fruitSlotRef.current) fruitSlotRef.current.replaceChildren(assets.fruit);

    assets.mints.forEach((canvas, i) => {
      const slot = mintSlotRefs.current[i];
      if (slot) slot.replaceChildren(canvas);
    });

    if (seedsContainerRef.current) {
      seedsContainerRef.current.style.display = flav.hasSeeds ? 'block' : 'none';
    }
  }, []);

  // Burst-in GSAP timeline (Section 8.1)
  const playBurstIn = useCallback((idx: number, isFirstLoad: boolean) => {
    const flav = FLAVOURS[idx];
    const headlineWords = headlineRef.current
      ? Array.from(headlineRef.current.querySelectorAll('.cluley-word'))
      : [];

    if (reducedMotionRef.current) {
      gsap.set(
        [
          lidAnimRef.current,
          splashAnimRef.current,
          fruitAnimRef.current,
          stickerAnimRef.current,
          descRef.current,
          counterRef.current,
          ...mintAnimRefs.current,
          ...seedAnimRefs.current,
          ...headlineWords,
        ].filter(Boolean),
        { clearProps: 'all', opacity: 1 }
      );
      if (splashAnimRef.current) {
        splashAnimRef.current.style.clipPath = 'circle(150% at 97% 88%)';
      }
      return gsap.timeline();
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Lid
    if (lidAnimRef.current) {
      tl.fromTo(
        lidAnimRef.current,
        {
          x: -118,
          y: -22,
          rotation: isFirstLoad ? -40 : 0,
          scale: 1,
        },
        {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.9,
          ease: 'back.out(1.6)',
        },
        0
      );
    }

    // Splash
    if (splashAnimRef.current) {
      tl.fromTo(
        splashAnimRef.current,
        {
          clipPath: 'circle(0% at 97% 88%)',
          scale: 0.86,
          transformOrigin: '97% 88%',
        },
        {
          clipPath: 'circle(150% at 97% 88%)',
          scale: 1,
          duration: 1.05,
          ease: 'power2.out',
        },
        0.08
      );
    }

    // Ten mints erupting from tin mouth (800, 500)
    MINT_BOXES.forEach((box, i) => {
      const el = mintAnimRefs.current[i];
      if (!el) return;
      const dx = TIN_MOUTH.x - (box.x + box.w / 2);
      const dy = TIN_MOUTH.y - (box.y + box.h / 2);
      tl.fromTo(
        el,
        {
          x: dx,
          y: dy,
          scale: 0.25,
          rotation: -160 - i * 30,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.95 + i * 0.03,
          ease: 'back.out(1.25)',
        },
        0.14 + i * 0.045
      );
    });

    // Fruit
    if (fruitAnimRef.current) {
      tl.fromTo(
        fruitAnimRef.current,
        { scale: 0, rotation: -70, x: 120, y: 190 },
        { scale: 1, rotation: 0, x: 0, y: 0, duration: 1.0, ease: 'back.out(1.5)' },
        0.22
      );
    }

    // Seeds (watermelon)
    if (flav.hasSeeds) {
      SEED_BOXES.forEach((_, i) => {
        const el = seedAnimRefs.current[i];
        if (!el) return;
        tl.fromTo(
          el,
          { scale: 0, rotation: -200 },
          { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(2)' },
          0.35 + i * 0.06
        );
      });
    }

    // Headline words
    if (headlineWords.length > 0) {
      tl.fromTo(
        headlineWords,
        { yPercent: 115, rotation: 9, opacity: 0.01 },
        {
          yPercent: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.065,
          ease: 'power4.out',
        },
        0.12
      );
    }

    // Sticker
    if (stickerAnimRef.current) {
      tl.fromTo(
        stickerAnimRef.current,
        { scale: 0, rotation: -200 },
        { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(2.2)' },
        0.55
      );
    }

    // Description & counter
    const copyTargets = [descRef.current, counterRef.current].filter(Boolean);
    if (copyTargets.length > 0) {
      tl.fromTo(
        copyTargets,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' },
        0.3
      );
    }

    return tl;
  }, []);

  // Load & pre-decode all sprites on mount
  useEffect(() => {
    let cancelled = false;

    async function prepareFlavour(idx: number): Promise<PreparedFlavourAssets | null> {
      const flav = FLAVOURS[idx];
      try {
        const [sheet, lid, extraFruit] = await Promise.all([
          loadImage(flav.sheetUrl),
          loadImage(flav.lidUrl),
          flav.fruitUrl ? loadImage(flav.fruitUrl) : Promise.resolve(null),
        ]);

        if (cancelled) return null;

        const splash = cutSprite(sheet, 'splash');
        const tin = cutSprite(sheet, 'tin');
        const mints = Array.from({ length: 10 }, (_, i) => cutSprite(sheet, `mint${i}`));
        const fruit = extraFruit ? extraFruit : cutSprite(sheet, 'fruit');

        // Extract shared sprites from watermelon sheet (idx 0)
        if (idx === 0) {
          const logo = cutSprite(sheet, 'logo');
          const seeds = Array.from({ length: 5 }, (_, i) => cutSprite(sheet, `seed${i}`));
          const selectors = Array.from({ length: 5 }, (_, i) => cutSprite(sheet, `sel${i}`));
          sharedRef.current = { logo, seeds, selectors };

          if (logoSlotRef.current) logoSlotRef.current.replaceChildren(logo);
          seeds.forEach((canvas, i) => {
            const slot = seedSlotRefs.current[i];
            if (slot) slot.replaceChildren(canvas);
          });
          selectors.forEach((canvas, i) => {
            const slot = selSlotsRef.current[i];
            if (slot) slot.replaceChildren(canvas);
          });
        }

        const prepared: PreparedFlavourAssets = { splash, tin, mints, lid, fruit };
        preparedRef.current[idx] = prepared;
        return prepared;
      } catch {
        return null;
      }
    }

    async function init() {
      const fontsPromise = document.fonts ? document.fonts.ready : Promise.resolve();
      await Promise.all([prepareFlavour(0), fontsPromise]);
      if (cancelled) return;

      mountFlavourArt(0);
      setAssetsReady(true);

      // Sync initial background
      const first = FLAVOURS[0];
      if (bgBaseRef.current) {
        bgBaseRef.current.style.background = `radial-gradient(120% 120% at 8% 0%, ${first.c1} 0%, ${first.c2} 78%)`;
      }
      document.documentElement.style.backgroundColor = first.c2;

      requestAnimationFrame(() => {
        if (!cancelled) {
          playBurstIn(0, true);
        }
      });

      // Preload remaining 4 flavours in background so flavour changes never decode mid-animation
      await Promise.all([
        prepareFlavour(1),
        prepareFlavour(2),
        prepareFlavour(3),
        prepareFlavour(4),
      ]);
    }

    init();

    return () => {
      cancelled = true;
    };
  }, [mountFlavourArt, playBurstIn]);

  // Switch flavour with full pull-back -> colour flood + lid spin -> burst-in (Sections 8.2 & 8.3)
  const switchToFlavour = useCallback(
    (nextIndex: number) => {
      const wrapped = ((nextIndex % FLAVOURS.length) + FLAVOURS.length) % FLAVOURS.length;
      if (wrapped === activeIndexRef.current || transitioningRef.current) return;
      if (!preparedRef.current[wrapped]) return;

      const nextFlavour = FLAVOURS[wrapped];

      if (reducedMotionRef.current) {
        activeIndexRef.current = wrapped;
        setActiveIndex(wrapped);
        mountFlavourArt(wrapped);
        if (bgBaseRef.current) {
          bgBaseRef.current.style.background = `radial-gradient(120% 120% at 8% 0%, ${nextFlavour.c1} 0%, ${nextFlavour.c2} 78%)`;
        }
        document.documentElement.style.backgroundColor = nextFlavour.c2;
        return;
      }

      transitioningRef.current = true;
      const currentFlavour = FLAVOURS[activeIndexRef.current];

      // Step 1: Pull-back (8.2)
      const pullTl = gsap.timeline({ defaults: { ease: 'power3.in' } });

      MINT_BOXES.forEach((box, i) => {
        const el = mintAnimRefs.current[i];
        if (!el) return;
        const dx = TIN_MOUTH.x - (box.x + box.w / 2);
        const dy = TIN_MOUTH.y - (box.y + box.h / 2);
        pullTl.to(
          el,
          {
            x: dx,
            y: dy,
            scale: 0.25,
            rotation: 140,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.in',
          },
          (9 - i) * 0.022
        );
      });

      if (currentFlavour.hasSeeds) {
        seedAnimRefs.current.forEach((el) => {
          if (el) pullTl.to(el, { scale: 0, duration: 0.25 }, 0);
        });
      }

      if (splashAnimRef.current) {
        pullTl.to(
          splashAnimRef.current,
          {
            clipPath: 'circle(0% at 97% 88%)',
            scale: 0.9,
            duration: 0.5,
            ease: 'power2.in',
          },
          0.05
        );
      }

      if (fruitAnimRef.current) {
        pullTl.to(
          fruitAnimRef.current,
          { scale: 0, rotation: 60, x: 120, y: 190, duration: 0.42 },
          0.02
        );
      }

      const headlineWords = headlineRef.current
        ? Array.from(headlineRef.current.querySelectorAll('.cluley-word'))
        : [];
      if (headlineWords.length > 0) {
        pullTl.to(
          headlineWords,
          { yPercent: -115, rotation: -6, duration: 0.4, stagger: 0.025 },
          0
        );
      }

      if (stickerAnimRef.current) {
        pullTl.to(stickerAnimRef.current, { scale: 0, rotation: 160, duration: 0.35 }, 0);
      }

      const copyTargets = [descRef.current, counterRef.current].filter(Boolean);
      if (copyTargets.length > 0) {
        pullTl.to(copyTargets, { y: -12, opacity: 0, duration: 0.25 }, 0);
      }

      if (lidAnimRef.current) {
        pullTl.to(
          lidAnimRef.current,
          { x: -118, y: -22, duration: 0.42, ease: 'power3.inOut' },
          0.16
        );
      }

      // Step 2: Colour flood + lid spin (8.3)
      pullTl.call(() => {
        const m = metricsRef.current;
        const heroEl = rootRef.current;
        const vw = heroEl ? heroEl.clientWidth : window.innerWidth;
        const vh = heroEl ? heroEl.clientHeight : window.innerHeight;

        // Shut lid centre in art coordinates: (797 + 233 - 118, 381 + 233 - 22) = (912, 592)
        const cx = m.stageOffsetX + (m.artX + 912 * m.artS) * m.scale;
        const cy = (m.artY + 592 * m.artS) * m.scale;
        const maxR =
          Math.max(
            Math.hypot(cx, cy),
            Math.hypot(vw - cx, cy),
            Math.hypot(cx, vh - cy),
            Math.hypot(vw - cx, vh - cy)
          ) + 40;

        if (bgFloodRef.current) {
          bgFloodRef.current.style.background = `radial-gradient(120% 120% at 8% 0%, ${nextFlavour.c1} 0%, ${nextFlavour.c2} 78%)`;
          gsap.fromTo(
            bgFloodRef.current,
            { clipPath: `circle(0px at ${cx}px ${cy}px)` },
            {
              clipPath: `circle(${maxR}px at ${cx}px ${cy}px)`,
              duration: 0.85,
              ease: 'power2.inOut',
              onComplete: () => {
                if (bgBaseRef.current) {
                  bgBaseRef.current.style.background = `radial-gradient(120% 120% at 8% 0%, ${nextFlavour.c1} 0%, ${nextFlavour.c2} 78%)`;
                }
                document.documentElement.style.backgroundColor = nextFlavour.c2;
                if (bgFloodRef.current) {
                  bgFloodRef.current.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
                }
              },
            }
          );
        }

        const spinTl = gsap.timeline();
        if (lidAnimRef.current) {
          spinTl.to(lidAnimRef.current, {
            rotation: 180,
            scale: 0.94,
            duration: 0.28,
            ease: 'power2.in',
          });
        }

        // Halfway through spin: swap all art & React flavour state
        spinTl.call(() => {
          activeIndexRef.current = wrapped;
          setActiveIndex(wrapped);
          mountFlavourArt(wrapped);
        });

        if (lidAnimRef.current) {
          spinTl.to(lidAnimRef.current, {
            rotation: 360,
            scale: 1,
            duration: 0.34,
            ease: 'power2.out',
            onComplete: () => {
              if (lidAnimRef.current) {
                gsap.set(lidAnimRef.current, { rotation: 0 });
              }
            },
          });
        }

        // Step 3: Burst-in the new flavour
        spinTl.call(() => {
          requestAnimationFrame(() => {
            const burstTl = playBurstIn(wrapped, false);
            burstTl.eventCallback('onComplete', () => {
              transitioningRef.current = false;
            });
          });
        });
      });
    },
    [mountFlavourArt, playBurstIn]
  );

  // Idle float & pointer parallax rAF loop (Section 8.4)
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerTargetRef.current.x = e.clientX / w - 0.5;
      pointerTargetRef.current.y = e.clientY / h - 0.5;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = (now - startTime) / 1000;
      const cur = pointerCurrentRef.current;
      const tgt = pointerTargetRef.current;
      cur.x += (tgt.x - cur.x) * 0.06;
      cur.y += (tgt.y - cur.y) * 0.06;

      const setPx = (el: HTMLDivElement | null, d: number) => {
        if (el) {
          el.style.transform = `translate3d(${(-cur.x * d * 2).toFixed(2)}px, ${(-cur.y * d * 1.4).toFixed(2)}px, 0)`;
        }
      };

      setPx(pxFruitRef.current, 18);
      setPx(pxSplashRef.current, 6);
      setPx(pxSeedsRef.current, 12);
      setPx(pxHeadlineRef.current, -5);
      setPx(pxTinRef.current, 9);
      setPx(pxLidRef.current, 14);
      setPx(pxStickerRef.current, 22);
      for (let i = 0; i < 10; i++) {
        setPx(pxMintRefs.current[i], 10 + i * 2.6);
      }

      if (!reducedMotionRef.current) {
        const setFloat = (
          el: HTMLDivElement | null,
          amp: number,
          rot: number,
          phase: number,
          speed: number
        ) => {
          if (!el) return;
          const a = t * speed + phase;
          const fx = Math.cos(a * 0.8) * amp * 0.5;
          const fy = Math.sin(a) * amp;
          const fr = Math.sin(a * 0.7) * rot;
          el.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0) rotate(${fr.toFixed(2)}deg)`;
        };

        setFloat(flFruitRef.current, 8, 3.5, 1.2, 0.55);
        setFloat(flStickerRef.current, 3, 5, 0.4, 0.8);
        setFloat(flSplashRef.current, 2.5, 0.5, 2, 0.45);

        for (let i = 0; i < 10; i++) {
          setFloat(
            flMintRefs.current[i],
            5 + (i % 3) * 2.5,
            5,
            i * 1.7,
            0.7 + (i % 4) * 0.13
          );
        }

        for (let i = 0; i < 5; i++) {
          setFloat(flSeedRefs.current[i], 7, 14, i * 2.3, 1.1);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  // Keyboard Left/Right navigation when hero is visible + horizontal touch swipe
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (window.scrollY > window.innerHeight * 0.6) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        switchToFlavour(activeIndexRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        switchToFlavour(activeIndexRef.current - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [switchToFlavour]);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    // Horizontal swipe switches flavours without blocking vertical page scrolling to the shop
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      switchToFlavour(activeIndexRef.current + (dx < 0 ? 1 : -1));
    }
  };

  // Word squash hover interaction (Section 8.5)
  const handleWordEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (transitioningRef.current || reducedMotionRef.current) return;
    gsap.fromTo(
      e.currentTarget,
      { scaleY: 0.78, scaleX: 1.12 },
      { scaleY: 1, scaleX: 1, duration: 0.9, ease: 'elastic.out(1, 0.35)' }
    );
  };

  // Lid click rattle + mints hop (Section 8.5)
  const handleLidClick = () => {
    if (transitioningRef.current || reducedMotionRef.current) return;
    if (lidAnimRef.current) {
      gsap.fromTo(
        lidAnimRef.current,
        { rotation: -5 },
        { rotation: 0, duration: 1, ease: 'elastic.out(1.2, 0.25)' }
      );
    }
    mintAnimRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: -22 - (i % 3) * 10, rotation: i % 2 === 0 ? 18 : -18 },
        { y: 0, rotation: 0, duration: 1.1, delay: i * 0.02, ease: 'elastic.out(1, 0.4)' }
      );
    });
  };

  // Quantity stepper with pop animation (Section 8.5)
  const adjustQuantity = (delta: number) => {
    setQuantity((prev) => {
      const next = Math.max(1, Math.min(9, prev + delta));
      if (next !== prev && qtyNumRef.current && !reducedMotionRef.current) {
        gsap.fromTo(
          qtyNumRef.current,
          { scale: 1.5 },
          { scale: 1, duration: 0.4, ease: 'back.out(3)' }
        );
      }
      return next;
    });
  };

  // Add to tin with flying mint sprites lobbing to "علبتي" pill (Section 8.5)
  const handleAddToTin = () => {
    const flav = FLAVOURS[activeIndexRef.current];
    const qtyToAdd = quantity;
    const assets = preparedRef.current[activeIndexRef.current];

    if (
      !reducedMotionRef.current &&
      assets &&
      addBtnRef.current &&
      cartPillRef.current
    ) {
      const fromRect = addBtnRef.current.getBoundingClientRect();
      const toRect = cartPillRef.current.getBoundingClientRect();
      const count = Math.min(5, qtyToAdd);

      for (let i = 0; i < count; i++) {
        const mintIdx = FLY_MINT_INDICES[i % FLY_MINT_INDICES.length];
        const sourceCanvas = assets.mints[mintIdx];
        if (!sourceCanvas) continue;

        const flyer = cloneCanvas(sourceCanvas);
        flyer.style.position = 'fixed';
        flyer.style.left = `${fromRect.left + fromRect.width * 0.5 - 32}px`;
        flyer.style.top = `${fromRect.top + fromRect.height * 0.5 - 32}px`;
        flyer.style.width = '64px';
        flyer.style.height = 'auto';
        flyer.style.pointerEvents = 'none';
        flyer.style.zIndex = '90';
        document.body.appendChild(flyer);

        const targetX = toRect.left + toRect.width * 0.5 - (fromRect.left + fromRect.width * 0.5);
        const targetY = toRect.top + toRect.height * 0.5 - (fromRect.top + fromRect.height * 0.5);
        const delay = i * 0.07;

        gsap.fromTo(
          flyer,
          { scale: 0.2, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.15, delay, ease: 'power2.out' }
        );
        gsap.to(flyer, {
          x: targetX,
          duration: 0.8,
          delay: delay + 0.08,
          ease: 'power1.inOut',
        });
        gsap.to(flyer, {
          y: targetY,
          duration: 0.8,
          delay: delay + 0.08,
          ease: 'back.in(1.1)',
        });
        gsap.to(flyer, {
          rotation: 540,
          scale: 0.35,
          duration: 0.8,
          delay: delay + 0.08,
          ease: 'power1.in',
          onComplete: () => flyer.remove(),
        });
      }

      window.setTimeout(() => {
        onAddFlavourToCart(flav, qtyToAdd);
        setQuantity(1);
        if (cartPillRef.current) {
          gsap.fromTo(
            cartPillRef.current,
            { scale: 1.14 },
            { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)' }
          );
        }
      }, 760);
    } else {
      onAddFlavourToCart(flav, qtyToAdd);
      setQuantity(1);
    }
  };

  // Headline position inside .art group (counter-scaled so it stays anchored at stage coords)
  const headlineStyle = useMemo<React.CSSProperties>(() => {
    const stageLeft = metrics.isMobile ? 24 : 58;
    const stageTop = metrics.isMobile ? 148 : 138;
    return {
      left: `${(stageLeft - metrics.artX) / metrics.artS}px`,
      top: `${(stageTop - metrics.artY) / metrics.artS}px`,
      fontSize: `${metrics.headlineFontSize / metrics.artS}px`,
      color: activeFlavour.headlineColor,
    };
  }, [metrics, activeFlavour.headlineColor]);

  const totalHeroPrice = activeFlavour.priceEgp * quantity;

  return (
    <section
      id="hero"
      ref={rootRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`cluley-hero-root ${metrics.isMobile ? 'is-mobile' : ''}`}
      aria-label="عرض نكهات كلولي الخمس المنعشة"
    >
      {/* Safe area probe */}
      <div
        ref={sbProbeRef}
        style={{
          position: 'fixed',
          bottom: 0,
          height: 'env(safe-area-inset-bottom, 0px)',
          pointerEvents: 'none',
          visibility: 'hidden',
        }}
      />

      {/* Base & expanding circular flood background layers */}
      <div
        ref={bgBaseRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(120% 120% at 8% 0%, ${FLAVOURS[0].c1} 0%, ${FLAVOURS[0].c2} 78%)`,
        }}
      />
      <div
        ref={bgFloodRef}
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: 'circle(0px at 70% 70%)' }}
      />
      <div className="hero-grain" />

      {/* Responsive Design-Pixel Stage (1344 x 752 reference) */}
      <main
        className="cluley-stage"
        style={{
          width: `${metrics.Ws}px`,
          height: `${metrics.Hs}px`,
          transform: `translate(${metrics.stageOffsetX}px, 0px) scale(${metrics.scale})`,
        }}
      >
        {/* Product Art Group (back to front: fruit, splash, seeds, headline, mints, tin, lid, sticker) */}
        <div
          ref={artGroupRef}
          className="cluley-art"
          style={{
            transform: `translate(${metrics.artX}px, ${metrics.artY}px) scale(${metrics.artS})`,
            opacity: assetsReady ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        >
          {/* 1. Fruit */}
          <div ref={pxFruitRef} className="cluley-art-layer">
            <div
              ref={fruitAnimRef}
              className="cluley-art-layer"
              style={{
                left: `${activeFlavour.fruitBox.x}px`,
                top: `${activeFlavour.fruitBox.y}px`,
                width: `${activeFlavour.fruitBox.w}px`,
                height: `${activeFlavour.fruitBox.h}px`,
              }}
            >
              <div ref={flFruitRef} className="w-full h-full">
                <div ref={fruitSlotRef} className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* 2. Juice Splash */}
          <div ref={pxSplashRef} className="cluley-art-layer">
            <div
              ref={splashAnimRef}
              className="cluley-art-layer"
              style={{ left: '0px', top: '117px', width: '909px', height: '565px' }}
            >
              <div ref={flSplashRef} className="w-full h-full">
                <div ref={splashSlotRef} className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* 3. Watermelon Seeds */}
          <div ref={pxSeedsRef} className="cluley-art-layer">
            <div ref={seedsContainerRef} className="cluley-art-layer">
              {SEED_BOXES.map((box, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    seedAnimRefs.current[i] = el;
                  }}
                  className="cluley-art-layer"
                  style={{
                    left: `${box.x}px`,
                    top: `${box.y}px`,
                    width: `${box.w}px`,
                    height: `${box.h}px`,
                  }}
                >
                  <div
                    ref={(el) => {
                      flSeedRefs.current[i] = el;
                    }}
                    className="w-full h-full"
                  >
                    <div
                      ref={(el) => {
                        seedSlotRefs.current[i] = el;
                      }}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Giant Tilted Ruqaa Calligraphy Headline */}
          <div ref={pxHeadlineRef} className="cluley-art-layer">
            <h1
              ref={headlineRef}
              key={activeFlavour.id}
              className="cluley-headline"
              style={headlineStyle}
            >
              {activeFlavour.headlineLines.map((line, lineIdx) => (
                <span
                  key={lineIdx}
                  className={`cluley-headline-line ${lineIdx === 1 ? 'line-2' : ''}`}
                >
                  {line.split(' ').map((word, wordIdx) => (
                    <React.Fragment key={wordIdx}>
                      {wordIdx > 0 && ' '}
                      <span className="cluley-word" onMouseEnter={handleWordEnter}>
                        {word}
                      </span>
                    </React.Fragment>
                  ))}
                </span>
              ))}
            </h1>
          </div>

          {/* 5. Ten Mint Tablets */}
          {MINT_BOXES.map((box, i) => (
            <div
              key={i}
              ref={(el) => {
                pxMintRefs.current[i] = el;
              }}
              className="cluley-art-layer"
            >
              <div
                ref={(el) => {
                  mintAnimRefs.current[i] = el;
                }}
                className="cluley-art-layer"
                style={{
                  left: `${box.x}px`,
                  top: `${box.y}px`,
                  width: `${box.w}px`,
                  height: `${box.h}px`,
                }}
              >
                <div
                  ref={(el) => {
                    flMintRefs.current[i] = el;
                  }}
                  className="w-full h-full"
                >
                  <div
                    ref={(el) => {
                      mintSlotRefs.current[i] = el;
                    }}
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* 6. Open Tin Body */}
          <div ref={pxTinRef} className="cluley-art-layer">
            <div
              ref={tinAnimRef}
              className="cluley-art-layer"
              style={{ left: '671px', top: '356px', width: '321px', height: '396px' }}
            >
              <div ref={tinSlotRef} className="w-full h-full" />
            </div>
          </div>

          {/* 7. Round Lid (clickable for rattle + mint hop) */}
          <div ref={pxLidRef} className="cluley-art-layer">
            <div
              ref={lidAnimRef}
              onClick={handleLidClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleLidClick();
                }
              }}
              aria-label="اضغط لتحريك غطاء العلبة"
              className="cluley-art-layer pointer-events-auto cursor-pointer"
              style={{ left: '797px', top: '381px', width: '466px', height: '466px' }}
            >
              <div ref={lidSlotRef} className="w-full h-full" />
            </div>
          </div>

          {/* 8. Starburst Sticker with Arabic Ruqaa Text */}
          <div ref={pxStickerRef} className="cluley-art-layer">
            <div
              ref={stickerAnimRef}
              className="cluley-art-layer"
              style={{ left: '1044px', top: '315px', width: '105px', height: '104px' }}
            >
              <div ref={flStickerRef} className="relative w-full h-full flex items-center justify-center">
                <svg
                  viewBox="-52 -52 104 104"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <polygon points={STARBURST_POINTS} fill="#3a0b10" />
                </svg>
                <div
                  dir="rtl"
                  className="relative z-10 font-ruqaa font-bold text-center leading-[1.08]"
                  style={{
                    color: '#fff5ea',
                    fontSize: '21px',
                    transform: 'rotate(-6deg)',
                  }}
                >
                  <div>{activeFlavour.stickerLines[0]}</div>
                  <div>{activeFlavour.stickerLines[1]}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= UI OVERLAYS ================= */}

        {/* Logo top-left */}
        <a
          href="#hero"
          aria-label="كلولي — Cluley"
          className="absolute flex items-center gap-2.5 no-underline"
          style={
            metrics.isMobile
              ? { left: '22px', top: '18px', height: '38px' }
              : { left: '55px', top: '15px', height: '50px' }
          }
        >
          <div
            ref={logoSlotRef}
            style={
              metrics.isMobile
                ? { width: '112px', height: '30px' }
                : { width: '156px', height: '42px' }
            }
            className="[&_canvas]:w-full [&_canvas]:h-full [&_canvas]:object-contain"
          />
          <span
            dir="rtl"
            className="font-ruqaa font-bold whitespace-nowrap"
            style={{
              color: '#fff5ea',
              fontSize: metrics.isMobile ? '22px' : '30px',
              lineHeight: 1,
              textShadow: '0 2px 10px rgba(43, 16, 20, 0.14)',
            }}
          >
            كلولي
          </span>
        </a>

        {/* Desktop Nav Links (hidden when Ws < 1130 or mobile) */}
        {metrics.showNav && (
          <nav
            dir="rtl"
            aria-label="التنقل الرئيسي"
            className="absolute flex items-center"
            style={{ left: '470px', top: '30px', gap: '42px' }}
          >
            {[
              { id: 'hero', label: 'النكهات', active: true },
              { id: 'shop', label: 'المتجر', active: false },
              { id: 'story', label: 'قصتنا', active: false },
              { id: 'delivery', label: 'الدفع والتوصيل', active: false },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                className={`cluley-nav-link bg-transparent border-0 ${item.active ? 'is-active' : ''}`}
              >
                {item.label}
                <svg
                  className="squiggle"
                  viewBox="0 0 68 7"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 4c5-5 8 5 13 0s8 5 13 0 8 5 13 0 8 5 13 0 8 5 13 0"
                    fill="none"
                    stroke="#2b1014"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            ))}
          </nav>
        )}

        {/* "علبتي" Cart Pill top-right */}
        <button
          ref={cartPillRef}
          type="button"
          dir="rtl"
          onClick={onOpenCart}
          aria-label="فتح سلة التسوق"
          className="cluley-pill-cart absolute flex items-center justify-center border-0"
          style={
            metrics.isMobile
              ? {
                  right: '20px',
                  top: '14px',
                  height: '46px',
                  padding: '0 12px 0 14px',
                  gap: '8px',
                }
              : {
                  right: '83px',
                  top: '16px',
                  minWidth: '168px',
                  height: '53px',
                  padding: '0 20px',
                  gap: '10px',
                }
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2b1014"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="4" y="8" width="16" height="12" rx="3" />
            <path d="M8 8V6a4 4 0 0 1 8 0v2" />
          </svg>
          {!metrics.isMobile && (
            <span className="font-bold text-[15.5px] whitespace-nowrap">علبتي</span>
          )}
          <span
            className="inline-flex items-center justify-center rounded-full tabular-nums font-bold"
            style={{
              minWidth: '28px',
              height: '28px',
              padding: '0 7px',
              background: '#2b1014',
              color: '#fff5ea',
              fontSize: '13px',
            }}
          >
            {cartCount}
          </span>
        </button>

        {/* Label Row: Star + "أقراص نعناع بدون سكر" + Rule + Counter */}
        <div
          dir="rtl"
          className="absolute flex items-center"
          style={
            metrics.isMobile
              ? { left: '24px', top: '84px', gap: '10px', fontSize: '11.5px' }
              : { left: '56px', top: '92px', gap: '12px', fontSize: '13px' }
          }
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#2b1014" aria-hidden="true">
            <path d="M12 1l2.4 6.6L21 5l-2.6 6.6L23 12l-4.6 2.4L21 21l-6.6-2.6L12 23l-2.4-4.6L3 21l2.6-6.6L1 12l4.6-2.4L3 5l6.6 2.6L12 1z" />
          </svg>
          <span className="font-bold tracking-wide text-[#2b1014] whitespace-nowrap">
            أقراص نعناع خالية من السكر
          </span>
          <span
            className="inline-block shrink-0"
            style={{ width: '32px', height: '1.5px', background: '#2b1014' }}
          />
          <span
            ref={counterRef}
            className="font-bold tabular-nums text-[#2b1014] whitespace-nowrap"
          >
            {activeFlavour.indexLabel}
          </span>
        </div>

        {/* Description + Ingredients link */}
        <div
          ref={descRef}
          dir="rtl"
          className="absolute text-right"
          style={
            metrics.isMobile
              ? {
                  left: '24px',
                  bottom: `${154 + metrics.sb}px`,
                  width: '300px',
                  fontSize: '14px',
                  lineHeight: 1.45,
                  minHeight: '58px',
                }
              : {
                  left: '56px',
                  bottom: '104px',
                  width: '380px',
                  fontSize: '15.5px',
                  lineHeight: 1.5,
                }
          }
        >
          <p className="m-0 font-medium text-[#2b1014]">{activeFlavour.descriptionAr}</p>
          {!metrics.isMobile && (
            <button
              type="button"
              onClick={() => onOpenIngredients(activeFlavour)}
              className="mt-3 inline-flex items-center gap-2.5 bg-transparent border-0 p-0 text-[#2b1014] font-bold text-[14px] cursor-pointer group"
            >
              <span className="underline underline-offset-4 decoration-[1.5px] group-hover:opacity-75 transition-opacity">
                المكونات والقيم الغذائية
              </span>
              <span aria-hidden="true" className="text-[17px] leading-none">
                +
              </span>
            </button>
          )}
        </div>

        {/* Controls Row: Quantity Pill + Add to Tin Pill */}
        <div
          dir="rtl"
          className="absolute flex items-center"
          style={
            metrics.isMobile
              ? {
                  left: '24px',
                  right: '24px',
                  bottom: `${22 + metrics.sb}px`,
                  gap: '12px',
                }
              : {
                  left: '56px',
                  bottom: '25px',
                  gap: '14px',
                }
          }
        >
          {/* Quantity pill */}
          <div
            className="flex items-center justify-between rounded-full shrink-0"
            style={{
              width: metrics.isMobile ? '118px' : '124px',
              height: metrics.isMobile ? '52px' : '53px',
              padding: '0 16px',
              background: '#fff5ea',
              color: '#2b1014',
            }}
          >
            <button
              type="button"
              aria-label="زيادة الكمية"
              onClick={() => adjustQuantity(1)}
              className="cluley-qty-btn w-[26px] h-[26px] flex items-center justify-center bg-transparent border-0 text-[#2b1014] text-[22px] font-bold leading-none"
            >
              +
            </button>
            <span
              ref={qtyNumRef}
              className="font-bold text-[16px] tabular-nums inline-block"
            >
              {quantity}
            </span>
            <button
              type="button"
              aria-label="تقليل الكمية"
              onClick={() => adjustQuantity(-1)}
              className="cluley-qty-btn w-[26px] h-[26px] flex items-center justify-center bg-transparent border-0 text-[#2b1014] text-[22px] font-bold leading-none"
            >
              −
            </button>
          </div>

          {/* Add to tin pill */}
          <button
            ref={addBtnRef}
            type="button"
            onClick={handleAddToTin}
            className={`cluley-pill-add flex items-center justify-center border-0 font-bold text-[16px] whitespace-nowrap ${
              metrics.isMobile ? 'flex-1' : ''
            }`}
            style={{
              height: metrics.isMobile ? '52px' : '53px',
              padding: metrics.isMobile ? '0 18px' : '0 28px',
              gap: '14px',
            }}
          >
            <span>أضف إلى السلة</span>
            <span
              aria-hidden="true"
              className="inline-block"
              style={{
                width: '1.5px',
                height: '20px',
                background: 'currentColor',
                opacity: 0.55,
              }}
            />
            <span className="tabular-nums">{formatEgp(totalHeroPrice)}</span>
          </button>
        </div>

        {/* Flavour Selector Tins */}
        <div
          role="tablist"
          aria-label="اختر النكهة"
          className="absolute flex"
          style={
            metrics.isMobile
              ? {
                  left: '20px',
                  bottom: `${86 + metrics.sb}px`,
                  flexDirection: 'row',
                  gap: '4px',
                }
              : {
                  right: '34px',
                  top: '216px',
                  width: '73px',
                  flexDirection: 'column',
                  gap: '5px',
                }
          }
        >
          {FLAVOURS.map((flav, i) => (
            <button
              key={flav.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === i}
              aria-label={flav.nameAr}
              onClick={() => switchToFlavour(i)}
              className={`cluley-sel-btn ${activeIndex === i ? 'is-active' : ''}`}
              style={
                metrics.isMobile
                  ? { width: '52px', height: '48px' }
                  : { width: '73px', height: '68px' }
              }
            >
              <span className="sel-dot" aria-hidden="true" />
              <div
                ref={(el) => {
                  selSlotsRef.current[i] = el;
                }}
                className="sel-tin [&_canvas]:w-full [&_canvas]:h-full [&_canvas]:object-contain"
              />
            </button>
          ))}
        </div>

        {/* Desktop Up / Down Flavour Arrows */}
        {!metrics.isMobile && (
          <>
            <button
              type="button"
              aria-label="النكهة السابقة"
              onClick={() => switchToFlavour(activeIndexRef.current - 1)}
              className="cluley-arrow-btn absolute flex items-center justify-center"
              style={{ right: '51px', top: '165px', width: '42px', height: '42px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="النكهة التالية"
              onClick={() => switchToFlavour(activeIndexRef.current + 1)}
              className="cluley-arrow-btn absolute flex items-center justify-center"
              style={{ right: '51px', top: '583px', width: '42px', height: '42px' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </>
        )}

        {/* Subtle downward scroll cue into the full store (desktop bottom-center) */}
        {!metrics.isMobile && (
          <button
            type="button"
            dir="rtl"
            onClick={() => onNavigateSection('shop')}
            className="absolute bottom-[26px] left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#2b1014]/10 hover:bg-[#2b1014]/20 text-[#2b1014] rounded-full px-4 py-2 text-[13px] font-bold border-0 cursor-pointer transition-colors whitespace-nowrap"
          >
            <span>تصفح المتجر الكامل والباقات</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </button>
        )}
      </main>
    </section>
  );
};
