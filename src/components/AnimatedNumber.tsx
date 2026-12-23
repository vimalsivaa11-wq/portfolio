import { useEffect, useMemo, useRef, useState } from 'react';

type ParsedValue = {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
  useIndianCommas: boolean;
  useCommas: boolean;
};

function parseDisplayValue(raw: string): ParsedValue | null {
  const match = raw.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const clean = numStr.replace(/,/g, '');
  const target = Number.parseFloat(clean);
  // A count-up to 1 would only flash "0" first, e.g. "Page 0"
  if (!Number.isFinite(target) || target === 1) return null;

  const dotIdx = clean.indexOf('.');
  const decimals = dotIdx >= 0 ? clean.length - dotIdx - 1 : 0;
  const useCommas = numStr.includes(',');
  const useIndianCommas = useCommas && (prefix.includes('₹') || /,\d{2},\d{3}/.test(numStr));

  return { prefix, target, decimals, suffix, useIndianCommas, useCommas };
}

function formatNumber(val: number, parsed: ParsedValue): string {
  if (parsed.useCommas) {
    return val.toLocaleString(parsed.useIndianCommas ? 'en-IN' : 'en-US', {
      minimumFractionDigits: parsed.decimals,
      maximumFractionDigits: parsed.decimals,
    });
  }
  return val.toFixed(parsed.decimals);
}

type Props = {
  value: string;
  duration?: number;
  className?: string;
};

export function AnimatedNumber({ value, duration = 1250, className }: Props) {
  const parsed = useMemo(() => parseDisplayValue(value), [value]);
  const spanRef = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    setDisplay(value);
    hasAnimated.current = false;
  }, [value]);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || !parsed || hasAnimated.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') return;

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        // Smooth ease-out cubic curve
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        setDisplay(`${parsed.prefix}${formatNumber(current, parsed)}${parsed.suffix}`);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          obs.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.2 },
    );

    obs.observe(el);

    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration, parsed, value]);

  return (
    <span ref={spanRef} className={className} aria-label={value}>
      {display}
    </span>
  );
}
