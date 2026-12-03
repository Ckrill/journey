// External
import { useEffect, useState } from 'react';

// Utilities
import { pickRandom } from '../helpers/feedback';

const GLYPHS = '0123456789ABCDEF#%&*+?'.split('');
const STEP = 50;

// Characters left of the cursor are revealed, the rest are noise.
const scramble = (text: string, progress: number) =>
  Array.from(text, (char, index) =>
    char === '-' || index < progress * text.length
      ? char
      : (pickRandom(GLYPHS) ?? char),
  ).join('');

/**
 * Types a text out as noise that settles into the real characters, left to right.
 * @param text The final text.
 * @param active Starts the effect when it turns true.
 * @param duration Milliseconds until the text is fully revealed.
 * @returns The text to show.
 */
export const useDecode = (text: string, active: boolean, duration: number) => {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!active) return;

    const start = performance.now();
    let last = -Infinity;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      if (now - last >= STEP || progress >= 1) {
        last = now;
        setShown(scramble(text, progress));
      }
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [active, duration, text]);

  return active ? shown : text;
};
