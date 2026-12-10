'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl';

/* ─── Types ─── */

export interface CarouselItem {
  url: string;
  title?: string;
  subtitle?: string;
}

type Fit = 'landscape' | 'portrait' | 'square';

interface FlexCarouselProps {
  items?: CarouselItem[];
  radius?: number;
  gap?: number;
  cardHeight?: number;
  squeeze?: number;
  intro?: 'rise' | 'fade' | 'none';
  preset?: 'liquid' | 'glass' | 'none';
  fit?: Fit;
  captions?: boolean;
  autoplay?: boolean;
  interval?: number;
  focusOnClick?: boolean;
  captureWheel?: boolean;
  className?: string;
}

interface CardMetrics {
  containerW: number;
  containerH: number;
  cardW: number;
  cardH: number;
  step: number;
}

/* ─── Constants ─── */

const ASPECT_RATIO: Record<Fit, number> = {
  landscape: 1.5,
  portrait: 0.67,
  square: 1,
};

const FOCUS_SCALE = 0.08;
const INTRO_OFFSET_PX = 80;
const IMAGE_TIMEOUT_MS = 10_000;

/* ─── Shaders ─── */

const VERTEX_SHADER = /* glsl */ `
// ogl's Triangle geometry provides position (vec3); this version of ogl
// prepends no declarations of its own.
attribute vec3 position;

varying vec2 vUv;

uniform vec2 uResolution;
// Bottom-up GL coordinates (origin bottom-left).
uniform vec2 uCenter;
uniform vec2 uSize;

void main() {
  // ogl's Triangle spans position -1..3 (fully covering the card), while its
  // uv only spans 0..2 — so derive the card rectangle from position.
  vec2 p = position.xy * 0.5 + 0.5;
  vec2 px = uCenter + (p - 0.5) * uSize;
  // No axis flip here — flipping would reverse the triangle's winding and
  // get it back-face culled.
  vec2 clip = px / uResolution * 2.0 - 1.0;

  vUv = p;
  gl_Position = vec4(clip, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform sampler2D uTexture;
uniform vec2 uSize;
uniform float uRadius;
uniform float uFocus;
uniform float uDim;
uniform float uIntro;
uniform float uTime;
uniform float uIndex;
uniform float uLiquid;
uniform float uGlass;
uniform float uLensStrength;
uniform float uImageAspect;
uniform float uCardAspect;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * uSize;

  // "liquid" preset: the card silhouette breathes slightly over time.
  float wobble = uLiquid * sin(uTime * 1.2 + vUv.y * 6.0 + uIndex) * 1.5;
  float d = sdRoundBox(p - vec2(wobble, 0.0), uSize * 0.5, uRadius);

  // 1px anti-aliased mask in pixel space.
  float mask = 1.0 - smoothstep(-1.0, 0.5, d);
  if (mask <= 0.003) discard;

  // Lens refraction: sample coordinates bend away from the card centre,
  // intensifying as the card comes into focus.
  vec2 c = vUv - 0.5;
  float r = length(c * vec2(uCardAspect, 1.0));
  float bend = uLensStrength * (0.05 + uFocus * 0.14) * smoothstep(0.0, 0.75, r);
  vec2 uv = vUv - c * bend;

  if (uLiquid > 0.5) {
    uv.x += 0.003 * sin(uv.y * 18.0 + uTime * 2.0 + uIndex);
  }

  // Cover-fit the source image into the card.
  vec2 cover = uCardAspect > uImageAspect
    ? vec2(1.0, uImageAspect / uCardAspect)
    : vec2(uCardAspect / uImageAspect, 1.0);
  uv = clamp((uv - 0.5) * cover + 0.5, 0.001, 0.999);

  vec3 col = texture2D(uTexture, uv).rgb;

  // Hairline border (#24242C) hugging the silhouette.
  float edge = 1.0 - smoothstep(0.0, 1.5, -d);
  vec3 hairline = vec3(0.141, 0.141, 0.173);
  col = mix(col, hairline, edge * 0.9);

  // "glass" preset: faint highlight just inside the edge.
  if (uGlass > 0.5) {
    float inner = 1.0 - smoothstep(0.0, 10.0, -d);
    col += vec3(1.0) * inner * 0.06 * (1.0 - edge);
  }

  // Unfocused cards recede while one is focused.
  col *= 1.0 - uDim * 0.4;

  gl_FragColor = vec4(col, mask * uIntro);
}
`;

/* ─── Helpers ─── */

function loadImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    const timer = window.setTimeout(() => resolve(null), IMAGE_TIMEOUT_MS);
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      window.clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = url;
  });
}

/** Flat placeholder texture for images that fail to load. */
function createFallbackImage(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#141419';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#3A3A46';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
    ctx.beginPath();
    ctx.moveTo(0, canvas.height);
    ctx.lineTo(canvas.width, 0);
    ctx.stroke();
  }
  return canvas;
}

function wrapIndex(index: number, count: number): number {
  return count > 0 ? ((index % count) + count) % count : 0;
}

/**
 * Position of card `i` relative to the scroll target on an infinite loop.
 * Always lands in [-count / 2, count / 2), so cards wrap around seamlessly.
 */
function loopedOffset(i: number, scroll: number, count: number): number {
  if (count === 0) return 0;
  const span = ((i - scroll) % count + count * 1.5) % count;
  return span - count / 2;
}

/* ─── Component ─── */

/**
 * FlexCarousel — WebGL (ogl) image carousel with lens refraction,
 * focus-on-click, keyboard controls, and captions.
 *
 * Imagery is rendered to a canvas through a single refraction program. A
 * transparent DOM layer sits on top to provide accessible click targets
 * and captions, and becomes a plain CSS strip if WebGL is unavailable.
 */
