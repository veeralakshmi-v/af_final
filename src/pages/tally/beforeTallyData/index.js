import { PREREQ_TOPICS } from './prereqTopics.js';

const DAY1_COUNT = 5;

export const BEFORE_TALLY_TOPICS = PREREQ_TOPICS.map((topic, index) => {
  const isDay1 = index < DAY1_COUNT;
  return {
    ...topic,
    prereqDay: isDay1 ? 1 : 2,
    dayModuleId: isDay1 ? 'before_tally_day1' : 'before_tally_day2',
    dayTitle: isDay1 ? 'Day 1: Accounting Basics & Rules' : 'Day 2: Books, Reports & GST',
    dayTopicNumber: isDay1 ? index + 1 : index - DAY1_COUNT + 1
  };
});

export const BEFORE_TALLY_DAY1_TOPICS = BEFORE_TALLY_TOPICS.filter((t) => t.prereqDay === 1);
export const BEFORE_TALLY_DAY2_TOPICS = BEFORE_TALLY_TOPICS.filter((t) => t.prereqDay === 2);

export function getBeforeTallyTopic(topicId, moduleId) {
  let idx = BEFORE_TALLY_TOPICS.findIndex((t) => t.id === topicId);
  if (idx === -1) {
    idx = moduleId === 'before_tally_day2' ? DAY1_COUNT : 0;
  }

  const current = BEFORE_TALLY_TOPICS[idx];
  const dayTopics = current.prereqDay === 1 ? BEFORE_TALLY_DAY1_TOPICS : BEFORE_TALLY_DAY2_TOPICS;

  return {
    current,
    prev: idx > 0 ? BEFORE_TALLY_TOPICS[idx - 1] : null,
    next: idx < BEFORE_TALLY_TOPICS.length - 1 ? BEFORE_TALLY_TOPICS[idx + 1] : null,
    totalCount: BEFORE_TALLY_TOPICS.length,
    dayTopics,
    dayTotalCount: dayTopics.length
  };
}
