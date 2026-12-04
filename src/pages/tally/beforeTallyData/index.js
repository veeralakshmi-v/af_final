import { MODULES_1_TO_3 } from './modules1to3.js';
import { MODULES_4_TO_6 } from './modules4to6.js';
import { MODULES_7_TO_9 } from './modules7to9.js';
import { MODULES_10_TO_11 } from './modules10to11.js';

export const BEFORE_TALLY_MODULES = [
  ...MODULES_1_TO_3,
  ...MODULES_4_TO_6,
  ...MODULES_7_TO_9,
  ...MODULES_10_TO_11
];

// Flat ordered list of all 70 lessons for easy Previous/Next navigation & progress calculation
export const BEFORE_TALLY_LESSONS_FLAT = BEFORE_TALLY_MODULES.flatMap((mod, modIdx) =>
  mod.lessons.map((lesson, lessonIdx) => ({
    ...lesson,
    moduleId: mod.id,
    moduleNumber: mod.moduleNumber,
    moduleTitle: mod.title,
    moduleDescription: mod.description,
    modIdx,
    lessonIdx,
    globalIndex: 0 // assigned right below
  }))
).map((item, idx) => ({ ...item, globalIndex: idx + 1 }));

export function getBeforeTallyLesson(moduleId, lessonId) {
  let idx = BEFORE_TALLY_LESSONS_FLAT.findIndex(
    l => l.id === lessonId || (l.moduleId === moduleId && l.id === lessonId)
  );
  if (idx === -1 && moduleId) {
    idx = BEFORE_TALLY_LESSONS_FLAT.findIndex(l => l.moduleId === moduleId);
  }
  if (idx === -1) idx = 0;

  const current = BEFORE_TALLY_LESSONS_FLAT[idx];
  const prev = idx > 0 ? BEFORE_TALLY_LESSONS_FLAT[idx - 1] : null;
  const next = idx < BEFORE_TALLY_LESSONS_FLAT.length - 1 ? BEFORE_TALLY_LESSONS_FLAT[idx + 1] : null;

  return { current, prev, next, totalCount: BEFORE_TALLY_LESSONS_FLAT.length };
}
