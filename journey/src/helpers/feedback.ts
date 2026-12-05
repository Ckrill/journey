interface FeedbackLine {
  heading: string;
  subtitle?: string;
}

type PoolEntry = FeedbackLine | string;

type ChapterEntry = (FeedbackLine & { chance?: number }) | string;

const expressions = [
  'calm',
  'glitchy',
  'menacing',
  'nervous',
  'startled',
] as const;

export type Expression = (typeof expressions)[number];

const isExpression = (value: string | undefined): value is Expression =>
  expressions.some((expression) => expression === value);

interface FeedbackChapter {
  // How the ARC icon looks and behaves in this chapter. Defaults to `calm`. A
  // string rather than `Expression`, since JSON imports can't be narrowed.
  expression?: string;
  // Generic pool used when a message's `chance` roll fails or there are no messages.
  filler?: string;
  messages: ChapterEntry[];
  startWeek: number;
  // Default subtitle for the chapter's messages. May contain `{weeks}`.
  subtitle?: string;
}

/**
 * The messages one copy of ARC gives for a habit, as chapters sorted by
 * `startWeek`, the first one at week 0.
 */
export interface Arc {
  chapters: FeedbackChapter[];
  // The fixed name of this copy of ARC, such as "ARC-5129". It is the
  // same for every user.
  name: string;
}

export type FeedbackPools = Partial<Record<string, PoolEntry[]>>;

const random = () =>
  // eslint-disable-next-line sonarjs/pseudo-random
  Math.random();

export function pickRandom<T>(items: readonly [T, ...T[]]): T;
export function pickRandom<T>(items: readonly T[]): T | undefined;
export function pickRandom<T>(items: readonly T[]) {
  return items.at(Math.floor(random() * items.length));
}

export interface PickedFeedback extends FeedbackLine {
  expression?: Expression;
}

/**
 * Picks the line to show when a habit completes a week.
 * @param arc The arc to pick from, or the default feedback.
 * @param pools The generic pools that chapters borrow filler from.
 * @param completedWeeks The habit's completed weeks. Every `{weeks}` in a
 * heading or subtitle becomes this count, never the story week.
 * @param storyWeek The completed weeks since the arc started, which picks the
 * chapter. It is the same as `completedWeeks` for the default feedback.
 */
export const pickFeedback = (
  arc: Arc,
  pools: FeedbackPools,
  completedWeeks: number,
  storyWeek = completedWeeks,
): PickedFeedback => {
  const chapter = arc.chapters.findLast((item) => storyWeek >= item.startWeek);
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
  const fillWeeks = (text: string) =>
    text.replaceAll('{weeks}', String(completedWeeks));
  const subtitle = line.subtitle ?? chapter?.subtitle;

  return {
    expression: isExpression(chapter?.expression)
      ? chapter.expression
      : undefined,
    heading: fillWeeks(line.heading),
    subtitle: subtitle === undefined ? undefined : fillWeeks(subtitle),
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
  if (chapter.expression !== undefined && !isExpression(chapter.expression)) {
    problems.push(`${name}: unknown expression "${chapter.expression}"`);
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
  arcs: Record<string, Arc>,
  pools: FeedbackPools,
) => {
  const problems: string[] = [];
  const names = new Set<string>();

  for (const [id, { chapters, name }] of Object.entries(arcs)) {
    if (chapters[0]?.startWeek !== 0) {
      problems.push(`${id}: no chapter at week 0`);
    }
    if (names.has(name)) problems.push(`${id}: name "${name}" is used twice`);
    names.add(name);

    for (const [index, chapter] of chapters.entries()) {
      const where = `${id} week ${String(chapter.startWeek)}`;
      const previous = index > 0 ? chapters[index - 1] : undefined;
      problems.push(...chapterProblems(where, chapter, previous, pools));
    }
  }

  return problems;
};
