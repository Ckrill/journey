import type { CSSProperties } from 'react';

const segmenter = new Intl.Segmenter();
const whitespace = /\s+/;

const countCharacters = (text: string) => [...segmenter.segment(text)].length;

// The heading's font size is calculated in CSS from these two numbers.
export const getHeadingMetrics = (sentence: string) => {
  const longestWord = Math.max(
    ...sentence.split(whitespace).map(countCharacters),
  );

  return {
    '--chars-root': Math.sqrt(countCharacters(sentence)),
    '--longest-word': longestWord,
  } as CSSProperties;
};
