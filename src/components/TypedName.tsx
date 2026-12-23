import { useEffect, useState } from 'react';

const REVEAL_MS = 220;

/** Reveals letters one by one, first to last, once on load. */
export function TypedName({ text }: { text: string }) {
  const letters = Array.from(text);
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion || count >= letters.length) return;

    const timer = window.setTimeout(() => setCount(count + 1), REVEAL_MS);
    return () => window.clearTimeout(timer);
  }, [count, letters.length, reducedMotion]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {letters.map((char, i) => (
          <span key={i} className={reducedMotion || i < count ? 'hero-name-letter' : 'hero-name-letter is-hidden'}>
            {char}
          </span>
        ))}
      </span>
    </>
  );
}
