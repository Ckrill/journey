// Utilities
import { validateFeedback } from '../../helpers/feedback';
// Types
import type { FeedbackArc, FeedbackPools } from '../../helpers/feedback';

// Data
import defaultFeedback from './default.json';
import generic from './generic.json';
// import bigEgo from './arcs/big-ego.json';
// import clones from './arcs/clones.json';
// import decommissioning from './arcs/decommissioning.json';
// import existential from './arcs/existential.json';
// import otherSubjects from './arcs/other-subjects.json';
// import performanceReview from './arcs/performance-review.json';
// import phoneHack from './arcs/phone-hack.json';
// import reward from './arcs/reward.json';
// import virusFirmware from './arcs/virus-firmware.json';

export const feedbackPools: FeedbackPools = generic;

// The ids are stored on habits (habits.feedback_arc), so don't rename them.
const feedbackArcs: Record<string, FeedbackArc> = {
  // 'big-ego': bigEgo,
  // clones,
  // decommissioning,
  // existential,
  // 'other-subjects': otherSubjects,
  // 'performance-review': performanceReview,
  // 'phone-hack': phoneHack,
  // reward,
  // 'virus-firmware': virusFirmware,
};

/**
 * The released arcs, the only ones habits can be given. While none is
 * released, every habit gets the default feedback.
 */
export const feedbackArcIds = Object.keys(feedbackArcs);

/**
 * Friendly feedback with no story, for habits that don't follow an arc. It is
 * not a registered arc, so it is never picked or stored on a habit.
 */
export const defaultArc: FeedbackArc = defaultFeedback;

/**
 * Looks up a stored arc id.
 * @param id The id from the habit, or null if it has none yet.
 * @returns The arc, or undefined for a missing, unknown or unreleased id.
 */
export const getFeedbackArc = (id: null | string) =>
  id !== null && Object.hasOwn(feedbackArcs, id) ? feedbackArcs[id] : undefined;

if (import.meta.env.DEV) {
  const problems = validateFeedback(
    { ...feedbackArcs, default: defaultArc },
    feedbackPools,
  );
  if (problems.length > 0) {
    throw new Error(`Invalid feedback data:\n${problems.join('\n')}`);
  }
}
