import { PREREQ_TOPICS } from './prereqTopics.js';

export const BEFORE_TALLY_TOPICS = PREREQ_TOPICS;

export function getBeforeTallyTopic(topicId) {
  let idx = PREREQ_TOPICS.findIndex(t => t.id === topicId);
  if (idx === -1) idx = 0;

  return {
    current: PREREQ_TOPICS[idx],
    prev: idx > 0 ? PREREQ_TOPICS[idx - 1] : null,
    next: idx < PREREQ_TOPICS.length - 1 ? PREREQ_TOPICS[idx + 1] : null,
    totalCount: PREREQ_TOPICS.length
  };
}
