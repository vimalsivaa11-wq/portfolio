import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { POSTERS } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import type { LightboxItem } from './ImageLightbox';

/** Degrees between neighbouring posters on the ring. */
const STEP = 360 / POSTERS.length;
/** How long each poster rests at the front before the ring moves on, in seconds. */
const HOLD_SECONDS = 2.8;
const DRAG_DEGREES_PER_PX = 0.25;
const DRAG_THRESHOLD = 6;

type Props = {
  onZoom: (item: LightboxItem) => void;
  paused: boolean;
};

export function PosterStudio({ onZoom, paused }: Props) {
  const { ref: stageRef, inView } = useInView<HTMLDivElement>(0.3);
  const ringRef = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);

  // Animation values live in a ref so that a frame never re-renders React
  const spin = useRef({
    angle: 0,
    target: null as number | null,
    velocity: 0,
    hover: false,
    focus: false,
    dragging: false,
    moved: 0,
    lastX: 0,
    rested: 0,
    paused: false,
  });
  spin.current.paused = paused;

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = spin.current;

      if (!s.dragging) {
        if (s.target !== null) {
          // Ease towards the chosen poster, independent of frame rate
          s.angle += (s.target - s.angle) * (reducedMotion ? 1 : 1 - Math.exp(-6 * dt));
          if (Math.abs(s.target - s.angle) < 0.05) {
            s.angle = s.target;
            s.target = null;
            s.rested = 0;
          }
        } else if (Math.abs(s.velocity) > 12) {
          // Coast after a flick
          s.velocity *= Math.exp(-3 * dt);
          s.angle += s.velocity * dt;
        } else if (Math.abs(s.angle - Math.round(s.angle / STEP) * STEP) > 0.05) {
          // Settle so that one poster sits exactly in the centre
          s.velocity = 0;
          s.target = Math.round(s.angle / STEP) * STEP;
        } else if (!reducedMotion && !s.hover && !s.focus && !s.paused) {
          s.rested += dt;
          if (s.rested >= HOLD_SECONDS) s.target = (Math.round(s.angle / STEP) - 1) * STEP;
        }
      }

      ring.style.transform = `translateZ(calc(var(--radius) * -1)) rotateY(${s.angle}deg)`;
      const count = POSTERS.length;
      setFront(((Math.round(-s.angle / STEP) % count) + count) % count);
      frame = window.requestAnimationFrame(tick);
    };

    // Only animate while the carousel is on screen
    const observer = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [stageRef]);

  /** Turns the ring the short way round so that poster `index` faces the viewer. */
  const rotateTo = (index: number) => {
    const s = spin.current;
    const from = s.target ?? s.angle;
    const delta = ((((-index * STEP - from) % 360) + 540) % 360) - 180;
    s.target = from + delta;
    s.velocity = 0;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const s = spin.current;
    s.dragging = true;
    s.moved = 0;
    s.lastX = e.clientX;
    s.velocity = 0;
    s.target = null;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = spin.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.moved += Math.abs(dx);
    // Capture only once it is clearly a drag, so plain clicks still reach the posters
    if (s.moved > DRAG_THRESHOLD) e.currentTarget.setPointerCapture(e.pointerId);
    s.angle += dx * DRAG_DEGREES_PER_PX;
    s.velocity = dx * DRAG_DEGREES_PER_PX * 40;
  };

  const endDrag = () => {
    spin.current.dragging = false;
  };

  const select = (index: number) => {
    if (spin.current.moved > DRAG_THRESHOLD) return;
    if (index !== front) {
      rotateTo(index);
      return;
    }
    const poster = POSTERS[index];
    onZoom({ title: poster.brand, subtitle: poster.title, image: poster.full });
  };

  const current = POSTERS[front];

  return (
    <section id="posters" className="section poster-section" aria-labelledby="posters-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow poster-eyebrow">Poster Studio</span>
            <h2 id="posters-heading" className="section-title">
              Designs That <span className="hl">Stop the Scroll</span>.
            </h2>
            <p className="section-subtitle">
              Festive wishes, launch nights and expo invites I&apos;ve designed. Drag to spin, and tap
              the front poster to see it full size.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className={inView ? 'poster-stage is-in' : 'poster-stage'}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') spin.current.hover = true;
        }}
        onPointerLeave={() => {
          spin.current.hover = false;
          endDrag();
        }}
      >
        <div className="poster-ring" ref={ringRef}>
          {POSTERS.map((poster, i) => (
            <button
              key={poster.id}
              type="button"
              className={i === front ? 'poster-card is-front' : 'poster-card'}
              style={{ '--i': i, '--angle': `${i * STEP}deg` } as CSSProperties}
              onClick={() => select(i)}
              onFocus={(e) => {
                if (!e.currentTarget.matches(':focus-visible')) return;
                spin.current.focus = true;
                rotateTo(i);
              }}
              onBlur={() => {
                spin.current.focus = false;
              }}
              aria-label={`${poster.brand}: ${poster.title} poster`}
            >
              <img
                src={poster.thumb.src}
                width={poster.thumb.width}
                height={poster.thumb.height}
                alt=""
                draggable={false}
                decoding="async"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="poster-controls">
        <button type="button" className="poster-arrow" onClick={() => rotateTo(front - 1)} aria-label="Previous poster">
          <ChevronLeft size={22} strokeWidth={2.8} aria-hidden="true" />
        </button>
        <p className="poster-caption" key={current.id}>
          <strong>{current.brand}</strong>
          <span>{current.title}</span>
        </p>
        <button type="button" className="poster-arrow" onClick={() => rotateTo(front + 1)} aria-label="Next poster">
          <ChevronRight size={22} strokeWidth={2.8} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
