import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, ArrowLeft, ArrowRight, Check,
  Store, ClipboardCheck, Award, RotateCcw, Eye, Bot, List, BookmarkCheck, Languages
} from 'lucide-react';
import { BEFORE_TALLY_TOPICS, getBeforeTallyTopic } from './beforeTallyData';
import BeforeTallyVisuals from './BeforeTallyVisuals';

const PREREQ_MODULE_ID = 'before_tally_prereq';

export default function BeforeTallyModule({
  moduleId = PREREQ_MODULE_ID,
  lessonId,
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete
}) {
  const { current: topic, prev: prevTopic, next: nextTopic, totalCount } = getBeforeTallyTopic(lessonId);

  const [showTopicList, setShowTopicList] = useState(false);
  const [showTamil, setShowTamil] = useState(true);
  const [revealedPractice, setRevealedPractice] = useState({});
  const [quizSelected, setQuizSelected] = useState({});
  const [quizChecked, setQuizChecked] = useState({});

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
    setQuizSelected({});
    setQuizChecked({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.id]);

  const checkTopicDone = (tId) => {
    const fullKey = `tally_prime:${PREREQ_MODULE_ID}:${tId}`;
    const midKey = `${PREREQ_MODULE_ID}:${tId}`;
    return (
      completedLessons.includes(fullKey) ||
      completedLessons.includes(midKey) ||
      completedLessons.includes(tId) ||
      completedLessons.some(c => typeof c === 'string' && c.endsWith(`:${tId}`)) ||
      localFallbackDone.includes(tId)
    );
  };

  const isCurrentCompleted = checkTopicDone(topic.id);
  const completedCount = BEFORE_TALLY_TOPICS.filter(t => checkTopicDone(t.id)).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const firstIncompleteTopic = BEFORE_TALLY_TOPICS.find(t => !checkTopicDone(t.id)) || BEFORE_TALLY_TOPICS[0];

  const handleToggleCompleted = async () => {
    const nextState = !isCurrentCompleted;
    const lessonKey = `tally_prime:${PREREQ_MODULE_ID}:${topic.id}`;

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

  const handleSelectOption = (qIdx, optIdx) => {
    if (quizChecked[qIdx]) return;
    setQuizSelected(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheckQuestion = (qIdx) => {
    if (quizSelected[qIdx] !== undefined) {
      setQuizChecked(prev => ({ ...prev, [qIdx]: true }));
    }
  };

  const handleCheckAll = () => {
    const next = {};
    (topic.quiz || []).forEach((_, idx) => {
      if (quizSelected[idx] !== undefined) next[idx] = true;
    });
    setQuizChecked(next);
  };

  const handleResetQuiz = () => {
    setQuizSelected({});
    setQuizChecked({});
  };

  const checkedCount = Object.keys(quizChecked).length;
  const totalQuizCount = (topic.quiz || []).length;
  const quizScore = (topic.quiz || []).reduce((acc, q, idx) => (
    quizChecked[idx] && quizSelected[idx] === q.ans ? acc + 1 : acc
  ), 0);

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
                📘 BEFORE TALLY – ACCOUNTING FUNDAMENTALS (1-DAY PREREQUISITE)
              </span>
              <span style={{
                background: 'rgba(255,255,255,0.14)',
                padding: '4px 10px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                Topic {topic.topicNumber} of {totalCount}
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
              <span>Prerequisite Progress</span>
              <span style={{ color: '#a7f3d0', fontWeight: 900 }}>{progressPercent}%</span>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.22)', height: '7px', borderRadius: '6px', overflow: 'hidden', marginBottom: '0.4rem' }}>
              <div style={{ background: '#6ee7b7', width: `${progressPercent}%`, height: '100%', transition: 'width 0.3s ease' }} />
            </div>
            <div style={{ fontSize: '0.76rem', color: '#d1fae5', marginBottom: '0.65rem' }}>
              {completedCount} / {totalCount} prerequisite topics completed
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
                <List size={14} /> {showTopicList ? 'Hide Topics' : 'All 11 Topics'}
              </button>

              {firstIncompleteTopic && firstIncompleteTopic.id !== topic.id && (
                <button
                  type="button"
                  onClick={() => onNavigate(PREREQ_MODULE_ID, firstIncompleteTopic.id)}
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

      {/* EXPANDABLE 11-TOPIC QUICK NAVIGATOR */}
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
              Day 0 Prerequisites — All 11 "What is What" Topics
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
              Skip to Tally Prime Day 1 →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(235px, 1fr))', gap: '0.5rem' }}>
            {BEFORE_TALLY_TOPICS.map(t => {
              const done = checkTopicDone(t.id);
              const act = t.id === topic.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onNavigate(PREREQ_MODULE_ID, t.id);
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
      )}

      {/* AI TUTOR & TAMIL TOGGLE SHORTCUT ROW */}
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
          <button
            type="button"
            onClick={() => openAITutor && openAITutor(`Give me a 1-minute beginner summary of "${topic.title}" with simple Tamil meanings and a ₹ shop example.`)}
            style={{
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              color: '#1d4ed8',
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
            <Bot size={15} /> Ask AI Tutor
          </button>
        </div>
      </div>

      {/* TAMIL GLOSSARY SECTION */}
      {showTamil && Array.isArray(topic.keyTermsTamil) && topic.keyTermsTamil.length > 0 && (
        <div style={{
          background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          border: '1px solid #fde68a',
          borderRadius: '14px',
          padding: '1rem 1.2rem',
          marginBottom: '1.25rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem',
            fontWeight: 800,
            color: '#92400e',
            marginBottom: '0.75rem'
          }}>
            <Languages size={17} />
            <span>தமிழ் கலைச்சொற்கள் (Accounting Terms in Tamil)</span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.65rem'
          }}>
            {topic.keyTermsTamil.map((termObj, tIdx) => (
              <div key={tIdx} style={{
                background: '#ffffff',
                border: '1px solid #fde68a',
                borderRadius: '10px',
                padding: '0.65rem 0.85rem'
              }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>
                  {termObj.english}
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#b45309', margin: '0.15rem 0' }}>
                  {termObj.tamil}
                </div>
                <div style={{ fontSize: '0.79rem', color: '#475569', lineHeight: 1.45 }}>
                  {termObj.simpleMeaning}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
            <Store size={18} color="#d97706" /> Alpha Tech Computers (Shop Scenario)
          </div>
          <p style={{ margin: 0, color: '#78350f', fontSize: '0.92rem', lineHeight: 1.65 }}>
            {topic.shopStory}
          </p>
        </div>
      )}

      {/* QUICK 2-QUESTION PRACTICE CHECK */}
      {Array.isArray(topic.quickPractice) && topic.quickPractice.length > 0 && (
        <div style={{
          background: '#ffffff',
          border: '1px solid #cbd5e1',
          borderTop: '4px solid #f59e0b',
          borderRadius: '14px',
          padding: '1.25rem',
          marginBottom: '1.65rem'
        }}>
          <h3 style={{ margin: '0 0 0.85rem 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ClipboardCheck size={19} color="#d97706" /> ✍️ Quick Practice Check
          </h3>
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

      {/* QUICK 5-QUESTION QUIZ */}
      {Array.isArray(topic.quiz) && (
        <div style={{
          background: '#ffffff',
          border: '1px solid #cbd5e1',
          borderTop: '4px solid #059669',
          borderRadius: '16px',
          padding: '1.35rem',
          marginBottom: '1.75rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={19} color="#059669" /> 📝 Quick Quiz ({totalQuizCount} Questions)
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ background: '#ecfdf5', border: '1px solid #86efac', color: '#065f46', fontWeight: 800, fontSize: '0.85rem', padding: '4px 12px', borderRadius: '18px' }}>
                Score: {quizScore} / {totalQuizCount}
              </span>
              {Object.keys(quizSelected).length > 0 && checkedCount < totalQuizCount && (
                <button
                  type="button"
                  onClick={handleCheckAll}
                  style={{ background: '#059669', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '5px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  Check Selected
                </button>
              )}
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  style={{ background: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '5px 10px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <RotateCcw size={13} /> Retry
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.95rem' }}>
            {topic.quiz.map((qItem, qIdx) => {
              const chosen = quizSelected[qIdx];
              const isSelected = chosen !== undefined;
              const isChecked = !!quizChecked[qIdx];
              const isCorrect = isChecked && chosen === qItem.ans;

              return (
                <div key={qIdx} style={{
                  background: '#f8fafc',
                  border: isChecked ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444') : '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '1rem'
                }}>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', marginBottom: '0.7rem' }}>
                    Q{qIdx + 1}. {qItem.q}
                  </div>
                  <div style={{ display: 'grid', gap: '0.45rem' }}>
                    {(qItem.opts || []).map((opt, optIdx) => {
                      const isThisChosen = chosen === optIdx;
                      const isThisCorrect = optIdx === qItem.ans;
                      let bg = '#ffffff';
                      let border = '1px solid #cbd5e1';
                      let color = '#1e293b';

                      if (isChecked) {
                        if (isThisCorrect) { bg = '#f0fdf4'; border = '2px solid #16a34a'; color = '#14532d'; }
                        else if (isThisChosen) { bg = '#fef2f2'; border = '2px solid #dc2626'; color = '#7f1d1d'; }
                      } else if (isThisChosen) {
                        bg = '#eff6ff'; border = '2px solid #2563eb'; color = '#1e40af';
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
                            borderRadius: '8px',
                            padding: '0.55rem 0.8rem',
                            fontSize: '0.86rem',
                            fontWeight: isThisChosen || (isChecked && isThisCorrect) ? 700 : 500,
                            cursor: isChecked ? 'default' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px'
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{
                              width: '22px', height: '22px', borderRadius: '50%', display: 'inline-flex',
                              alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800, flexShrink: 0,
                              background: isThisChosen ? (isChecked ? (isThisCorrect ? '#16a34a' : '#dc2626') : '#2563eb') : '#e2e8f0',
                              color: isThisChosen ? '#ffffff' : '#475569'
                            }}>
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </span>
                          {isChecked && isThisCorrect && <Check size={15} color="#16a34a" style={{ flexShrink: 0 }} />}
                        </button>
                      );
                    })}
                  </div>

                  {!isChecked && isSelected && (
                    <button
                      type="button"
                      onClick={() => handleCheckQuestion(qIdx)}
                      style={{ marginTop: '0.6rem', background: '#059669', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '5px 12px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Check Answer
                    </button>
                  )}

                  {isChecked && (
                    <div style={{ marginTop: '0.75rem', paddingTop: '0.6rem', borderTop: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.86rem', color: isCorrect ? '#15803d' : '#dc2626', marginBottom: '0.25rem' }}>
                        {isCorrect ? '✅ Correct!' : `❌ Answer: Option ${String.fromCharCode(65 + qItem.ans)} (${qItem.opts[qItem.ans]})`}
                      </div>
                      <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.5rem 0.7rem', fontSize: '0.82rem', color: '#166534' }}>
                        💡 {qItem.exp}
                      </div>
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
              onClick={() => onNavigate(PREREQ_MODULE_ID, prevTopic.id)}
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
              onClick={() => onNavigate(PREREQ_MODULE_ID, nextTopic.id)}
              style={{
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                border: 'none', color: '#ffffff', borderRadius: '10px', padding: '0.6rem 1.1rem',
                fontSize: '0.88rem', fontWeight: 800, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '6px'
              }}
            >
              Next: {nextTopic.topicNumber}. {nextTopic.title} <ArrowRight size={15} />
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
              Start Tally Prime Day 1 <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
