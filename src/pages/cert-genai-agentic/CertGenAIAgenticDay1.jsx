import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, Clock, Cpu, Layers, Bot, Brain, Shield,
  Terminal, PenTool, HelpCircle, ArrowRight, ArrowLeft, ExternalLink,
  Copy, Check, ChevronDown, ChevronUp, AlertTriangle, Lightbulb,
  Target, Award, Search, RotateCcw, Send, Sparkles, Compass
} from 'lucide-react';
import {
  DAY1_SECTIONS,
  DAY1_METADATA,
  LEARNING_OBJECTIVES,
  EVOLUTION_TIMELINE,
  AI_COMPARISON_ROWS,
  INDUSTRY_APPLICATIONS,
  POPULAR_AI_TOOLS,
  ETHICS_LIMITATIONS,
  PRACTICAL_ACTIVITIES,
  DAILY_ASSIGNMENT,
  INTERVIEW_QA,
  AI_GLOSSARY,
  DAY1_MCQS,
  DAY1_SUMMARY
} from './day1Data';

const LEGACY_TAB_MAP = {
  comparison: 'ai_ml_dl_genai_agentic',
  aistack: 'ai_ml_dl_genai_agentic',
  simulator: 'ai_ml_dl_genai_agentic',
  pythonready: 'tools_applications',
  quiz: 'quiz_summary',
  assignment: 'assignment_interview'
};

const BOX_STYLE = {
  background: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '14px',
  padding: '1.5rem',
  marginBottom: '1.5rem'
};

const HIGHLIGHT_DEF_STYLE = {
  background: '#eff6ff',
  borderLeft: '4px solid #2563eb',
  borderRadius: '10px',
  padding: '1rem 1.25rem',
  marginBottom: '1rem',
  color: '#1e3a8a',
  fontSize: '0.96rem',
  lineHeight: 1.6
};

const IMPORTANT_NOTE_STYLE = {
  background: '#fffbeb',
  border: '1px solid #fde68a',
  borderLeft: '4px solid #d97706',
  borderRadius: '10px',
  padding: '0.95rem 1.2rem',
  color: '#78350f',
  fontSize: '0.9rem',
  lineHeight: 1.55
};