export default function FlexCarousel({
  items = [],
  radius = 0,
  gap = 14,
  cardHeight = 0.54,
  squeeze = 0.2,
  intro = 'rise',
  preset = 'liquid',
  fit = 'landscape',
  captions = true,
  autoplay = true,
  interval = 2.5,
  focusOnClick = true,
  captureWheel = false,
  className = '',
}: FlexCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const rendererRef = useRef<Renderer | null>(null);
  const meshRef = useRef<Mesh | null>(null);
  const texturesRef = useRef<Texture[]>([]);
  const imageAspectsRef = useRef<Float32Array>(new Float32Array(0));
  const focusRef = useRef<Float32Array>(new Float32Array(0));
  const dimRef = useRef(0);
  const metricsRef = useRef<CardMetrics | null>(null);

  const scrollRef = useRef(0);
  const targetRef = useRef(0);
  const introRef = useRef(0);
  const focusedRef = useRef(-1);
  const dotIndexRef = useRef(0);
  const visibleRef = useRef(true);
  const rafRef = useRef(0);
  const lastFrameRef = useRef(0);
  const autoplayRef = useRef(0);

  const [webgl, setWebgl] = useState(true);
  const [ready, setReady] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [dotIndex, setDotIndex] = useState(0);
  const [cardSize, setCardSize] = useState({ w: 280, h: 187 });

  const aspectRatio = ASPECT_RATIO[fit];
  const count = items.length;

  /* ─── WebGL context ─── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        canvas,
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
      if (!renderer.gl) throw new Error('WebGL unavailable');
    } catch {
      // No WebGL — the DOM layer renders the imagery as a plain CSS strip.
      setWebgl(false);
      setReady(true);
      return;
    }

    const gl = renderer.gl;
    // ogl only creates uniform handles for values declared up front — the rest
    // are lazily created on first use, which the draw loop must not rely on.
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uResolution: { value: [1, 1] },
        uCenter: { value: [0, 0] },
        uSize: { value: [1, 1] },
        uRadius: { value: 0 },
        uFocus: { value: 0 },
        uDim: { value: 0 },
        uIntro: { value: 0 },
        uTime: { value: 0 },
        uIndex: { value: 0 },
        uLiquid: { value: 0 },
        uGlass: { value: 0 },
        uLensStrength: { value: 1 },
        uImageAspect: { value: 1.5 },
        uCardAspect: { value: 1.5 },
        uTexture: { value: null },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    rendererRef.current = renderer;
    meshRef.current = mesh;

    return () => {
      // ogl has no explicit dispose — releasing the context frees the GPU resources.
      const lose = gl.getExtension('WEBGL_lose_context');
      lose?.loseContext();
      rendererRef.current = null;
      meshRef.current = null;
    };
  }, []);

  /* ─── Textures ─── */
  useEffect(() => {
    if (!webgl || count === 0) return;
    let cancelled = false;

    focusRef.current = new Float32Array(count);
    imageAspectsRef.current = new Float32Array(count);

    Promise.all(items.map((item) => loadImage(item.url))).then((images) => {
      if (cancelled) return;
      const gl = rendererRef.current?.gl;
      if (!gl) return;

      // Drop references to any previous textures before uploading the new set.
      texturesRef.current = [];
      imageAspectsRef.current = new Float32Array(count);
      texturesRef.current = images.map((image, i) => {
        const source = image ?? createFallbackImage();
        const w = source.width || 1;
        const h = source.height || 1;
        imageAspectsRef.current[i] = w / h;
        return new Texture(gl, {
          image: source,
          generateMipmaps: false,
          minFilter: gl.LINEAR,
          magFilter: gl.LINEAR,
          wrapS: gl.CLAMP_TO_EDGE,
          wrapT: gl.CLAMP_TO_EDGE,
        });
      });
      setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [items, webgl, count]);

  /* ─── Size ─── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const resize = () => {
      const containerW = el.clientWidth;
      const containerH = el.clientHeight;
      if (containerW === 0 || containerH === 0) return;
      const cardH = containerH * cardHeight;
      const cardW = cardH * aspectRatio;
      metricsRef.current = {
        containerW,
        containerH,
        cardW,
        cardH,
        step: cardW + gap,
      };
      setCardSize({ w: cardW, h: cardH });
      rendererRef.current?.setSize(containerW, containerH);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    return () => observer.disconnect();
  }, [aspectRatio, cardHeight, gap]);

  /* ─── Pause drawing when offscreen ─── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* ─── Autoplay ─── */
  useEffect(() => {
    if (!autoplay || !ready || focusedIndex >= 0 || count === 0) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    autoplayRef.current = window.setInterval(() => {
      targetRef.current += 1;
      // Cards repeat infinitely, so re-basing keeps the numbers small.
      if (targetRef.current >= count && scrollRef.current > 0) {
        targetRef.current -= count;
        scrollRef.current -= count;
      }
    }, interval * 1000);
    return () => window.clearInterval(autoplayRef.current);
  }, [autoplay, ready, interval, focusedIndex, count]);

  /* ─── Wheel (opt-in) ─── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !captureWheel) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetRef.current += e.deltaY * 0.003;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [captureWheel]);

  /* ─── Interaction ─── */
  const setFocus = useCallback(
    (index: number) => {
      focusedRef.current = index;
      setFocusedIndex(index);
    },
    [],
  );

  const handleCardClick = useCallback(
    (index: number) => {
      if (!focusOnClick) return;
      if (focusedRef.current === index) {
        setFocus(-1);
      } else {
        targetRef.current = index;
        setFocus(index);
      }
    },
    [focusOnClick, setFocus],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        targetRef.current = Math.round(targetRef.current) - 1;
        setFocus(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        targetRef.current = Math.round(targetRef.current) + 1;
        setFocus(-1);
      } else if (e.key === 'Escape') {
        setFocus(-1);
      }
    },
    [setFocus],
  );

  /* ─── Render loop ─── */
  useEffect(() => {
    if (!ready || count === 0) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const introTarget = reduce || intro === 'none' ? 1 : 0;
    introRef.current = introTarget;
    scrollRef.current = targetRef.current;

    const frame = (now: number) => {
      rafRef.current = requestAnimationFrame(frame);

      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;
      const metrics = metricsRef.current;
      if (!metrics) return;

      const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
      scrollRef.current += (targetRef.current - scrollRef.current) * k;
      introRef.current += (1 - introRef.current) * (reduce ? 1 : 1 - Math.exp(-dt * 3.2));

      const focus = focusRef.current;
      const hasFocus = focusedRef.current >= 0 ? 1 : 0;
      dimRef.current += (hasFocus - dimRef.current) * k;
      if (Math.abs(hasFocus - dimRef.current) < 0.002) dimRef.current = hasFocus;
      for (let i = 0; i < count; i++) {
        const target = i === focusedRef.current ? 1 : 0;
        const next = focus[i] + (target - focus[i]) * k;
        focus[i] = Math.abs(target - next) < 0.002 ? target : next;
      }

      const nextDot = wrapIndex(Math.round(scrollRef.current), count);
      if (nextDot !== dotIndexRef.current) {
        dotIndexRef.current = nextDot;
        setDotIndex(nextDot);
      }

      const { containerW, containerH, cardW, cardH, step } = metrics;
      const dim = dimRef.current;
      const introY = (1 - introRef.current) * INTRO_OFFSET_PX;
      const cy = containerH / 2 + (intro === 'rise' ? introY : 0);

      /* DOM layer — accessible hit targets + captions */
      for (let i = 0; i < count; i++) {
        const el = buttonRefs.current[i];
        if (!el) continue;
        const f = focus[i];
        const scaleX = 1 + FOCUS_SCALE * f - squeeze * 0.15 * dim * (1 - f);
        const scaleY = 1 + FOCUS_SCALE * f - squeeze * 0.1 * dim * (1 - f);
        const x = containerW / 2 + loopedOffset(i, scrollRef.current, count) * step;
        el.style.transform =
          `translate(${(x - cardW / 2).toFixed(2)}px, ${(cy - cardH / 2).toFixed(2)}px) ` +
          `scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
        el.style.opacity = introRef.current.toFixed(3);
      }

      if (!visibleRef.current) return;

      /* WebGL layer */
      const renderer = rendererRef.current;
      const mesh = meshRef.current;
      if (!renderer || !mesh || !webgl) return;

      const gl = renderer.gl;
      const u = mesh.program.uniforms;
      const textures = texturesRef.current;
      const aspects = imageAspectsRef.current;
      const liquid = preset === 'liquid' && !reduce ? 1 : 0;

      gl.clear(gl.COLOR_BUFFER_BIT);

      for (let i = 0; i < count; i++) {
        const texture = textures[i];
        if (!texture) continue;

        const f = focus[i];
        const scaleX = 1 + FOCUS_SCALE * f - squeeze * 0.15 * dim * (1 - f);
        const scaleY = 1 + FOCUS_SCALE * f - squeeze * 0.1 * dim * (1 - f);
        const x = containerW / 2 + loopedOffset(i, scrollRef.current, count) * step;
        const w = cardW * scaleX;
        const h = cardH * scaleY;

        // Cull cards fully outside the viewport.
        if (x + w / 2 < -80 || x - w / 2 > containerW + 80) continue;

        u.uResolution.value = [containerW, containerH];
        u.uCenter.value = [x, containerH - cy];
        u.uSize.value = [w, h];
        u.uRadius.value = radius * Math.min(scaleX, scaleY);
        u.uFocus.value = f;
        u.uDim.value = dim * (1 - f);
        u.uIntro.value = intro === 'fade' || intro === 'rise' ? introRef.current : 1;
        u.uTime.value = now / 1000;
        u.uIndex.value = i;
        u.uLiquid.value = liquid;
        u.uGlass.value = preset === 'glass' ? 1 : 0;
        u.uLensStrength.value = 1;
        u.uImageAspect.value = aspects[i] || aspectRatio;
        u.uCardAspect.value = w / h;
        u.uTexture.value = texture;

        renderer.render({ scene: mesh, clear: false });
      }
    };

    lastFrameRef.current = performance.now();
    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [ready, count, webgl, intro, preset, radius, squeeze, aspectRatio]);

  if (count === 0) return null;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#0A0A0D] ${className}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Featured showcase carousel"
      aria-roledescription="carousel"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* DOM layer: hit targets + captions (imagery when WebGL is unavailable) */}
      <div className="absolute inset-0">
        {items.map((item, i) => {
          const isFocused = focusedIndex === i;
          return (
            <button
              key={`${item.url}-${i}`}
              ref={(el) => {
                buttonRefs.current[i] = el;
              }}
              type="button"
              onClick={() => handleCardClick(i)}
              aria-label={item.title || `Slide ${i + 1}`}
              aria-pressed={isFocused}
              className="absolute left-0 top-0 cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F8FAFC]"
              style={{ width: `${cardSize.w}px`, height: `${cardSize.h}px`, opacity: 0 }}
            >
              {!webgl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="pointer-events-none block h-full w-full select-none border border-[#24242C] object-cover"
                  style={{ backgroundColor: '#141419' }}
                />
              )}

              {captions && (item.title || item.subtitle) && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-[#24242C] bg-[#0A0A0D]/85 px-4 py-3 text-left">
                  {item.title && (
                    <p className="font-archivo text-sm font-semibold tracking-[-0.02em] text-[#F8FAFC]">
                      {item.title}
                    </p>
                  )}
                  {item.subtitle && (
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Nav dots */}
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {items.map((item, i) => (
          <button
            key={`dot-${i}`}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={dotIndex === i ? 'true' : undefined}
            onClick={() => {
              targetRef.current = i;
              setFocus(-1);
            }}
            className={`h-1 border-0 p-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8FAFC] ${
              dotIndex === i ? 'w-6 bg-[#FF5722]' : 'w-3 bg-[#3A3A46] hover:bg-[#94A3B8]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
