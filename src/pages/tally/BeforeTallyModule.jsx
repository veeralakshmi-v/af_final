import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, ArrowLeft, ArrowRight,
  Store, ClipboardCheck, Eye, List, BookmarkCheck, Languages
} from 'lucide-react';
import {
  BEFORE_TALLY_TOPICS,
  BEFORE_TALLY_DAY1_TOPICS,
  BEFORE_TALLY_DAY2_TOPICS,
  getBeforeTallyTopic
} from './beforeTallyData';
import BeforeTallyVisuals from './BeforeTallyVisuals';

const DEFAULT_DAY1_MODULE_ID = 'before_tally_day1';

export default function BeforeTallyModule({
  moduleId = DEFAULT_DAY1_MODULE_ID,
  lessonId,
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete
}) {
  const {
    current: topic,
    prev: prevTopic,
    next: nextTopic,
    totalCount,
    dayTopics,
    dayTotalCount
  } = getBeforeTallyTopic(lessonId, moduleId);

  const activeDayModuleId = topic.dayModuleId || moduleId || DEFAULT_DAY1_MODULE_ID;

  const [showTopicList, setShowTopicList] = useState(false);
  const [showTamil, setShowTamil] = useState(true);
  const [revealedPractice, setRevealedPractice] = useState({});

  const [localFallbackDone, setLocalFallbackDone] = useState(() => {
    try {
      const raw = localStorage.getItem('before_tally_local_completed');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    setRevealedPractice({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.id]);

  const checkTopicDone = (tId, tModuleId = activeDayModuleId) => {
    const fullKey = `tally_prime:${tModuleId}:${tId}`;
    const midKey = `${tModuleId}:${tId}`;
    const legacyFullKey = `tally_prime:before_tally_prereq:${tId}`;
    const legacyMidKey = `before_tally_prereq:${tId}`;
    return (
      completedLessons.includes(fullKey) ||
      completedLessons.includes(midKey) ||
      completedLessons.includes(legacyFullKey) ||
      completedLessons.includes(legacyMidKey) ||
      completedLessons.includes(tId) ||
      completedLessons.some(c => typeof c === 'string' && c.endsWith(`:${tId}`)) ||
      localFallbackDone.includes(tId)
    );
  };

  const isCurrentCompleted = checkTopicDone(topic.id, activeDayModuleId);
  const completedCount = BEFORE_TALLY_TOPICS.filter(t => checkTopicDone(t.id, t.dayModuleId)).length;
  const dayCompletedCount = dayTopics.filter(t => checkTopicDone(t.id, t.dayModuleId)).length;
  const progressPercent = dayTotalCount > 0 ? Math.round((dayCompletedCount / dayTotalCount) * 100) : 0;
  const firstIncompleteTopic = BEFORE_TALLY_TOPICS.find(t => !checkTopicDone(t.id, t.dayModuleId)) || BEFORE_TALLY_TOPICS[0];

  const handleToggleCompleted = async () => {
    const nextState = !isCurrentCompleted;
    const lessonKey = `tally_prime:${activeDayModuleId}:${topic.id}`;

    setLocalFallbackDone(prev => {
      const updated = nextState
        ? Array.from(new Set([...prev, topic.id]))
        : prev.filter(id => id !== topic.id);
      try { localStorage.setItem('before_tally_local_completed', JSON.stringify(updated)); } catch (e) {}
      return updated;
    });

    if (typeof onToggleComplete === 'function') {
      await onToggleComplete(lessonKey, nextState);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%', paddingBottom: '4rem' }}>

      {/* HEADER BANNER */}
      <div style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 60%, #0f766e 100%)',
        borderRadius: '18px',
        padding: '1.65rem',
        color: '#ffffff',
        marginBottom: '1.5rem',
        boxShadow: '0 10px 24px rgba(5, 150, 105, 0.16)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
              <span style={{
                background: 'rgba(255,255,255,0.2)',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '0.76rem',
                fontWeight: 800
              }}>
                📘 BEFORE TALLY – DAY {topic.prereqDay} CLASS (OF 2)
              </span>
              <span style={{
                background: 'rgba(255,255,255,0.14)',
                padding: '4px 10px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                Day {topic.prereqDay} • Topic {topic.dayTopicNumber} of {dayTotalCount}
              </span>
              {isCurrentCompleted && (
                <span style={{
                  background: '#dcfce7',
                  color: '#065f46',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <CheckCircle size={13} /> Done
                </span>
              )}
            </div>

            <h1 style={{ margin: '0 0 0.4rem 0', fontSize: '1.75rem', fontWeight: 900 }}>
              {topic.topicNumber}. {topic.title}
            </h1>
            {showTamil && topic.tamilTitle && (
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#a7f3d0', marginBottom: '0.4rem' }}>
                தமிழ்: {topic.tamilTitle}
              </div>
            )}
            <p style={{ margin: 0, fontSize: '0.95rem', color: '#ecfdf5', lineHeight: 1.55, maxWidth: '680px' }}>
              {topic.oneLineSummary}
            </p>
          </div>

          {/* Prerequisite Progress Box */}
          <div style={{
            background: 'rgba(255,255,255,0.14)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: '14px',
            padding: '0.95rem 1.1rem',
            minWidth: '230px',
            flex: '0 1 260px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.4rem' }}>
              <span>Day {topic.prereqDay} Progress</span>
              <span style={{ color: '#a7f3d0', fontWeight: 900 }}>{progressPercent}%</span>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.22)', height: '7px', borderRadius: '6px', overflow: 'hidden', marginBottom: '0.4rem' }}>
              <div style={{ background: '#6ee7b7', width: `${progressPercent}%`, height: '100%', transition: 'width 0.3s ease' }} />
            </div>
            <div style={{ fontSize: '0.76rem', color: '#d1fae5', marginBottom: '0.65rem' }}>
              Day {topic.prereqDay}: {dayCompletedCount}/{dayTotalCount} • Total: {completedCount}/{totalCount}
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowTopicList(v => !v)}
                style={{
                  flex: 1,
                  background: '#ffffff',
                  color: '#065f46',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  fontSize: '0.77rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px'
                }}
              >
                <List size={14} /> {showTopicList ? 'Hide Topics' : '2-Day Topics'}
              </button>

              {firstIncompleteTopic && firstIncompleteTopic.id !== topic.id && (
                <button
                  type="button"
                  onClick={() => onNavigate(firstIncompleteTopic.dayModuleId, firstIncompleteTopic.id)}
                  style={{
                    flex: 1,
                    background: '#10b981',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '6px 10px',
                    fontSize: '0.77rem',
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

      {/* EXPANDABLE 2-DAY TOPIC QUICK NAVIGATOR */}
      {showTopicList && (
        <div style={{
          background: '#ffffff',
          border: '1px solid #cbd5e1',
          borderRadius: '14px',
          padding: '1.15rem',
          marginBottom: '1.5rem',
          boxShadow: '0 6px 16px rgba(15,23,42,0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '8px' }}>
            <strong style={{ color: '#0f172a', fontSize: '0.96rem' }}>
              Before Tally Prerequisites — 2-Day Class Schedule (11 Topics)
            </strong>
            <button
              type="button"
              onClick={() => onNavigate('tally_prime_module1', 'overview')}
              style={{
                background: '#eff6ff',
                color: '#1d4ed8',
                border: '1px solid #bfdbfe',
                borderRadius: '8px',
                padding: '5px 11px',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Skip to Tally Prime Day 3 →
            </button>
          </div>

          {[
            { label: 'Day 1 Class — Accounting Basics & Golden Rules (Topics 1–5)', list: BEFORE_TALLY_DAY1_TOPICS },
            { label: 'Day 2 Class — Books, Statements & GST (Topics 6–11)', list: BEFORE_TALLY_DAY2_TOPICS }
          ].map((group, gIdx) => (
            <div key={group.label} style={{ marginTop: gIdx > 0 ? '1rem' : 0 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#065f46', marginBottom: '0.45rem', textTransform: 'uppercase' }}>
                {group.label}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(235px, 1fr))', gap: '0.5rem' }}>
                {group.list.map(t => {
                  const done = checkTopicDone(t.id, t.dayModuleId);
                  const act = t.id === topic.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        onNavigate(t.dayModuleId, t.id);
                        setShowTopicList(false);
                      }}
                      style={{
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        padding: '0.6rem 0.8rem',
                        borderRadius: '10px',
                        border: act ? '1.5px solid #059669' : '1px solid #e2e8f0',
                        background: act ? '#d1fae5' : '#f8fafc',
                        color: act ? '#065f46' : '#334155',
                        fontWeight: act ? 800 : 600,
                        fontSize: '0.84rem',
                        cursor: 'pointer'
                      }}
                    >
                      <span>{t.topicNumber}. {t.title}</span>
                      {done && <CheckCircle size={15} color="#10b981" style={{ flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAMIL TOGGLE SHORTCUT ROW */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
        <span style={{
          background: '#dbeafe',
          color: '#1e40af',
          fontSize: '0.76rem',
          fontWeight: 800,
          padding: '4px 12px',
          borderRadius: '20px',
          textTransform: 'uppercase'
        }}>
          📖 What is What — Quick Concept Breakdown
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowTamil((prev) => !prev)}
            style={{
              background: showTamil ? '#ecfdf5' : '#f8fafc',
              border: `1px solid ${showTamil ? '#6ee7b7' : '#cbd5e1'}`,
              color: showTamil ? '#065f46' : '#475569',
              borderRadius: '10px',
              padding: '5px 12px',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Languages size={15} /> தமிழ் Meanings: {showTamil ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* CONCISE "WHAT IS WHAT" CARDS */}
      <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.65rem' }}>
        {(topic.whatIsWhat || []).map((item, idx) => (
          <div key={idx} style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderLeft: '4px solid #059669',
            borderRadius: '14px',
            padding: '1.1rem 1.25rem',
            boxShadow: '0 2px 8px rgba(15,23,42,0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0f172a' }}>
                {item.term}
              </span>
              {showTamil && item.tamilTerm && (
                <span style={{
                  background: '#fef3c7',
                  color: '#92400e',
                  border: '1px solid #fde68a',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '2px 9px',
                  borderRadius: '999px'
                }}>
                  {item.tamilTerm}
                </span>
              )}
            </div>
            <p style={{ margin: '0 0 0.55rem 0', fontSize: '0.94rem', color: '#334155', lineHeight: 1.6 }}>
              {item.meaning}
            </p>
            {showTamil && item.tamilMeaning && (
              <div style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: '8px',
                padding: '0.45rem 0.75rem',
                fontSize: '0.86rem',
                color: '#78350f',
                fontWeight: 600,
                lineHeight: 1.55,
                marginBottom: '0.55rem'
              }}>
                <strong>தமிழ் விளக்கம்:</strong> {item.tamilMeaning}
              </div>
            )}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '0.5rem 0.75rem',
              fontSize: '0.86rem',
              color: '#065f46',
              fontWeight: 600
            }}>
              💡 <strong>Example:</strong> {item.example}
            </div>
          </div>
        ))}
      </div>

      {/* VISUAL ILLUSTRATION / QUICK TABLE */}
      {topic.diagram && <BeforeTallyVisuals diagram={topic.diagram} />}

      {/* CONTINUOUS COMPUTER SHOP STORY */}
      {topic.shopStory && (
        <div style={{
          background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          border: '1px solid #fcd34d',
          borderRadius: '14px',
          padding: '1.2rem 1.35rem',
          marginBottom: '1.65rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: '#92400e', fontSize: '0.96rem', marginBottom: '0.4rem' }}>
            <Store size={18} color="#d97706" /> Alpha Fly Computer Education (Shop Scenario)
          </div>
          <p style={{ margin: 0, color: '#78350f', fontSize: '0.92rem', lineHeight: 1.65 }}>
            {topic.shopStory}
          </p>
        </div>
      )}

      {/* PRACTICAL EXAMPLE SUMS (SOLVED STEP-BY-STEP) */}
      {Array.isArray(topic.workedExamples) && topic.workedExamples.length > 0 && (
        <div style={{
          background: '#ffffff',
          border: '1px solid #cbd5e1',
          borderTop: '4px solid #2563eb',
          borderRadius: '14px',
          padding: '1.25rem',
          marginBottom: '1.65rem',
          boxShadow: '0 4px 12px rgba(15,23,42,0.03)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.9rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🧮 Practical Example Sums ({topic.workedExamples.length} Solved Sums)
            </h3>
            <span style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              Step-by-Step Worked Examples
            </span>
          </div>
          <div style={{ display: 'grid', gap: '0.9rem' }}>
            {topic.workedExamples.map((sum, sIdx) => (
              <div key={sIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.15rem' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1e40af', marginBottom: '0.35rem' }}>
                  {sum.title}
                </div>
                <p style={{ margin: '0 0 0.65rem 0', fontSize: '0.9rem', color: '#0f172a', fontWeight: 600, lineHeight: 1.55 }}>
                  <strong>Question:</strong> {sum.problem}
                </p>
                <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.65rem 0.85rem', marginBottom: '0.6rem' }}>
                  {(sum.steps || []).map((stepLine, stIdx) => (
                    <div key={stIdx} style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.55, marginBottom: stIdx < sum.steps.length - 1 ? '0.3rem' : 0 }}>
                      • {stepLine}
                    </div>
                  ))}
                </div>
                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.5rem 0.8rem', fontSize: '0.88rem', color: '#065f46', fontWeight: 800 }}>
                  ✅ Answer: {sum.answer}
                </div>
                {showTamil && sum.tamilNote && (
                  <div style={{ marginTop: '0.5rem', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px', padding: '0.45rem 0.75rem', fontSize: '0.84rem', color: '#78350f', fontWeight: 600 }}>
                    <strong>தமிழ் குறிப்பு:</strong> {sum.tamilNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QUICK PRACTICE SUMS */}
      {Array.isArray(topic.quickPractice) && topic.quickPractice.length > 0 && (
        <div style={{
          background: '#ffffff',
          border: '1px solid #cbd5e1',
          borderTop: '4px solid #f59e0b',
          borderRadius: '14px',
          padding: '1.25rem',
          marginBottom: '1.65rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.85rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ClipboardCheck size={19} color="#d97706" /> ✍️ Try Yourself — Practice Sums ({topic.quickPractice.length} Questions)
            </h3>
            <button
              type="button"
              onClick={() => {
                const allShown = topic.quickPractice.every((_, idx) => revealedPractice[idx]);
                if (allShown) {
                  setRevealedPractice({});
                } else {
                  const next = {};
                  topic.quickPractice.forEach((_, idx) => { next[idx] = true; });
                  setRevealedPractice(next);
                }
              }}
              style={{
                background: '#fffbeb',
                color: '#92400e',
                border: '1px solid #fcd34d',
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              {topic.quickPractice.every((_, idx) => revealedPractice[idx]) ? 'Hide All Answers' : 'Show All Answers'}
            </button>
          </div>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {topic.quickPractice.map((pq, pIdx) => {
              const shown = !!revealedPractice[pIdx];
              return (
                <div key={pIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0f172a', marginBottom: '0.55rem' }}>{pq.q}</div>
                  <button
                    type="button"
                    onClick={() => setRevealedPractice(prev => ({ ...prev, [pIdx]: !prev[pIdx] }))}
                    style={{
                      background: shown ? '#e2e8f0' : '#f59e0b',
                      color: shown ? '#334155' : '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '4px 11px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Eye size={13} /> {shown ? 'Hide Answer' : 'Show Answer'}
                  </button>
                  {shown && (
                    <div style={{
                      marginTop: '0.6rem',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      borderRadius: '8px',
                      padding: '0.6rem 0.75rem',
                      color: '#065f46',
                      fontSize: '0.86rem',
                      fontWeight: 600
                    }}>
                      ✅ {pq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION BAR */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '14px',
        padding: '1rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div>
          {prevTopic ? (
            <button
              type="button"
              onClick={() => onNavigate(prevTopic.dayModuleId, prevTopic.id)}
              style={{
                background: '#f8fafc', border: '1px solid #cbd5e1', color: '#334155',
                borderRadius: '10px', padding: '0.6rem 0.95rem', fontSize: '0.86rem', fontWeight: 700,
                cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px'
              }}
            >
              <ArrowLeft size={15} /> {prevTopic.topicNumber}. {prevTopic.title}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('dashboard', '')}
              style={{
                background: '#f8fafc', border: '1px solid #cbd5e1', color: '#334155',
                borderRadius: '10px', padding: '0.6rem 0.95rem', fontSize: '0.86rem', fontWeight: 700,
                cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px'
              }}
            >
              <ArrowLeft size={15} /> Dashboard
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleToggleCompleted}
            style={{
              background: isCurrentCompleted ? '#d1fae5' : '#ffffff',
              border: `1.5px solid ${isCurrentCompleted ? '#10b981' : '#94a3b8'}`,
              color: isCurrentCompleted ? '#065f46' : '#0f172a',
              borderRadius: '10px', padding: '0.6rem 1.05rem', fontSize: '0.88rem', fontWeight: 800,
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px'
            }}
          >
            <CheckCircle size={16} color={isCurrentCompleted ? '#10b981' : '#64748b'} />
            {isCurrentCompleted ? 'Completed ✓' : 'Mark Completed'}
          </button>

          {nextTopic ? (
            <button
              type="button"
              onClick={() => onNavigate(nextTopic.dayModuleId, nextTopic.id)}
              style={{
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                border: 'none', color: '#ffffff', borderRadius: '10px', padding: '0.6rem 1.1rem',
                fontSize: '0.88rem', fontWeight: 800, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '6px'
              }}
            >
              {nextTopic.prereqDay !== topic.prereqDay
                ? `Continue to Day ${nextTopic.prereqDay}: ${nextTopic.topicNumber}. ${nextTopic.title}`
                : `Next: ${nextTopic.topicNumber}. ${nextTopic.title}`} <ArrowRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('tally_prime_module1', 'overview')}
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                border: 'none', color: '#ffffff', borderRadius: '10px', padding: '0.6rem 1.15rem',
                fontSize: '0.88rem', fontWeight: 800, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '6px'
              }}
            >
              Start Tally Prime Day 3 <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