function SectionHeading({ icon: Icon, title, subtitle, color = '#2563eb' }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <h2 style={{ margin: '0 0 0.35rem 0', fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px' }}>
        {Icon && <Icon size={22} color={color} />}
        <span>{title}</span>
      </h2>
      {subtitle && <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem', lineHeight: 1.55 }}>{subtitle}</p>}
    </div>
  );
}

function WorkflowStrip({ title, steps, accent = '#2563eb' }) {
  return (
    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.1rem', marginTop: '1rem', marginBottom: '1rem' }}>
      <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        {steps.map((step, i) => (
          <React.Fragment key={step.label}>
            <div style={{ flex: '1 1 130px', background: '#ffffff', border: `1px solid ${accent}35`, borderTop: `3px solid ${accent}`, borderRadius: '10px', padding: '0.7rem 0.85rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: accent }}>Step {i + 1}</div>
              <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', margin: '2px 0' }}>{step.label}</div>
              <div style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>{step.desc}</div>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight size={16} color="#64748b" style={{ flexShrink: 0 }} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default function CertGenAIAgenticDay1({
  activeTab: rawTab = 'orientation',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask
}) {
  const activeTab = DAY1_SECTIONS.some(s => s.id === rawTab)
    ? rawTab
    : (LEGACY_TAB_MAP[rawTab] || 'orientation');

  // Local fallback progress persistence when previewed without a student session
  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day1_progress');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [selectedTimelineId, setSelectedTimelineId] = useState('trad');
  const [selectedRing, setSelectedRing] = useState('agentic');
  const [openEthicsIdx, setOpenEthicsIdx] = useState(0);
  const [copiedPromptId, setCopiedPromptId] = useState(null);
  const [doneActivities, setDoneActivities] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day1_activities');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [glossaryFilter, setGlossaryFilter] = useState('');

  // 20-MCQ Quiz state (persisted score summary if submitted, no answers revealed pre-submit)
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'incorrect'

  // Inline Assignment submission state
  const [assignmentUrl, setAssignmentUrl] = useState('');
  const [assignmentNotes, setAssignmentNotes] = useState('');
  const [assignmentStatus, setAssignmentStatus] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('lms_cert_genai_day1_activities', JSON.stringify(doneActivities));
    } catch (e) {}
  }, [doneActivities]);

  const isSectionCompleted = (secId) => {
    const key = `genai_agentic_ai:genai_agentic_m1:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m1:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m1:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day1_progress', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) {
      onNavigate('genai_agentic_m1', secId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currentId, nextId) => {
    markSectionDone(currentId, true);
    if (nextId) goSection(nextId);
  };

  const completedSectionCount = DAY1_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day1Percent = Math.round((completedSectionCount / DAY1_SECTIONS.length) * 100);

  const handleCopyPrompt = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedPromptId(id);
      setTimeout(() => setCopiedPromptId(null), 1600);
    } catch (e) {}
  };

  const toggleActivityDone = (id) => {
    setDoneActivities(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your answers/notes or a document link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m1',
            tabId: 'assignment_interview',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Assignment API save fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day1_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch (err) {}

    markSectionDone('assignment_interview', true);
    setAssignmentStatus('success:Day 1 assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY1_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY1_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day1_quiz', JSON.stringify({
        score: quizScore,
        total: DAY1_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch (e) {}
    markSectionDone('quiz_summary', true);
  };

  const activeTimeline = EVOLUTION_TIMELINE.find(e => e.id === selectedTimelineId) || EVOLUTION_TIMELINE[0];

  const RING_DETAILS = {
    ai: { title: 'Artificial Intelligence (AI)', role: 'Broad Umbrella', text: 'The overarching goal of building computer systems capable of human-like reasoning, perception, and decisions.' },
    ml: { title: 'Machine Learning (ML)', role: 'Learns from Data', text: 'A subset of AI where computers find patterns in past data instead of relying on hardcoded IF–ELSE rules.' },
    dl: { title: 'Deep Learning (DL)', role: 'Neural Networks', text: 'A subset of ML using multi-layer neural networks to understand images, speech, and complex raw data.' },
    genai: { title: 'Generative AI (Gen AI)', role: 'Content Creator', text: 'Deep Learning models that synthesize brand-new text, images, code, audio, and video from simple prompts.' },
    agentic: { title: 'Agentic AI', role: 'Autonomous Action Layer', text: 'Combines Generative AI brains with planning, tools, memory, and human approval to complete multi-step goals.' }
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Top Day 1 Progress & Section Switcher Strip */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY1_METADATA.module} • Day {DAY1_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 1 Completion: {completedSectionCount} / {DAY1_SECTIONS.length} Sections ({day1Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY1_METADATA.duration} ({DAY1_METADATA.theoryHours} Theory + {DAY1_METADATA.practicalHours} Practical)
          </span>
        </div>

        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.85rem' }}>
          <div style={{ width: `${day1Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          {DAY1_SECTIONS.map((sec) => {
            const isCurr = activeTab === sec.id;
            const isDone = isSectionCompleted(sec.id);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => goSection(sec.id)}
                style={{
                  flex: '1 1 120px',
                  padding: '0.45rem 0.65rem',
                  borderRadius: '9px',
                  border: isCurr ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                  background: isCurr ? '#eff6ff' : isDone ? '#f0fdf4' : '#f8fafc',
                  color: isCurr ? '#1d4ed8' : isDone ? '#065f46' : '#475569',
                  fontSize: '0.79rem',
                  fontWeight: isCurr ? 800 : 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px'
                }}
              >
                {isDone && <CheckCircle size={13} color="#10b981" />}
                <span>{sec.num}. {sec.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION AND LEARNING OBJECTIVES */}
      {activeTab === 'orientation' && (
        <div>
          {/* 1. Day 1 Welcome Section */}
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY1_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Prerequisite: {DAY1_METADATA.prerequisite}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY1_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY1_METADATA.course} • {DAY1_METADATA.module} • Day {DAY1_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 1: {DAY1_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.4rem 0', color: '#dbeafe', fontSize: '1rem', lineHeight: 1.65, maxWidth: '820px' }}>
              Welcome to Day 1 at Alpha Fly Computer Education! You do not need any coding background to start. Today we build a crystal-clear mental map of Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, and Agentic AI—and immediately practice them with real AI assistants.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem' }}>
              {[
                ['Total Duration', DAY1_METADATA.duration],
                ['Theory Session', DAY1_METADATA.theoryHours],
                ['Practical Session', DAY1_METADATA.practicalHours],
                ['Prerequisite', DAY1_METADATA.prerequisite]
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.7rem 0.9rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#bfdbfe', fontWeight: 700, textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Learning Objectives */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Target}
              title="Day 1 Learning Objectives"
              subtitle="After completing today’s 3-hour session (1 hour theory + 2 hours practical), you will be able to:"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {LEARNING_OBJECTIVES.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.8rem 1rem' }}>
                  <span style={{ background: '#2563eb', color: '#ffffff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '0.92rem', color: '#0f172a', fontWeight: 600 }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Day 1 Roadmap Preview */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Compass}
              title="Today’s 7-Section Learning Plan"
              subtitle="Complete each section in order and mark your progress as you go."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.75rem' }}>
              {DAY1_SECTIONS.map((sec) => {
                const done = isSectionCompleted(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => goSection(sec.id)}
                    style={{
                      textAlign: 'left',
                      background: done ? '#f0fdf4' : '#f8fafc',
                      border: `1px solid ${done ? '#86efac' : '#e2e8f0'}`,
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>{sec.title}</span>
                    {done ? <CheckCircle size={16} color="#10b981" /> : <ArrowRight size={15} color="#64748b" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
            {openAITutor && (
              <button className="btn btn-outline" onClick={() => openAITutor('Give me a 1-minute beginner welcome summary of AI, ML, DL, Gen AI, and Agentic AI.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('orientation', 'ai_fundamentals')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: AI Fundamentals <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: AI FUNDAMENTALS AND EVOLUTION (TOPICS 1 & 2) */}
      {activeTab === 'ai_fundamentals' && (
        <div>
          {/* Topic 1: Introduction to Artificial Intelligence */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Brain}
              title="Topic 1: Introduction to Artificial Intelligence (AI)"
              subtitle="What AI actually is, why businesses need it, and how it compares to human thinking."
            />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Definition — What is Artificial Intelligence?</strong><br />
              Artificial Intelligence (AI) is the science of teaching computers to perform tasks that usually require human thinking—such as reading language, recognizing photos, spotting patterns, and making smart decisions.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800 }}>Why Do We Need AI?</h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#334155', fontSize: '0.88rem', lineHeight: 1.65 }}>
                  <li><strong>Handles Huge Data Fast:</strong> Scans millions of transactions in seconds.</li>
                  <li><strong>Works 24/7 Without Fatigue:</strong> Answers customer support questions day and night.</li>
                  <li><strong>Reduces Repetitive Clerical Work:</strong> Drafts summaries, formats reports, and checks bills.</li>
                  <li><strong>Helps Human Decisions:</strong> Highlights hidden trends in sales or medical scans.</li>
                </ul>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800 }}>Everyday Real-World Examples</h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#334155', fontSize: '0.88rem', lineHeight: 1.65 }}>
                  <li><strong>Google Maps:</strong> Predicts live traffic jams and finds faster routes.</li>
                  <li><strong>UPI / Bank Alerts:</strong> Blocks suspicious card or UPI payments instantly.</li>
                  <li><strong>Face Unlock &amp; Google Lens:</strong> Identifies faces and translates street boards.</li>
                  <li><strong>YouTube / Netflix:</strong> Suggests videos matched to your watch history.</li>
                </ul>
              </div>
            </div>

            <WorkflowStrip
              title="How AI Works (Simple 4-Step Flow)"
              steps={[
                { label: '1. Input Data', desc: 'Text, photos, voice, or spreadsheet numbers enter the system.' },
                { label: '2. Pattern Study', desc: 'The computer scans examples to learn what patterns look like.' },
                { label: '3. Model Match', desc: 'It scores the best answer using what it learned during training.' },
                { label: '4. Output / Action', desc: 'Shows a label, reply, summary, or triggers an alert.' }
              ]}
            />

            {/* Human Intelligence vs Artificial Intelligence Table */}
            <h4 style={{ margin: '1.25rem 0 0.65rem 0', fontSize: '1.02rem', fontWeight: 800, color: '#0f172a' }}>
              Human Intelligence vs Artificial Intelligence
            </h4>
            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px', marginBottom: '1.25rem' }}>
              <table style={{ width: '100%', minWidth: '520px', borderCollapse: 'collapse', fontSize: '0.87rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ padding: '0.7rem 0.9rem' }}>Point</th>
                    <th style={{ padding: '0.7rem 0.9rem', color: '#1d4ed8' }}>Human Intelligence</th>
                    <th style={{ padding: '0.7rem 0.9rem', color: '#059669' }}>Artificial Intelligence</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['How It Learns', 'Life experience, emotions, common sense, and senses', 'Huge digital datasets, math patterns, and computing power'],
                    ['Speed & Memory', 'Tires after hours; remembers limited facts at once', 'Processes millions of records in seconds without tiring'],
                    ['Creativity & Empathy', 'True feelings, moral judgment, and original empathy', 'Simulates helpful tone; has zero real emotions or empathy'],
                    ['New Situations', 'Adapts naturally using common sense', 'Can make silly mistakes outside its training data']
                  ].map(([k, h, a], i) => (
                    <tr key={k} style={{ borderBottom: '1px solid #f1f5f9', background: i % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 800, color: '#0f172a' }}>{k}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#334155' }}>{h}</td>
                      <td style={{ padding: '0.65rem 0.9rem', color: '#334155' }}>{a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Advantages & Limitations */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#166534', display: 'block', marginBottom: '0.35rem' }}>Advantages of AI</strong>
                <div style={{ fontSize: '0.86rem', color: '#14532d', lineHeight: 1.55 }}>
                  High speed, 24/7 availability, fewer manual typing mistakes, instant translations, and big productivity gains when paired with human skill.
                </div>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.95rem' }}>
                <strong style={{ color: '#991b1b', display: 'block', marginBottom: '0.35rem' }}>Limitations of AI</strong>
                <div style={{ fontSize: '0.86rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                  Lacks real-world common sense, can guess wrong answers (hallucinations), depends heavily on data quality, and raises privacy concerns.
                </div>
              </div>
            </div>
          </div>

          {/* Topic 2: History and Evolution of AI */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Clock}
              title="Topic 2: History and Evolution of AI (Interactive Timeline)"
              subtitle="Click each era from Traditional Programming to Agentic AI to see how computers evolved from strict instructions to goal-driven action."
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: '0.55rem', marginBottom: '1rem' }}>
              {EVOLUTION_TIMELINE.map((item) => {
                const isActive = item.id === activeTimeline.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTimelineId(item.id)}
                    style={{
                      textAlign: 'left',
                      padding: '0.7rem 0.85rem',
                      borderRadius: '10px',
                      border: isActive ? '2px solid #2563eb' : '1px solid #cbd5e1',
                      background: isActive ? '#eff6ff' : '#f8fafc',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: isActive ? '#1d4ed8' : '#64748b' }}>{item.era}</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{item.stage}</div>
                  </button>
                );
              })}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderLeft: '5px solid #2563eb', borderRadius: '12px', padding: '1.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.5rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#0f172a' }}>{activeTimeline.stage}</h4>
                <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                  {activeTimeline.ruleType}
                </span>
              </div>
              <p style={{ margin: '0 0 0.6rem 0', fontSize: '0.92rem', color: '#334155', lineHeight: 1.55 }}>{activeTimeline.detail}</p>
              <div style={{ fontSize: '0.88rem', color: '#065f46', marginBottom: '0.35rem' }}>
                <strong>Example:</strong> {activeTimeline.example}
              </div>
              <div style={{ fontSize: '0.86rem', color: '#991b1b' }}>
                <strong>Why We Evolved Beyond It:</strong> {activeTimeline.limitation}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('orientation')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Welcome &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('ai_fundamentals', 'ai_ml_dl_genai_agentic')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: AI, ML, DL, Gen AI &amp; Agentic AI <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: AI, ML, DL, GEN AI & AGENTIC AI (TOPICS 3 TO 7) */}
      {activeTab === 'ai_ml_dl_genai_agentic' && (
        <div>
          {/* AI Technology Relationship Diagram (Interactive Concentric Map) */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Layers}
              title="Visual Relationship: How AI, ML, DL, Gen AI & Agentic AI Fit Inside Each Other"
              subtitle="They are not separate competing tools—each newer technology builds directly inside the previous layer. Click any ring to inspect it."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
              <svg viewBox="0 0 360 270" style={{ width: '100%', maxWidth: '360px', height: 'auto', margin: '0 auto', display: 'block' }}>
                {[
                  { id: 'ai', cx: 180, cy: 135, rx: 168, ry: 125, fill: '#eff6ff', stroke: '#2563eb', yLabel: 26, text: 'Artificial Intelligence (AI)' },
                  { id: 'ml', cx: 180, cy: 145, rx: 136, ry: 98, fill: '#ecfdf5', stroke: '#059669', yLabel: 63, text: 'Machine Learning (ML)' },
                  { id: 'dl', cx: 180, cy: 155, rx: 105, ry: 74, fill: '#f5f3ff', stroke: '#7c3aed', yLabel: 98, text: 'Deep Learning (DL)' },
                  { id: 'genai', cx: 180, cy: 166, rx: 76, ry: 51, fill: '#fffbeb', stroke: '#d97706', yLabel: 132, text: 'Generative AI' },
                  { id: 'agentic', cx: 180, cy: 178, rx: 48, ry: 27, fill: '#dbeafe', stroke: '#1d4ed8', yLabel: 182, text: 'Agentic AI' }
                ].map((r) => (
                  <g key={r.id} onClick={() => setSelectedRing(r.id)} style={{ cursor: 'pointer' }}>
                    <ellipse
                      cx={r.cx}
                      cy={r.cy}
                      rx={r.rx}
                      ry={r.ry}
                      fill={r.fill}
                      stroke={r.stroke}
                      strokeWidth={selectedRing === r.id ? 3.5 : 1.5}
                    />
                    <text x="180" y={r.yLabel} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
                      {r.text}
                    </text>
                  </g>
                ))}
              </svg>

              <div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                  {Object.keys(RING_DETAILS).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setSelectedRing(k)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '8px',
                        border: selectedRing === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                        background: selectedRing === k ? '#eff6ff' : '#ffffff',
                        color: selectedRing === k ? '#1d4ed8' : '#334155',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      {RING_DETAILS[k].title.split(' ')[0]}
                    </button>
                  ))}
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderLeft: '4px solid #2563eb', borderRadius: '12px', padding: '1rem' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase' }}>
                    {RING_DETAILS[selectedRing].role}
                  </div>
                  <h4 style={{ margin: '3px 0 6px 0', fontSize: '1.08rem', color: '#0f172a', fontWeight: 900 }}>
                    {RING_DETAILS[selectedRing].title}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#334155', lineHeight: 1.55 }}>
                    {RING_DETAILS[selectedRing].text}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Topic 3: Machine Learning */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Cpu}
              title="Topic 3: Machine Learning (ML)"
              subtitle="Computers learning from examples instead of hardcoded formulas."
            />
            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Definition:</strong> Machine Learning is a branch of AI where a computer learns mathematical patterns directly from historical data so it can predict or classify unseen future cases.
            </div>

            <WorkflowStrip
              title="Machine Learning Workflow Diagram"
              accent="#059669"
              steps={[
                { label: 'Collect Data', desc: 'Gather past sales, emails, or marks.' },
                { label: 'Clean Data', desc: 'Fix missing fields and duplicates.' },
                { label: 'Train Model', desc: 'Algorithm finds hidden patterns.' },
                { label: 'Test Accuracy', desc: 'Check predictions on held-out data.' },
                { label: 'Predict New', desc: 'Predict answers for new real cases.' }
              ]}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.9rem' }}>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#1d4ed8', display: 'block', marginBottom: '0.35rem' }}>1. Supervised Learning</strong>
                <div style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                  Learns from <strong>labeled examples</strong> (Input + Correct Answer).<br />
                  <em>Example:</em> Predicting a student’s exam score from study hours, or classifying emails as Spam vs Safe.
                </div>
              </div>
              <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#6d28d9', display: 'block', marginBottom: '0.35rem' }}>2. Unsupervised Learning</strong>
                <div style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                  Finds hidden groups inside <strong>unlabeled data</strong> automatically.<br />
                  <em>Example:</em> Grouping supermarket shoppers into festival buyers, budget shoppers, and bulk buyers.
                </div>
              </div>
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#047857', display: 'block', marginBottom: '0.35rem' }}>3. Reinforcement Learning</strong>
                <div style={{ fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                  Learns by <strong>trial, error, reward (+), and penalty (−)</strong>.<br />
                  <em>Example:</em> Game bots mastering chess or delivery drones choosing energy-saving paths.
                </div>
              </div>
            </div>
          </div>

          {/* Topic 4: Deep Learning & Neural Network Illustration */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Brain}
              title="Topic 4: Deep Learning & Artificial Neural Networks"
              subtitle="Why stacked brain-inspired layers succeed at vision, speech, and natural language."
            />
            <p style={{ margin: '0 0 1rem 0', fontSize: '0.94rem', color: '#334155', lineHeight: 1.6 }}>
              While basic Machine Learning works great on Excel-style tables, <strong>Deep Learning (DL)</strong> handles messy photos, audio waves, and language using <strong>Artificial Neural Networks (ANNs)</strong>—layers of connected math nodes inspired by brain neurons.
            </p>

            {/* Clean SVG Neural Network Illustration */}
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem', overflowX: 'auto' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem', textAlign: 'center' }}>
                Neural Network Illustration: How AI Recognizes a Photo (Layer by Layer)
              </div>
              <svg viewBox="0 0 640 175" style={{ width: '100%', maxWidth: '640px', height: 'auto', margin: '0 auto', display: 'block' }}>
                {/* Connections */}
                {[38, 88, 138].map((y1) =>
                  [32, 70, 108, 146].map((y2) => (
                    <line key={`c1-${y1}-${y2}`} x1="100" y1={y1} x2="255" y2={y2} stroke="#cbd5e1" strokeWidth="1.2" />
                  ))
                )}
                {[32, 70, 108, 146].map((y2) =>
                  [48, 88, 128].map((y3) => (
                    <line key={`c2-${y2}-${y3}`} x1="255" y1={y2} x2="405" y2={y3} stroke="#cbd5e1" strokeWidth="1.2" />
                  ))
                )}
                {[48, 88, 128].map((y3) =>
                  [65, 115].map((y4) => (
                    <line key={`c3-${y3}-${y4}`} x1="405" y1={y3} x2="545" y2={y4} stroke="#93c5fd" strokeWidth="1.5" />
                  ))
                )}
                {/* Nodes */}
                {[38, 88, 138].map((y, i) => (
                  <circle key={`in-${i}`} cx="100" cy={y} r="13" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
                ))}
                {[32, 70, 108, 146].map((y, i) => (
                  <circle key={`h1-${i}`} cx="255" cy={y} r="12" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
                ))}
                {[48, 88, 128].map((y, i) => (
                  <circle key={`h2-${i}`} cx="405" cy={y} r="12" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
                ))}
                {[65, 115].map((y, i) => (
                  <circle key={`out-${i}`} cx="545" cy={y} r="14" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
                ))}
                {/* Labels */}
                <text x="100" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">Input Layer (Pixels)</text>
                <text x="255" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d28d9">Hidden 1 (Edges)</text>
                <text x="405" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d28d9">Hidden 2 (Shapes)</text>
                <text x="545" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">Output (Answer)</text>
              </svg>
            </div>

            <div style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
              <strong>How It Works Simply:</strong> Each connection carries an importance score called a <em>weight</em>. During training, if the network guesses wrong, it adjusts those weights slightly until accuracy improves across thousands of examples.
              <br />
              <strong>Real Examples:</strong> Smartphone Face Unlock, Tamil-to-English Voice Translation, Hospital X-ray Tumor Screening, and Self-Driving Road Sign Detection.
            </div>
          </div>

          {/* Topic 5: Generative AI */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Sparkles}
              title="Topic 5: Generative AI (Creating Brand-New Content)"
              subtitle="Moving from recognizing things to creating original text, images, audio, video, and code."
            />
            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Definition:</strong> Generative AI refers to deep learning models (like LLMs and diffusion models) that generate original content—text, pictures, music, video, or code—based on a user’s plain-language prompt.
            </div>

            <WorkflowStrip
              title="Generative AI Workflow Diagram"
              accent="#7c3aed"
              steps={[
                { label: 'User Prompt', desc: 'Type a clear question or creative request.' },
                { label: 'Tokenization', desc: 'Text splits into small units (tokens).' },
                { label: 'Foundation Model', desc: 'Transformer scores best continuation.' },
                { label: 'Generated Output', desc: 'Produces fresh text, code, image, audio or video.' }
              ]}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.85rem' }}>
              {[
                ['Text Generation', 'Drafts emails, essays, resumes, exam notes & translations (ChatGPT, Claude, Gemini).'],
                ['Image Generation', 'Creates posters, product mockups & illustrations from descriptions (Midjourney, DALL-E, Canva AI).'],
                ['Audio Generation', 'Generates natural voiceovers, podcasts & background music (ElevenLabs, Suno).'],
                ['Video Generation', 'Turns text or images into short promotional & explainer clips (Runway, Sora).'],
                ['Code Generation', 'Writes HTML/Python/SQL code, explains bugs & speeds up app creation (Copilot, Cursor).'],
                ['Multimodal AI', 'Combines text + photo + voice in one conversation—like photographing a math problem and hearing the solution.']
              ].map(([title, desc]) => (
                <div key={title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>{title}</strong>
                  <span style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.45 }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 6: Agentic AI */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Bot}
              title="Topic 6: Agentic AI (From Chatting to Taking Action)"
              subtitle="Giving Generative AI planning ability, software tools, memory, and human approval checkpoints."
            />
            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Definition:</strong> Agentic AI is an AI system that does not just answer one prompt—it breaks a goal into steps, uses external tools (search, email, spreadsheets, APIs), remembers context, and checks its result before finishing.
            </div>

            <WorkflowStrip
              title="Agentic AI Execution Workflow"
              accent="#d97706"
              steps={[
                { label: 'Goal Received', desc: 'User gives an objective (not step-by-step clicks).' },
                { label: 'Plan & Reason', desc: 'Breaks goal into ordered subtasks.' },
                { label: 'Tools & Memory', desc: 'Reads files, checks DB, calls APIs & recalls context.' },
                { label: 'Human Approval', desc: 'Asks user sign-off for risky/money actions.' },
                { label: 'Task Done', desc: 'Verifies outcome and logs final report.' }
              ]}
            />

            {/* Chatbot vs AI Agent Comparison */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#334155', display: 'block', marginBottom: '0.35rem' }}>Standard AI Chatbot</strong>
                <div style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.55 }}>
                  • Answers one message at a time.<br />
                  • Cannot open your files or send real emails by itself.<br />
                  • <em>Example:</em> Writes a sample invoice reminder text; you manually check Excel and send the email.
                </div>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#065f46', display: 'block', marginBottom: '0.35rem' }}>Agentic AI System</strong>
                <div style={{ fontSize: '0.86rem', color: '#14532d', lineHeight: 1.55 }}>
                  • Plans multi-step tasks and acts using connected tools.<br />
                  • Keeps track of progress and asks <strong>Human Approval</strong> before risky actions.<br />
                  • <em>Example:</em> Reads overdue invoice sheet, drafts emails, shows you a preview button, and sends after your click!
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
              <strong>Key Building Blocks:</strong> <strong>Tools &amp; Actions</strong> (web search, databases, calendar, email), <strong>Planning</strong> (deciding step order), <strong>Memory</strong> (remembering user preferences &amp; past results), and <strong>Human Approval</strong> (preventing accidental payments or deletions).
              <br />
              <strong>Business Automation Examples:</strong> Automated customer support ticket triage, supplier PDF bill checking against purchase orders, and daily sales summary alerts.
            </div>
          </div>

          {/* Topic 7: AI Technology Comparison Table */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={BookOpen}
              title="Topic 7: Complete AI Technology Comparison Table"
              subtitle="Side-by-side summary of AI, ML, DL, Generative AI, and Agentic AI."
            />
            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', minWidth: '680px', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#0f172a' }}>
                    <th style={{ padding: '0.75rem' }}>Technology</th>
                    <th style={{ padding: '0.75rem' }}>Purpose</th>
                    <th style={{ padding: '0.75rem' }}>Working Method</th>
                    <th style={{ padding: '0.75rem' }}>Examples</th>
                    <th style={{ padding: '0.75rem' }}>Real-World Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {AI_COMPARISON_ROWS.map((row, idx) => (
                    <tr key={row.tech} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                      <td style={{ padding: '0.7rem 0.75rem', fontWeight: 800, color: '#1d4ed8' }}>{row.tech}</td>
                      <td style={{ padding: '0.7rem 0.75rem', color: '#334155' }}>{row.purpose}</td>
                      <td style={{ padding: '0.7rem 0.75rem', color: '#334155' }}>{row.method}</td>
                      <td style={{ padding: '0.7rem 0.75rem', color: '#334155' }}>{row.example}</td>
                      <td style={{ padding: '0.7rem 0.75rem', color: '#065f46', fontWeight: 600 }}>{row.application}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('ai_fundamentals')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: AI Fundamentals
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('ai_ml_dl_genai_agentic', 'tools_applications')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: AI Tools &amp; Real-World Apps <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: AI TOOLS, INDUSTRIES & ETHICS (TOPICS 8, 9, 10) */}
      {activeTab === 'tools_applications' && (
        <div>
          {/* Topic 8: AI in Different Industries */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Award}
              title="Topic 8: AI in Different Industries (Indian Business & Student Examples)"
              subtitle="See how 8 major sectors use AI in real life today."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))', gap: '0.9rem' }}>
              {INDUSTRY_APPLICATIONS.map((item) => (
                <div key={item.industry} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '3px solid #2563eb', borderRadius: '12px', padding: '1rem' }}>
                  <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1rem', color: '#0f172a', fontWeight: 800 }}>{item.industry}</h4>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', marginBottom: '0.45rem' }}>{item.useCase}</div>
                  <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{item.indianExample}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 9: Popular AI Tools */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Cpu}
              title="Topic 9: Popular AI Tools You Will Explore Today"
              subtitle="Purpose, key features, beginner examples, and official websites for the top 5 AI assistants."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {POPULAR_AI_TOOLS.map((tool) => (
                <div key={tool.name} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '14px', padding: '1.2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 900, color: '#0f172a' }}>{tool.name}</h4>
                      <span style={{ background: '#eff6ff', color: '#1d4ed8', fontSize: '0.73rem', fontWeight: 800, padding: '2px 9px', borderRadius: '999px' }}>
                        {tool.maker}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 0.65rem 0', fontSize: '0.85rem', color: '#334155', lineHeight: 1.5 }}>
                      <strong>Purpose:</strong> {tool.purpose}
                    </p>
                    <ul style={{ margin: '0 0 0.65rem 0', paddingLeft: '1.1rem', fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
                      {tool.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    <div style={{ fontSize: '0.82rem', color: '#334155', marginBottom: '0.55rem' }}>
                      <strong>Applications:</strong> {tool.applications}
                    </div>
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.55rem 0.7rem', fontSize: '0.8rem', color: '#0f172a' }}>
                      <strong>Beginner Example:</strong> {tool.example}
                    </div>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: '#0f172a', color: '#ffffff', textDecoration: 'none', padding: '0.55rem 0.9rem', borderRadius: '9px', fontSize: '0.82rem', fontWeight: 700 }}
                  >
                    Open Official Website <ExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 10: AI Ethics and Limitations */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Shield}
              title="Topic 10: AI Ethics, Risks & Responsible Usage"
              subtitle="Click each card to review critical safety habits every AI student and office professional must practice."
              color="#d97706"
            />
            <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1rem' }}>
              {ETHICS_LIMITATIONS.map((eth, idx) => {
                const isOpen = openEthicsIdx === idx;
                return (
                  <div key={eth.title} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', background: '#ffffff' }}>
                    <button
                      type="button"
                      onClick={() => setOpenEthicsIdx(isOpen ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', border: 'none', background: isOpen ? '#fffbeb' : '#f8fafc', padding: '0.9rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                    >
                      <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>{eth.title}</strong>
                      {isOpen ? <ChevronUp size={18} color="#d97706" /> : <ChevronDown size={18} color="#64748b" />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0.9rem 1.1rem', borderTop: '1px solid #e2e8f0', fontSize: '0.88rem', color: '#334155', lineHeight: 1.55 }}>
                        <div style={{ marginBottom: '0.4rem' }}><strong>Why It Matters:</strong> {eth.risk}</div>
                        <div style={{ color: '#065f46', fontWeight: 700 }}>Best Practice: {eth.rule}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={IMPORTANT_NOTE_STYLE}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, marginBottom: '3px' }}>
                <AlertTriangle size={16} color="#d97706" /> Important Classroom Safety Rule
              </div>
              Treat AI like a fast junior assistant: never paste Aadhaar/PAN/passwords/customer bank details into public tools, and verify dates, laws, and numbers before sending anything externally.
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('ai_ml_dl_genai_agentic')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Core Technologies
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('tools_applications', 'practical_session')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 2-Hour Practical Session <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL SESSION (2 HOURS) */}
      {activeTab === 'practical_session' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Terminal}
                title="Practical Session (2 Hours): Exploring and Comparing AI Assistants"
                subtitle="Complete all 6 hands-on activities step-by-step using free ChatGPT, Gemini, Claude, or Perplexity."
                color="#059669"
              />
              <span style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', padding: '5px 12px', borderRadius: '999px', fontWeight: 800, fontSize: '0.82rem' }}>
                Activities Done: {doneActivities.length} / {PRACTICAL_ACTIVITIES.length}
              </span>
            </div>

            <div style={{ display: 'grid', gap: '1.2rem' }}>
              {PRACTICAL_ACTIVITIES.map((act) => {
                const isDone = doneActivities.includes(act.id);
                return (
                  <div key={act.id} style={{ background: '#f8fafc', border: `1px solid ${isDone ? '#86efac' : '#cbd5e1'}`, borderLeft: `5px solid ${isDone ? '#10b981' : '#2563eb'}`, borderRadius: '14px', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
                      <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 900, color: '#0f172a' }}>{act.title}</h3>
                      <button
                        type="button"
                        onClick={() => toggleActivityDone(act.id)}
                        style={{
                          padding: '5px 12px',
                          borderRadius: '8px',
                          border: isDone ? '1px solid #10b981' : '1px solid #cbd5e1',
                          background: isDone ? '#d1fae5' : '#ffffff',
                          color: isDone ? '#065f46' : '#334155',
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <CheckCircle size={14} color={isDone ? '#10b981' : '#64748b'} />
                        {isDone ? 'Activity Done' : 'Mark Activity Done'}
                      </button>
                    </div>

                    <div style={{ fontSize: '0.88rem', color: '#334155', marginBottom: '0.35rem' }}>
                      <strong>Objective:</strong> {act.objective}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#475569', marginBottom: '0.75rem' }}>
                      <strong>Required Tools:</strong> {act.tools}
                    </div>

                    {/* Copyable Sample Prompt */}
                    <div style={{ background: '#0f172a', color: '#e2e8f0', borderRadius: '10px', padding: '0.85rem 1rem', marginBottom: '0.85rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#93c5fd', textTransform: 'uppercase' }}>Sample Prompt to Copy</span>
                        <button
                          type="button"
                          onClick={() => handleCopyPrompt(act.id, act.prompt)}
                          style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#ffffff', borderRadius: '6px', padding: '3px 9px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          {copiedPromptId === act.id ? <Check size={13} color="#4ade80" /> : <Copy size={13} />}
                          {copiedPromptId === act.id ? 'Copied' : 'Copy Prompt'}
                        </button>
                      </div>
                      <div style={{ fontSize: '0.84rem', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{act.prompt}</div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem', marginBottom: '0.75rem' }}>
                      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                        <strong style={{ fontSize: '0.85rem', color: '#0f172a', display: 'block', marginBottom: '0.35rem' }}>Step-by-Step Procedure</strong>
                        <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.55 }}>
                          {act.steps.map((st, idx) => <li key={idx}>{st}</li>)}
                        </ol>
                      </div>
                      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                        <strong style={{ fontSize: '0.85rem', color: '#0f172a', display: 'block', marginBottom: '0.35rem' }}>Expected Output</strong>
                        <p style={{ margin: 0, fontSize: '0.83rem', color: '#475569', lineHeight: 1.55 }}>{act.expectedOutput}</p>
                      </div>
                    </div>

                    <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '9px', padding: '0.65rem 0.9rem', fontSize: '0.84rem', color: '#1e3a8a', fontWeight: 600 }}>
                      <strong>Student Task:</strong> {act.studentTask}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('tools_applications')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Tools &amp; Ethics
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('practical_session', 'assignment_interview')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Assignment &amp; Interview Prep <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: ASSIGNMENT, INTERVIEW PREP (10) & GLOSSARY (15) */}
      {activeTab === 'assignment_interview' && (
        <div>
          {/* Daily Assignment */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={PenTool}
              title="Day 1 Daily Assignment"
              subtitle="Includes 5 descriptive questions, 5 practical tasks, 1 real-world case study, and 1 individual homework activity."
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <h4 style={{ margin: '0 0 0.6rem 0', fontSize: '1rem', fontWeight: 800, color: '#1d4ed8' }}>Part A: 5 Descriptive Questions</h4>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem', color: '#334155', lineHeight: 1.65 }}>
                  {DAILY_ASSIGNMENT.descriptive.map((q, i) => <li key={i} style={{ marginBottom: '0.35rem' }}>{q}</li>)}
                </ol>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <h4 style={{ margin: '0 0 0.6rem 0', fontSize: '1rem', fontWeight: 800, color: '#059669' }}>Part B: 5 Practical Tasks</h4>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem', color: '#334155', lineHeight: 1.65 }}>
                  {DAILY_ASSIGNMENT.practical.map((t, i) => <li key={i} style={{ marginBottom: '0.35rem' }}>{t}</li>)}
                </ol>
              </div>
            </div>

            {/* Real-World Case Study */}
            <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '1.1rem', marginBottom: '1rem' }}>
              <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '1rem', fontWeight: 800, color: '#1e3a8a' }}>
                Part C: {DAILY_ASSIGNMENT.caseStudy.title}
              </h4>
              <p style={{ margin: '0 0 0.6rem 0', fontSize: '0.88rem', color: '#1e40af', lineHeight: 1.55 }}>
                {DAILY_ASSIGNMENT.caseStudy.scenario}
              </p>
              <div style={{ fontSize: '0.85rem', color: '#0f172a', display: 'grid', gap: '0.25rem', fontWeight: 600 }}>
                {DAILY_ASSIGNMENT.caseStudy.questions.map((cq) => <div key={cq}>{cq}</div>)}
              </div>
            </div>

            {/* Individual Homework Activity */}
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem' }}>
              <strong style={{ color: '#166534', display: 'block', marginBottom: '0.3rem' }}>Part D: Individual Homework Activity</strong>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#14532d', lineHeight: 1.55 }}>{DAILY_ASSIGNMENT.homework}</p>
            </div>

            {/* Assignment Submission Form (Uses existing student task API + storage) */}
            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1.1rem' }}>
              <h4 style={{ margin: '0 0 0.6rem 0', fontSize: '0.98rem', fontWeight: 800, color: '#0f172a' }}>
                Submit Day 1 Assignment Notes
              </h4>
              <input
                type="text"
                placeholder="Optional: Google Doc / Drive link to your answers"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.6rem', fontSize: '0.88rem' }}
              />
              <textarea
                rows={3}
                placeholder="Type your answers to Parts A–D or key practical findings here..."
                value={assignmentNotes}
                onChange={(e) => setAssignmentNotes(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.75rem', fontSize: '0.88rem', fontFamily: 'inherit' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: assignmentStatus.startsWith('error:') ? '#dc2626' : '#059669' }}>
                  {assignmentStatus ? assignmentStatus.split(':').slice(1).join(':') : ''}
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {onSubmitTask && (
                    <button type="button" className="btn btn-outline" onClick={onSubmitTask}>
                      Open Quick Modal
                    </button>
                  )}
                  <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Send size={15} /> Save &amp; Submit Assignment
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* 8. Interview Preparation (10 Expandable Q&A Cards) */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={HelpCircle}
              title="Interview Preparation: 10 Beginner Questions & Simple Answers"
              subtitle="Click any question to practice your answer and compare it with our clear spoken response."
            />
            <div style={{ display: 'grid', gap: '0.6rem' }}>
              {INTERVIEW_QA.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden', background: '#ffffff' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', border: 'none', background: isOpen ? '#eff6ff' : '#f8fafc', padding: '0.85rem 1.05rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                    >
                      <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>Q{idx + 1}. {item.q}</strong>
                      {isOpen ? <ChevronUp size={17} color="#2563eb" /> : <ChevronDown size={17} color="#64748b" />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0.85rem 1.05rem', borderTop: '1px solid #e2e8f0', fontSize: '0.88rem', color: '#334155', lineHeight: 1.6 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 9. AI Glossary (15 Terms) */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={BookOpen}
                title="AI Glossary: 15 Key Terms in Simple Words"
                subtitle="Quick revision dictionary for every term introduced on Day 1."
              />
              <div style={{ position: 'relative', minWidth: '220px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter glossary..."
                  value={glossaryFilter}
                  onChange={(e) => setGlossaryFilter(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {AI_GLOSSARY.filter(g =>
                `${g.term} ${g.def}`.toLowerCase().includes(glossaryFilter.trim().toLowerCase())
              ).map((g) => (
                <div key={g.term} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.88rem', display: 'block', marginBottom: '3px' }}>{g.term}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{g.def}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('practical_session')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Practical Session
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('assignment_interview', 'quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 20-MCQ Quiz &amp; Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: INTERACTIVE 20-MCQ QUIZ & DAY 1 SUMMARY */}
      {activeTab === 'quiz_summary' && (
        <div>
          {/* 7. Interactive MCQ Quiz (20 Questions) */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={CheckCircle}
                title="Day 1 Knowledge Check: 20 Interactive MCQs"
                subtitle="Select your answer for all 20 questions, then click Submit Quiz to view your score and review explanations."
                color="#2563eb"
              />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY1_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY1_MCQS.length}
                </div>
              )}
            </div>

            {quizSubmitted && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1.1rem' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('all')}
                    style={{ padding: '4px 11px', borderRadius: '7px', border: reviewFilter === 'all' ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: reviewFilter === 'all' ? '#eff6ff' : '#ffffff', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    All Questions (20)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('incorrect')}
                    style={{ padding: '4px 11px', borderRadius: '7px', border: reviewFilter === 'incorrect' ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: reviewFilter === 'incorrect' ? '#fee2e2' : '#ffffff', color: '#991b1b', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    Review Incorrect Only ({DAY1_MCQS.length - quizScore})
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                    setReviewFilter('all');
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#0f172a', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '5px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  <RotateCcw size={14} /> Retry Quiz
                </button>
              </div>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
              {DAY1_MCQS.map((item, qIdx) => {
                const picked = quizAnswers[qIdx];
                const isWrong = quizSubmitted && picked !== item.ans;
                if (quizSubmitted && reviewFilter === 'incorrect' && !isWrong) return null;

                return (
                  <div key={qIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.15rem' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.93rem', marginBottom: '0.65rem' }}>
                      {qIdx + 1}. {item.q}
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem' }}>
                      {item.opts.map((opt, oIdx) => {
                        const isSel = picked === oIdx;
                        let bg = '#ffffff';
                        let br = '#cbd5e1';
                        let col = '#0f172a';
                        if (quizSubmitted) {
                          if (oIdx === item.ans) {
                            bg = '#dcfce7';
                            br = '#16a34a';
                            col = '#14532d';
                          } else if (isSel) {
                            bg = '#fee2e2';
                            br = '#dc2626';
                            col = '#991b1b';
                          }
                        } else if (isSel) {
                          bg = '#eff6ff';
                          br = '#2563eb';
                          col = '#1d4ed8';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                            style={{
                              textAlign: 'left',
                              padding: '0.55rem 0.85rem',
                              borderRadius: '8px',
                              border: `1.5px solid ${br}`,
                              background: bg,
                              color: col,
                              fontSize: '0.86rem',
                              fontWeight: isSel || (quizSubmitted && oIdx === item.ans) ? 700 : 500,
                              cursor: quizSubmitted ? 'default' : 'pointer'
                            }}
                          >
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div style={{ marginTop: '0.65rem', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.55rem 0.8rem', fontSize: '0.83rem', color: '#334155', lineHeight: 1.5 }}>
                        <strong style={{ color: picked === item.ans ? '#15803d' : '#b91c1c' }}>
                          {picked === item.ans ? 'Correct' : `Incorrect (Correct Option: ${String.fromCharCode(65 + item.ans)})`} —
                        </strong>{' '}
                        {item.exp}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted && (
              <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                {answeredCount < DAY1_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY1_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY1_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY1_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY1_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY1_MCQS.length})
                </button>
              </div>
            )}
          </div>

          {/* 10. Day 1 Summary */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Lightbulb}
              title="Day 1 Summary & Quick Revision Notes"
              subtitle="Review everything accomplished across today’s 1-hour theory and 2-hour practical training."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Takeaways</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY1_SUMMARY.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Learning Outcomes Achieved</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY1_SUMMARY.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Skills Acquired</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY1_SUMMARY.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#166534', display: 'block', marginBottom: '0.4rem' }}>Practical Activities Covered</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#14532d', lineHeight: 1.55 }}>
                  {DAY1_SUMMARY.practicalCompleted.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Quick Revision Notes:</strong>
              <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY1_SUMMARY.revisionNotes.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('assignment_interview')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Assignment &amp; Interview Prep
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('quiz_summary') ? 'Day 1 Summary Completed' : 'Mark Day 1 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
