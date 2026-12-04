import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Play, CheckCircle, HelpCircle, ArrowLeft, ArrowRight,
  ChevronDown, ChevronRight, Sparkles, Check, Lightbulb, Store,
  ClipboardCheck, Award, RotateCcw, List, Eye, Bot, Layers, BookmarkCheck
} from 'lucide-react';
import {
  BEFORE_TALLY_MODULES,
  BEFORE_TALLY_LESSONS_FLAT,
  getBeforeTallyLesson
} from './beforeTallyData';
import BeforeTallyVisuals from './BeforeTallyVisuals';

export default function BeforeTallyModule({
  moduleId,
  lessonId,
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session
}) {
  const { current: lesson, prev: prevLesson, next: nextLesson, totalCount } = getBeforeTallyLesson(moduleId, lessonId);

  // Save last visited lesson for "Resume Learning"
  useEffect(() => {
    if (lesson?.moduleId && lesson?.id) {
      try {
        localStorage.setItem('before_tally_last_lesson', JSON.stringify({
          moduleId: lesson.moduleId,
          tabId: lesson.id,
          title: lesson.title
        }));
      } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson?.moduleId, lesson?.id]);

  // Content view tab: 'all' | 'reading' | 'walkthrough' | 'practice' | 'quiz'
  const [contentMode, setContentMode] = useState('all');

  // Expandable module syllabus map panel inside the page
  const [showModuleExplorer, setShowModuleExplorer] = useState(false);
  const [expandedModules, setExpandedModules] = useState({ [lesson.moduleId]: true });

  // Interactive visual walkthrough step index
  const [walkStepIdx, setWalkStepIdx] = useState(0);

  // Interactive Practice Exercise state
  const [practiceNotes, setPracticeNotes] = useState('');
  const [revealedSolutions, setRevealedSolutions] = useState({});

  // Interactive Quiz state
  const [quizSelected, setQuizSelected] = useState({});
  const [quizChecked, setQuizChecked] = useState({});

  // Local fallback completions for non-student / offline preview
  const [localFallbackDone, setLocalFallbackDone] = useState(() => {
    try {
      const raw = localStorage.getItem('before_tally_local_completed');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  // Reset per-lesson UI states when lesson changes
  useEffect(() => {
    setWalkStepIdx(0);
    setPracticeNotes('');
    setRevealedSolutions({});
    setQuizSelected({});
    setQuizChecked({});
    setExpandedModules(prev => ({ ...prev, [lesson.moduleId]: true }));
  }, [lesson.id, lesson.moduleId]);

  const checkLessonDone = (mId, lId) => {
    const fullKey = `tally_prime:${mId}:${lId}`;
    const midKey = `${mId}:${lId}`;
    return (
      completedLessons.includes(fullKey) ||
      completedLessons.includes(midKey) ||
      completedLessons.includes(lId) ||
      completedLessons.some(c => typeof c === 'string' && c.endsWith(`:${lId}`)) ||
      localFallbackDone.includes(lId)
    );
  };

  const isCurrentCompleted = checkLessonDone(lesson.moduleId, lesson.id);

  const handleToggleCompleted = async () => {
    const nextState = !isCurrentCompleted;
    const lessonKey = `tally_prime:${lesson.moduleId}:${lesson.id}`;

    // Always update local fallback so staff preview & offline states feel instant
    setLocalFallbackDone(prev => {
      const updated = nextState
        ? Array.from(new Set([...prev, lesson.id]))
        : prev.filter(id => id !== lesson.id);
      try { localStorage.setItem('before_tally_local_completed', JSON.stringify(updated)); } catch (e) {}
      return updated;
    });

    if (typeof onToggleComplete === 'function') {
      await onToggleComplete(lessonKey, nextState);
    }
  };

  // Before Tally Progress Percentage (out of 70 lessons)
  const completedCount = BEFORE_TALLY_LESSONS_FLAT.filter(l => checkLessonDone(l.moduleId, l.id)).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Resume Learning Target: first incomplete Before Tally lesson (if not currently on it)
  const firstIncompleteLesson = BEFORE_TALLY_LESSONS_FLAT.find(l => !checkLessonDone(l.moduleId, l.id)) || BEFORE_TALLY_LESSONS_FLAT[0];

  const handleSelectOption = (qIdx, optIdx) => {
    if (quizChecked[qIdx]) return;
    setQuizSelected(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheckQuestion = (qIdx) => {
    if (quizSelected[qIdx] !== undefined) {
      setQuizChecked(prev => ({ ...prev, [qIdx]: true }));
    }
  };

  const handleCheckAllQuiz = () => {
    const nextChecked = {};
    (lesson.quiz || []).forEach((_, idx) => {
      if (quizSelected[idx] !== undefined) nextChecked[idx] = true;
    });
    setQuizChecked(nextChecked);
  };

  const handleResetQuiz = () => {
    setQuizSelected({});
    setQuizChecked({});
  };

  const checkedCount = Object.keys(quizChecked).length;
  const totalQuizCount = (lesson.quiz || []).length;
  const quizScore = (lesson.quiz || []).reduce((acc, q, idx) => (
    quizChecked[idx] && quizSelected[idx] === q.ans ? acc + 1 : acc
  ), 0);

  const walkthroughSteps = lesson.visualWalkthrough || [];
  const activeWalkStep = walkthroughSteps[walkStepIdx] || walkthroughSteps[0];

  const toggleModuleExpand = (mId) => {
    setExpandedModules(prev => ({ ...prev, [mId]: !prev[mId] }));
  };

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', width: '100%', paddingBottom: '4rem' }}>

      {/* TOP SECTION HEADER: Before Tally – Accounting Fundamentals */}
      <div style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 55%, #0f766e 100%)',
        borderRadius: '18px',
        padding: '1.75rem',
        color: '#ffffff',
        marginBottom: '1.5rem',
        boxShadow: '0 10px 25px rgba(5, 150, 105, 0.18)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
              <span style={{
                background: 'rgba(255,255,255,0.18)',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.03em'
              }}>
                📘 BEFORE TALLY – ACCOUNTING FUNDAMENTALS
              </span>
              <span style={{
                background: 'rgba(255,255,255,0.14)',
                padding: '4px 10px',
                borderRadius: '20px',
                fontSize: '0.76rem',
                fontWeight: 700
              }}>
                Lesson {lesson.globalIndex} of {totalCount}
              </span>
              {isCurrentCompleted && (
                <span style={{
                  background: '#dcfce7',
                  color: '#065f46',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <CheckCircle size={13} /> Completed
                </span>
              )}
            </div>

            <div style={{ fontSize: '0.88rem', color: '#d1fae5', fontWeight: 700, marginBottom: '0.25rem' }}>
              {lesson.moduleTitle} • Lesson {lesson.lessonNumber}
            </div>
            <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 900, lineHeight: 1.25 }}>
              {lesson.title}
            </h1>
            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', fontSize: '0.82rem', color: '#ecfdf5' }}>
              <span>📖 Reading Material</span>
              <span>•</span>
              <span>🎬 Visual Walkthrough</span>
              <span>•</span>
              <span>✍️ Practice Activity</span>
              <span>•</span>
              <span>📝 5-Question Quiz</span>
            </div>
          </div>

          {/* Right: Progress Card & Quick Actions */}
          <div style={{
            background: 'rgba(255,255,255,0.13)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: '14px',
            padding: '1rem 1.15rem',
            minWidth: '240px',
            flex: '0 1 280px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', fontSize: '0.84rem', fontWeight: 700 }}>
              <span>Fundamentals Progress</span>
              <span style={{ color: '#a7f3d0', fontWeight: 900 }}>{progressPercent}%</span>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.22)', height: '8px', borderRadius: '6px', overflow: 'hidden', marginBottom: '0.5rem' }}>
              <div style={{ background: '#6ee7b7', width: `${progressPercent}%`, height: '100%', transition: 'width 0.3s ease' }} />
            </div>
            <div style={{ fontSize: '0.78rem', color: '#d1fae5', marginBottom: '0.75rem' }}>
              {completedCount} / {totalCount} lessons completed
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowModuleExplorer(v => !v)}
                style={{
                  flex: 1,
                  background: '#ffffff',
                  color: '#065f46',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px'
                }}
              >
                <List size={14} /> {showModuleExplorer ? 'Hide Syllabus' : 'All 11 Modules'}
              </button>

              {firstIncompleteLesson && firstIncompleteLesson.id !== lesson.id && (
                <button
                  type="button"
                  onClick={() => onNavigate(firstIncompleteLesson.moduleId, firstIncompleteLesson.id)}
                  style={{
                    flex: 1,
                    background: '#10b981',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '6px 10px',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  <BookmarkCheck size={14} /> Resume
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* EXPANDABLE MODULE-WISE NAVIGATION PANEL (11 Modules × 70 Lessons) */}
      <AnimatePresence>
        {showModuleExplorer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
          >
            <div style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '16px',
              padding: '1.25rem',
              boxShadow: '0 8px 20px rgba(15,23,42,0.06)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                    Before Tally – Accounting Fundamentals (All 11 Modules)
                  </h3>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                    Expand any module below to jump directly to a lesson or check completion status.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('tally_prime_module1', 'overview')}
                  style={{
                    background: '#eff6ff',
                    color: '#1d4ed8',
                    border: '1px solid #bfdbfe',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Jump to Tally Prime Day 1 →
                </button>
              </div>

              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {BEFORE_TALLY_MODULES.map((mod) => {
                  const isOpen = !!expandedModules[mod.id];
                  const modDone = mod.lessons.filter(l => checkLessonDone(mod.id, l.id)).length;
                  const isModActive = mod.id === lesson.moduleId;
                  return (
                    <div key={mod.id} style={{
                      border: isModActive ? '1.5px solid #059669' : '1px solid #e2e8f0',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      background: '#f8fafc'
                    }}>
                      <div
                        onClick={() => toggleModuleExpand(mod.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.75rem 1rem',
                          cursor: 'pointer',
                          background: isModActive ? '#ecfdf5' : '#ffffff',
                          gap: '10px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.92rem', color: '#0f172a' }}>
                          {isOpen ? <ChevronDown size={17} color="#059669" /> : <ChevronRight size={17} color="#64748b" />}
                          <span>{mod.title}</span>
                        </div>
                        <span style={{
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          padding: '3px 10px',
                          borderRadius: '14px',
                          background: modDone === mod.lessons.length ? '#dcfce7' : '#e2e8f0',
                          color: modDone === mod.lessons.length ? '#065f46' : '#475569',
                          whiteSpace: 'nowrap'
                        }}>
                          {modDone}/{mod.lessons.length} Done
                        </span>
                      </div>

                      {isOpen && (
                        <div style={{ padding: '0.5rem 0.85rem 0.85rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '0.5rem' }}>
                          {mod.lessons.map((l) => {
                            const done = checkLessonDone(mod.id, l.id);
                            const active = l.id === lesson.id;
                            return (
                              <button
                                key={l.id}
                                type="button"
                                onClick={() => {
                                  onNavigate(mod.id, l.id);
                                  setShowModuleExplorer(false);
                                }}
                                style={{
                                  textAlign: 'left',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '8px',
                                  padding: '0.55rem 0.75rem',
                                  borderRadius: '8px',
                                  border: active ? '1.5px solid #059669' : '1px solid #e2e8f0',
                                  background: active ? '#d1fae5' : '#ffffff',
                                  color: active ? '#065f46' : '#334155',
                                  fontWeight: active ? 800 : 600,
                                  fontSize: '0.83rem',
                                  cursor: 'pointer'
                                }}
                              >
                                <span>{l.lessonNumber}. {l.title}</span>
                                {done && <CheckCircle size={15} color="#10b981" fill="#ecfdf5" style={{ flexShrink: 0 }} />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESOURCE TYPE FILTER BAR (Clearly distinguishes Reading, Visual Walkthrough, Practice, Quiz) */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
        marginBottom: '1.5rem',
        background: '#ffffff',
        padding: '0.75rem 1rem',
        borderRadius: '14px',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: '📚 Full Lesson', color: '#0f172a' },
            { id: 'reading', label: '📖 Reading Material', color: '#2563eb' },
            { id: 'walkthrough', label: '🎬 Visual Guide', color: '#7c3aed' },
            { id: 'practice', label: '✍️ Practice Activity', color: '#d97706' },
            { id: 'quiz', label: `📝 Quiz (${totalQuizCount} Qs)`, color: '#059669' }
          ].map(tab => {
            const isAct = contentMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setContentMode(tab.id)}
                style={{
                  border: isAct ? `1.5px solid ${tab.color}` : '1px solid #e2e8f0',
                  background: isAct ? tab.color : '#f8fafc',
                  color: isAct ? '#ffffff' : '#334155',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '0.83rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => openAITutor && openAITutor(`Explain "${lesson.title}" from ${lesson.moduleTitle} using simple Indian shop examples in ₹.`)}
          style={{
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            color: '#1d4ed8',
            borderRadius: '10px',
            padding: '6px 12px',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Bot size={15} /> Ask AI Tutor
        </button>
      </div>

      {/* SECTION 1: READING MATERIAL */}
      {(contentMode === 'all' || contentMode === 'reading') && (
        <div>
          {/* Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{
              background: '#dbeafe',
              color: '#1e40af',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              📖 Reading Material &amp; Concept Notes
            </span>
          </div>

          {/* Simple Definition Card */}
          <div style={{
            background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)',
            borderLeft: '5px solid #059669',
            borderRadius: '14px',
            padding: '1.35rem 1.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 2px 8px rgba(5, 150, 105, 0.06)'
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#047857', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
              Simple Definition
            </div>
            <p style={{ margin: 0, fontSize: '1.06rem', fontWeight: 700, color: '#064e3b', lineHeight: 1.6 }}>
              {lesson.definition}
            </p>
          </div>

          {/* Beginner-Friendly Explanation */}
          <div style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '1.5rem',
            marginBottom: '1.75rem',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)'
          }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={20} color="#2563eb" /> Beginner-Friendly Explanation
            </h3>
            <div style={{ display: 'grid', gap: '0.9rem', color: '#334155', fontSize: '0.98rem', lineHeight: 1.75 }}>
              {(lesson.explanation || []).map((para, i) => (
                <p key={i} style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{para}</p>
              ))}
            </div>
          </div>

          {/* Visual Diagram / Table */}
          {lesson.diagram && <BeforeTallyVisuals diagram={lesson.diagram} />}

          {/* Minimum 2 Practical Examples */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={20} color="#7c3aed" /> Practical Examples (in ₹)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
              {(lesson.examples || []).map((ex, idx) => (
                <div key={idx} style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderTop: `4px solid ${idx === 0 ? '#2563eb' : '#7c3aed'}`,
                  borderRadius: '14px',
                  padding: '1.25rem',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
                }}>
                  <h4 style={{ margin: '0 0 0.55rem 0', fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>
                    {ex.title}
                  </h4>
                  <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                    {ex.scenario}
                  </p>
                  <div style={{ background: '#f8fafc', borderRadius: '10px', padding: '0.85rem', border: '1px solid #e2e8f0', marginBottom: '0.75rem' }}>
                    {(ex.breakdown || []).map((line, lIdx) => (
                      <div key={lIdx} style={{ fontSize: '0.86rem', color: '#1e293b', lineHeight: 1.6, marginBottom: '3px', fontWeight: 500 }}>
                        • {line}
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#047857', background: '#ecfdf5', padding: '0.55rem 0.75rem', borderRadius: '8px' }}>
                    💡 Takeaway: {ex.result}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-World Continuous Computer Shop Business Scenario */}
          {lesson.businessScenario && (
            <div style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
              border: '1px solid #fcd34d',
              borderRadius: '16px',
              padding: '1.5rem',
              marginBottom: '1.75rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.6rem', color: '#92400e', fontWeight: 800, fontSize: '1.05rem' }}>
                <Store size={20} color="#d97706" /> Real-World Business Scenario: {lesson.businessScenario.shopName}
              </div>
              <p style={{ margin: '0 0 0.85rem 0', color: '#78350f', fontSize: '0.95rem', lineHeight: 1.7 }}>
                {lesson.businessScenario.story}
              </p>
              <div style={{
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid #f59e0b',
                borderRadius: '10px',
                padding: '0.65rem 0.9rem',
                fontSize: '0.88rem',
                fontWeight: 800,
                color: '#92400e'
              }}>
                ⭐ Shop Lesson: {lesson.businessScenario.takeaway}
              </div>
            </div>
          )}

          {/* Important Points to Remember */}
          <div style={{
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '16px',
            padding: '1.4rem',
            marginBottom: '1.75rem'
          }}>
            <h3 style={{ margin: '0 0 0.85rem 0', fontSize: '1.08rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lightbulb size={19} color="#eab308" /> Important Points to Remember
            </h3>
            <div style={{ display: 'grid', gap: '0.55rem' }}>
              {(lesson.keyPoints || []).map((pt, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem', color: '#1e293b', lineHeight: 1.55 }}>
                  <Check size={17} color="#059669" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: VISUAL CONCEPT WALKTHROUGH (Guided Conceptual Lesson) */}
      {(contentMode === 'all' || contentMode === 'walkthrough') && walkthroughSteps.length > 0 && (
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{
              background: '#ede9fe',
              color: '#5b21b6',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              🎬 Visual Concept Walkthrough (Interactive Lesson Guide)
            </span>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
            borderRadius: '18px',
            padding: '1.6rem',
            color: '#ffffff',
            boxShadow: '0 8px 20px rgba(49, 46, 129, 0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.05rem' }}>
                <Play size={18} color="#a5b4fc" fill="#a5b4fc" />
                Step-by-Step Storyboard: {lesson.title}
              </div>
              <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.15)', padding: '3px 10px', borderRadius: '12px', fontWeight: 700 }}>
                Frame {walkStepIdx + 1} of {walkthroughSteps.length}
              </span>
            </div>

            {/* Step Selector Pills */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {walkthroughSteps.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setWalkStepIdx(idx)}
                  style={{
                    background: idx === walkStepIdx ? '#ffffff' : 'rgba(255,255,255,0.12)',
                    color: idx === walkStepIdx ? '#1e1b4b' : '#e0e7ff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {st.step}
                </button>
              ))}
            </div>

            {/* Active Walkthrough Frame */}
            {activeWalkStep && (
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '14px',
                padding: '1.25rem',
                marginBottom: '1rem'
              }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#a5b4fc', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  {activeWalkStep.step}
                </div>
                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
                  {activeWalkStep.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.96rem', color: '#e0e7ff', lineHeight: 1.65 }}>
                  {activeWalkStep.desc}
                </p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                disabled={walkStepIdx === 0}
                onClick={() => setWalkStepIdx(i => Math.max(0, i - 1))}
                style={{
                  background: walkStepIdx === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.18)',
                  color: walkStepIdx === 0 ? '#94a3b8' : '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 14px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: walkStepIdx === 0 ? 'not-allowed' : 'pointer'
                }}
              >
                ← Prev Frame
              </button>
              <button
                type="button"
                disabled={walkStepIdx === walkthroughSteps.length - 1}
                onClick={() => setWalkStepIdx(i => Math.min(walkthroughSteps.length - 1, i + 1))}
                style={{
                  background: walkStepIdx === walkthroughSteps.length - 1 ? 'rgba(255,255,255,0.06)' : '#10b981',
                  color: walkStepIdx === walkthroughSteps.length - 1 ? '#94a3b8' : '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 14px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: walkStepIdx === walkthroughSteps.length - 1 ? 'not-allowed' : 'pointer'
                }}
              >
                Next Frame →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: SHORT PRACTICE EXERCISE */}
      {(contentMode === 'all' || contentMode === 'practice') && lesson.practiceExercise && (
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{
              background: '#fef3c7',
              color: '#92400e',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              ✍️ Practice Exercise &amp; Activity
            </span>
          </div>

          <div style={{
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderTop: '4px solid #f59e0b',
            borderRadius: '16px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
          }}>
            <h3 style={{ margin: '0 0 0.45rem 0', fontSize: '1.12rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ClipboardCheck size={20} color="#d97706" /> {lesson.practiceExercise.title}
            </h3>
            <p style={{ margin: '0 0 1.15rem 0', fontSize: '0.92rem', color: '#475569' }}>
              {lesson.practiceExercise.prompt}
            </p>

            {/* Practice Questions with Reveal Toggle */}
            <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1rem' }}>
              {(lesson.practiceExercise.questions || []).map((pq, pIdx) => {
                const isShown = !!revealedSolutions[pIdx];
                return (
                  <div key={pIdx} style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '1rem'
                  }}>
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.94rem', marginBottom: '0.65rem' }}>
                      {pq.q}
                    </div>
                    <button
                      type="button"
                      onClick={() => setRevealedSolutions(prev => ({ ...prev, [pIdx]: !prev[pIdx] }))}
                      style={{
                        background: isShown ? '#e2e8f0' : '#f59e0b',
                        color: isShown ? '#334155' : '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '5px 12px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <Eye size={14} /> {isShown ? 'Hide Solution' : 'Reveal Worked Solution'}
                    </button>

                    {isShown && (
                      <div style={{
                        marginTop: '0.7rem',
                        background: '#ecfdf5',
                        border: '1px solid #a7f3d0',
                        borderRadius: '8px',
                        padding: '0.75rem',
                        color: '#065f46',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        lineHeight: 1.55
                      }}>
                        ✅ <strong>Solution:</strong> {pq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Optional Scratchpad */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#64748b', marginBottom: '0.35rem' }}>
                Your Rough Practice Pad (Optional — try writing your answer here before checking):
              </label>
              <textarea
                rows={2}
                value={practiceNotes}
                onChange={(e) => setPracticeNotes(e.target.value)}
                placeholder="Type your Debit / Credit or calculation notes here..."
                style={{
                  width: '100%',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  padding: '0.65rem 0.85rem',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: LESSON QUIZ (5 MULTIPLE-CHOICE QUESTIONS) */}
      {(contentMode === 'all' || contentMode === 'quiz') && Array.isArray(lesson.quiz) && (
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{
              background: '#d1fae5',
              color: '#065f46',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              📝 Knowledge-Check Quiz (5 Questions)
            </span>
          </div>

          <div style={{
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderTop: '4px solid #059669',
            borderRadius: '16px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
          }}>
            {/* Quiz Header & Score Bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1.25rem',
              paddingBottom: '0.85rem',
              borderBottom: '1px solid #e2e8f0'
            }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={20} color="#059669" /> Lesson Quiz: {lesson.title}
                </h3>
                <p style={{ margin: '3px 0 0 0', fontSize: '0.86rem', color: '#64748b' }}>
                  Select your answer and click Check Answer (or Check All) to see score &amp; accounting explanations.
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <div style={{
                  background: '#ecfdf5',
                  border: '1.5px solid #86efac',
                  color: '#065f46',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  padding: '6px 14px',
                  borderRadius: '20px'
                }}>
                  Score: {quizScore} / {totalQuizCount} {checkedCount === totalQuizCount && quizScore >= 4 ? '🏆' : ''}
                </div>
                {Object.keys(quizSelected).length > 0 && checkedCount < totalQuizCount && (
                  <button
                    type="button"
                    onClick={handleCheckAllQuiz}
                    style={{
                      background: '#059669',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '7px 14px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Check All Selected
                  </button>
                )}
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    style={{
                      background: '#f1f5f9',
                      color: '#334155',
                      border: '1px solid #cbd5e1',
                      borderRadius: '10px',
                      padding: '7px 12px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <RotateCcw size={14} /> Retry Quiz
                  </button>
                )}
              </div>
            </div>

            {/* 5 MCQs */}
            <div style={{ display: 'grid', gap: '1.15rem' }}>
              {lesson.quiz.map((qItem, qIdx) => {
                const chosen = quizSelected[qIdx];
                const isSelected = chosen !== undefined;
                const isChecked = !!quizChecked[qIdx];
                const isCorrect = isChecked && chosen === qItem.ans;

                return (
                  <div key={qIdx} style={{
                    background: '#f8fafc',
                    border: isChecked ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444') : '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '1.15rem'
                  }}>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0f172a', marginBottom: '0.85rem' }}>
                      Q{qIdx + 1}. {qItem.q}
                    </div>

                    <div style={{ display: 'grid', gap: '0.55rem' }}>
                      {(qItem.opts || []).map((opt, optIdx) => {
                        const isThisChosen = chosen === optIdx;
                        const isThisCorrect = optIdx === qItem.ans;

                        let bg = '#ffffff';
                        let border = '1px solid #cbd5e1';
                        let color = '#1e293b';

                        if (isChecked) {
                          if (isThisCorrect) {
                            bg = '#f0fdf4';
                            border = '2px solid #16a34a';
                            color = '#14532d';
                          } else if (isThisChosen) {
                            bg = '#fef2f2';
                            border = '2px solid #dc2626';
                            color = '#7f1d1d';
                          }
                        } else if (isThisChosen) {
                          bg = '#eff6ff';
                          border = '2px solid #2563eb';
                          color = '#1e40af';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(qIdx, optIdx)}
                            style={{
                              textAlign: 'left',
                              background: bg,
                              border,
                              color,
                              borderRadius: '10px',
                              padding: '0.7rem 0.95rem',
                              fontSize: '0.9rem',
                              fontWeight: isThisChosen || (isChecked && isThisCorrect) ? 700 : 500,
                              cursor: isChecked ? 'default' : 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '10px'
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.78rem',
                                fontWeight: 800,
                                flexShrink: 0,
                                background: isThisChosen ? (isChecked ? (isThisCorrect ? '#16a34a' : '#dc2626') : '#2563eb') : '#e2e8f0',
                                color: isThisChosen ? '#ffffff' : '#475569'
                              }}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </span>
                            {isChecked && isThisCorrect && <Check size={17} color="#16a34a" style={{ flexShrink: 0 }} />}
                          </button>
                        );
                      })}
                    </div>

                    {!isChecked && isSelected && (
                      <button
                        type="button"
                        onClick={() => handleCheckQuestion(qIdx)}
                        style={{
                          marginTop: '0.75rem',
                          background: '#059669',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '6px 14px',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        Check Answer
                      </button>
                    )}

                    {isChecked && (
                      <div style={{
                        marginTop: '0.85rem',
                        paddingTop: '0.75rem',
                        borderTop: '1px solid #e2e8f0'
                      }}>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem', color: isCorrect ? '#15803d' : '#dc2626', marginBottom: '0.35rem' }}>
                          {isCorrect
                            ? '✅ Correct Answer!'
                            : `❌ Incorrect. Correct Answer: Option ${String.fromCharCode(65 + qItem.ans)} (${qItem.opts[qItem.ans]})`}
                        </div>
                        <div style={{
                          background: '#f0fdf4',
                          border: '1px solid #bbf7d0',
                          borderRadius: '8px',
                          padding: '0.65rem 0.85rem',
                          fontSize: '0.86rem',
                          color: '#166534',
                          lineHeight: 1.5
                        }}>
                          💡 <strong>Explanation:</strong> {qItem.exp}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION & LESSON COMPLETION BAR */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '16px',
        padding: '1.15rem 1.35rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.85rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
      }}>
        <div>
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onNavigate(prevLesson.moduleId, prevLesson.id)}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                color: '#334155',
                borderRadius: '10px',
                padding: '0.65rem 1rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <ArrowLeft size={16} /> Previous: {prevLesson.title.length > 26 ? prevLesson.title.slice(0, 26) + '...' : prevLesson.title}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('dashboard', '')}
              style={{
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                color: '#334155',
                borderRadius: '10px',
                padding: '0.65rem 1rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <ArrowLeft size={16} /> Dashboard
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleToggleCompleted}
            style={{
              background: isCurrentCompleted ? '#d1fae5' : '#ffffff',
              border: `1.5px solid ${isCurrentCompleted ? '#10b981' : '#94a3b8'}`,
              color: isCurrentCompleted ? '#065f46' : '#0f172a',
              borderRadius: '10px',
              padding: '0.65rem 1.15rem',
              fontSize: '0.9rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <CheckCircle size={17} color={isCurrentCompleted ? '#10b981' : '#64748b'} />
            {isCurrentCompleted ? 'Completed ✓' : 'Mark as Completed'}
          </button>

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onNavigate(nextLesson.moduleId, nextLesson.id)}
              style={{
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                border: 'none',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.65rem 1.2rem',
                fontSize: '0.9rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 10px rgba(5,150,105,0.2)'
              }}
            >
              Next Lesson <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('tally_prime_module1', 'overview')}
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                border: 'none',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.65rem 1.25rem',
                fontSize: '0.9rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 10px rgba(37,99,235,0.22)'
              }}
            >
              Start Tally Prime Day 1 <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
