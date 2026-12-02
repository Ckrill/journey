export interface FeedbackLine {
  heading: string;
  subtitle?: string;
}

type PoolEntry = FeedbackLine | string;

type ChapterEntry = (FeedbackLine & { chance?: number }) | string;

interface FeedbackChapter {
  // Generic pool used when a message's `chance` roll fails or there are no messages.
  filler?: string;
  messages: ChapterEntry[];
  startWeek: number;
  // Default subtitle for the chapter's messages. May contain `{weeks}`.
  subtitle?: string;
}

/** A habit's story: chapters sorted by `startWeek`, the first one at week 0. */
export type FeedbackArc = FeedbackChapter[];

export type FeedbackPools = Partial<Record<string, PoolEntry[]>>;

const random = () =>
  // eslint-disable-next-line sonarjs/pseudo-random
  Math.random();

export function pickRandom<T>(items: readonly [T, ...T[]]): T;
export function pickRandom<T>(items: readonly T[]): T | undefined;
export function pickRandom<T>(items: readonly T[]) {
  return items.at(Math.floor(random() * items.length));
}

export const pickFeedback = (
  arc: FeedbackArc,
  pools: FeedbackPools,
  completedWeeks: number,
): FeedbackLine => {
  const chapter = arc.findLast((item) => completedWeeks >= item.startWeek);
  const message = pickRandom(chapter?.messages ?? []);
  const filler = chapter?.filler ? pools[chapter.filler] : undefined;

  // A message without `chance` is always shown. A failed roll swaps it for a filler.
  const swap =
    message === undefined ||
    (typeof message === 'object' &&
      message.chance !== undefined &&
      random() >= message.chance);
  const entry = (swap && filler ? pickRandom(filler) : undefined) ?? message;

  const line: FeedbackLine =
    typeof entry === 'string' ? { heading: entry } : (entry ?? { heading: '' });

  return {
    heading: line.heading,
    subtitle:
      line.subtitle ??
      chapter?.subtitle?.replace('{weeks}', String(completedWeeks)),
  };
};

/**
 * Picks the arc for a new habit, preferring arcs no other habit uses.
 * @param arcIds Every available arc id.
 * @param inUse Arc ids of the user's other habits.
 */
export const pickArc = (arcIds: string[], inUse: (null | string)[]) => {
  const free = arcIds.filter((id) => !inUse.includes(id));
  return pickRandom(free.length > 0 ? free : arcIds);
};

const chapterProblems = (
  name: string,
  chapter: FeedbackChapter,
  previous: FeedbackChapter | undefined,
  pools: FeedbackPools,
) => {
  const problems: string[] = [];

  if (previous && previous.startWeek >= chapter.startWeek) {
    problems.push(`${name}: chapters must be sorted by startWeek`);
  }
  if (chapter.filler && !pools[chapter.filler]) {
    problems.push(`${name}: unknown filler "${chapter.filler}"`);
  }
  if (chapter.messages.length === 0 && !chapter.filler) {
    problems.push(`${name}: no messages and no filler`);
  }

  return problems;
};

/**
 * Checks the arc data, which JSON imports can't type-check.
 * @returns A list of problems, empty when the data is fine.
 */
export const validateFeedback = (
  arcs: Record<string, FeedbackArc>,
  pools: FeedbackPools,
) => {
  const problems: string[] = [];

  for (const [id, arc] of Object.entries(arcs)) {
    if (arc[0]?.startWeek !== 0) problems.push(`${id}: no chapter at week 0`);

    for (const [index, chapter] of arc.entries()) {
      const name = `${id} week ${String(chapter.startWeek)}`;
      const previous = index > 0 ? arc[index - 1] : undefined;
      problems.push(...chapterProblems(name, chapter, previous, pools));
    }
  }

  return problems;
};
