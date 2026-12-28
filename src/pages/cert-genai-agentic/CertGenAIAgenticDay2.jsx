import React, { useState, useEffect } from 'react';
import {
  BookOpen, CheckCircle, Cpu, Layers, Bot, Shield, Terminal, PenTool,
  HelpCircle, ArrowRight, ArrowLeft, ExternalLink, Copy, Check,
  ChevronDown, ChevronUp, AlertTriangle, Lightbulb, Target, Award,
  Search, RotateCcw, Send, Sparkles, Compass, Download, Workflow, Lock
} from 'lucide-react';
import {
  DAY2_SECTIONS,
  DAY2_METADATA,
  DAY2_OBJECTIVES,
  AI_TOOL_CATEGORIES,
  DETAILED_AI_TOOLS,
  INDUSTRY_USE_CASES_13,
  BUSINESS_AUTOMATION_WORKFLOWS,
  EXTRA_AUTOMATION_EXAMPLES,
  AI_ADVANTAGES,
  AI_LIMITATIONS_LIST,
  AI_ETHICS_PRINCIPLES,
  ETHICAL_VS_UNETHICAL,
  HALLUCINATION_EXAMPLES,
  WHAT_NOT_TO_SHARE,
  RESPONSIBLE_AI_CHECKLIST
} from './day2Data';
import {
  DAY2_PRACTICALS,
  MINI_PROJECT_BUSINESS_OPTIONS,
  MINI_PROJECT_TEMPLATE_DEFAULTS,
  SAMPLE_MINI_PROJECT,
  PROJECT_EVALUATION_RUBRIC,
  DAY2_ASSIGNMENT,
  DAY2_INTERVIEW_QA,
  DAY2_GLOSSARY,
  DAY2_MCQS,
  DAY2_SUMMARY
} from './day2PracticeData';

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
  fontSize: '0.95rem',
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
    <div style={{ marginBottom: '1.15rem' }}>
      <h2 style={{ margin: '0 0 0.35rem 0', fontSize: '1.32rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px' }}>
        {Icon && <Icon size={22} color={color} />}
        <span>{title}</span>
      </h2>
      {subtitle && <p style={{ margin: 0, color: '#475569', fontSize: '0.94rem', lineHeight: 1.55 }}>{subtitle}</p>}
    </div>
  );
}

function AutomationFlowRow({ title, steps }) {
  return (
    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
      <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', marginBottom: '0.65rem' }}>{title}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
        {steps.map((st, idx) => {
          const isApproval = st.toLowerCase().includes('approval') || st.toLowerCase().includes('review') || st.toLowerCase().includes('check') || st.toLowerCase().includes('confirm');
          return (
            <React.Fragment key={st}>
              <div style={{
                flex: '1 1 110px',
                background: isApproval ? '#fffbeb' : '#ffffff',
                border: `1px solid ${isApproval ? '#f59e0b' : '#cbd5e1'}`,
                borderRadius: '8px',
                padding: '0.5rem 0.65rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: isApproval ? '#92400e' : '#1e293b',
                textAlign: 'center'
              }}>
                {st}
              </div>
              {idx < steps.length - 1 && <ArrowRight size={14} color="#64748b" style={{ flexShrink: 0 }} />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default function CertGenAIAgenticDay2({
  activeTab: rawTab = 'd2_intro',
  onNavigate,
  openAITutor,
  completedLessons = [],
  onToggleComplete,
  session,
  onSubmitTask
}) {
  const activeTab = DAY2_SECTIONS.some(s => s.id === rawTab) ? rawTab : 'd2_intro';

  // Local fallback progress when previewed without a student account
  const [guestCompleted, setGuestCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day2_progress');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // UI interactive states
  const [openCatId, setOpenCatId] = useState('chat');
  const [expandAllCats, setExpandAllCats] = useState(false);
  const [toolSearch, setToolSearch] = useState('');
  const [industrySearch, setIndustrySearch] = useState('');
  const [openLimitIdx, setOpenLimitIdx] = useState(0);
  const [responsibleChecks, setResponsibleChecks] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  const [donePracticals, setDonePracticals] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day2_practicals');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Editable Mini Project report state
  const [projectForm, setProjectForm] = useState(() => {
    try {
      const saved = localStorage.getItem('lms_cert_genai_day2_project');
      return saved ? { ...MINI_PROJECT_TEMPLATE_DEFAULTS, ...JSON.parse(saved) } : MINI_PROJECT_TEMPLATE_DEFAULTS;
    } catch (e) {
      return MINI_PROJECT_TEMPLATE_DEFAULTS;
    }
  });
  const [showSampleProject, setShowSampleProject] = useState(false);
  const [projectSavedMsg, setProjectSavedMsg] = useState('');

  // Assignment + Interview + Glossary state
  const [assignmentUrl, setAssignmentUrl] = useState('');
  const [assignmentNotes, setAssignmentNotes] = useState('');
  const [assignmentStatus, setAssignmentStatus] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [glossarySearch, setGlossarySearch] = useState('');

  // 20-MCQ Quiz state (answers hidden until submitted)
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem('lms_cert_genai_day2_practicals', JSON.stringify(donePracticals));
    } catch (e) {}
  }, [donePracticals]);

  const isSectionCompleted = (secId) => {
    const key = `genai_agentic_ai:genai_agentic_m2:${secId}`;
    return (
      completedLessons.includes(key) ||
      completedLessons.includes(`genai_agentic_m2:${secId}`) ||
      completedLessons.includes(secId) ||
      guestCompleted.includes(key)
    );
  };

  const markSectionDone = (secId, value = true) => {
    const key = `genai_agentic_ai:genai_agentic_m2:${secId}`;
    if (session?.role === 'student' && typeof onToggleComplete === 'function') {
      onToggleComplete(key, value);
    } else {
      setGuestCompleted(prev => {
        const next = value ? Array.from(new Set([...prev, key])) : prev.filter(k => k !== key);
        try {
          localStorage.setItem('lms_cert_genai_day2_progress', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    }
  };

  const goSection = (secId) => {
    if (onNavigate) onNavigate('genai_agentic_m2', secId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndNext = (currId, nextId) => {
    markSectionDone(currId, true);
    if (nextId) goSection(nextId);
  };

  const completedCount = DAY2_SECTIONS.filter(s => isSectionCompleted(s.id)).length;
  const day2Percent = Math.round((completedCount / DAY2_SECTIONS.length) * 100);

  const handleCopy = (id, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch (e) {}
  };

  const handleSaveProjectDraft = () => {
    try {
      localStorage.setItem('lms_cert_genai_day2_project', JSON.stringify(projectForm));
      setProjectSavedMsg('Project draft saved locally.');
      setTimeout(() => setProjectSavedMsg(''), 2500);
    } catch (e) {}
  };

  const handleDownloadProjectReport = () => {
    const reportLines = [
      'ALPHA FLY COMPUTER EDUCATION - DAY 2 MINI PROJECT REPORT',
      'Course: Generative AI & Agentic AI Certification',
      'Project Title: AI Use-Case Analysis for a Small Business',
      '========================================================',
      `1. Business Name: ${projectForm.businessName || '(Not filled)'}`,
      `2. Business Type: ${projectForm.businessType}`,
      `\n3. Current Business Problems:\n${projectForm.currentProblems || '(Not filled)'}`,
      `\n4. Existing Manual Processes:\n${projectForm.manualProcesses || '(Not filled)'}`,
      `\n5. Possible AI Solutions:\n${projectForm.aiSolutions || '(Not filled)'}`,
      `\n6. Recommended AI Tools:\n${projectForm.recommendedTools || '(Not filled)'}`,
      `\n7. Proposed Automation Workflow:\n${projectForm.automationWorkflow || '(Not filled)'}`,
      `\n8. Expected Benefits:\n${projectForm.expectedBenefits || '(Not filled)'}`,
      `\n9. Possible Risks:\n${projectForm.possibleRisks || '(Not filled)'}`,
      `\n10. Human Approval Requirements:\n${projectForm.humanApproval || '(Not filled)'}`,
      `\n11. Final Recommendation:\n${projectForm.finalRecommendation || '(Not filled)'}`
    ].join('\n');

    const blob = new Blob([reportLines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(projectForm.businessName || 'ai_use_case_report').toLowerCase().replace(/[^a-z0-9]+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentUrl.trim() && !assignmentNotes.trim()) {
      setAssignmentStatus('error:Please enter your answers/notes or paste a link before submitting.');
      return;
    }

    const studentId = session?.studentId || session?._id || session?.id || session?.accessCode || session?.username;
    if (session?.role === 'student' && studentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(studentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'genai_agentic_m2',
            tabId: 'd2_project_assignment',
            taskUrl: assignmentUrl.trim(),
            taskText: assignmentNotes.trim()
          })
        });
      } catch (err) {
        console.warn('Day 2 assignment API fallback:', err);
      }
    }

    try {
      localStorage.setItem('lms_cert_genai_day2_assignment', JSON.stringify({
        url: assignmentUrl.trim(),
        notes: assignmentNotes.trim(),
        submittedAt: new Date().toLocaleString()
      }));
    } catch (err) {}

    markSectionDone('d2_project_assignment', true);
    setAssignmentStatus('success:Day 2 Mini Project & Assignment saved and Section 6 marked completed.');
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = DAY2_MCQS.reduce((acc, q, i) => (quizAnswers[i] === q.ans ? acc + 1 : acc), 0);
  const quizPercent = Math.round((quizScore / DAY2_MCQS.length) * 100);

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    try {
      localStorage.setItem('lms_cert_genai_day2_quiz', JSON.stringify({
        score: quizScore,
        total: DAY2_MCQS.length,
        percent: quizPercent,
        submittedAt: new Date().toISOString()
      }));
    } catch (e) {}
    markSectionDone('d2_quiz_summary', true);
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '0 auto', width: '100%', paddingBottom: '2.5rem', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Compact Day 2 Completion Indicator (Matches Day 1) */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.76rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
              {DAY2_METADATA.module} • Day {DAY2_METADATA.day}
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
              Day 2 Completion: {completedCount} / {DAY2_SECTIONS.length} Sections ({day2Percent}%)
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
            ⏱ {DAY2_METADATA.duration} ({DAY2_METADATA.theoryHours} Theory + {DAY2_METADATA.practicalHours} Practical)
          </span>
        </div>
        <div style={{ height: '7px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ width: `${day2Percent}%`, height: '100%', background: '#10b981', transition: 'width 0.25s ease' }} />
        </div>
      </div>

      {/* SECTION 1: INTRODUCTION AND LEARNING OBJECTIVES */}
      {activeTab === 'd2_intro' && (
        <div>
          <div style={{ background: '#1e3a8a', color: '#ffffff', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem', border: '1px solid #1d4ed8' }}>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{ background: '#10b981', color: '#022c22', fontWeight: 800, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Beginner Friendly • {DAY2_METADATA.level}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                Module: {DAY2_METADATA.module}
              </span>
              <span style={{ background: 'rgba(255,255,255,0.16)', color: '#eff6ff', fontWeight: 700, fontSize: '0.76rem', padding: '4px 12px', borderRadius: '999px' }}>
                {DAY2_METADATA.institute}
              </span>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#bfdbfe', fontWeight: 700, marginBottom: '0.35rem' }}>
              {DAY2_METADATA.course} • Day {DAY2_METADATA.day}
            </div>
            <h1 style={{ margin: '0 0 0.85rem 0', fontSize: '1.85rem', fontWeight: 900, lineHeight: 1.25 }}>
              Day 2: {DAY2_METADATA.title}
            </h1>
            <p style={{ margin: '0 0 1.25rem 0', color: '#dbeafe', fontSize: '1rem', lineHeight: 1.65, maxWidth: '840px' }}>
              Now that you understand what AI, ML, Deep Learning, Generative AI, and Agentic AI are from Day 1, today you will explore real AI tools used across offices and classrooms, map how Indian industries automate work safely, and learn how to catch hallucinations, bias, and data privacy traps.
            </p>

            {/* Connection Between Day 1 and Day 2 */}
            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '12px', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.9rem', color: '#eff6ff', lineHeight: 1.55 }}>
              <strong>How Day 1 Connects to Day 2:</strong> Day 1 answered <em>"What are AI, Generative AI, and AI Agents?"</em> Day 2 answers <em>"Which real AI tool solves my problem, how do businesses automate workflows safely, and when should I NOT trust AI?"</em>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem' }}>
              {[
                ['Total Duration', DAY2_METADATA.duration],
                ['Theory Session', DAY2_METADATA.theoryHours],
                ['Practical Session', DAY2_METADATA.practicalHours],
                ['Level', `${DAY2_METADATA.level} (No Coding)`]
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '10px', padding: '0.7rem 0.9rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#bfdbfe', fontWeight: 700, textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Objectives */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Target}
              title="Day 2 Learning Objectives"
              subtitle="After completing today’s 3-hour class (1 hour theory + 2 hours practical), you will be able to:"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
              {DAY2_OBJECTIVES.map((obj, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.8rem 1rem' }}>
                  <span style={{ background: '#2563eb', color: '#ffffff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, flexShrink: 0 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '0.91rem', color: '#0f172a', fontWeight: 600 }}>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 7-Section Day 2 Plan */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Compass}
              title="Day 2 Learning Sections (7 Steps)"
              subtitle="Navigate through the sidebar or click any section below to revisit or continue."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {DAY2_SECTIONS.map((sec) => {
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
              <button className="btn btn-outline" onClick={() => openAITutor('Help me choose the right AI tool category for student research, slide making, and office email drafting.')}>
                Ask AI Tutor
              </button>
            )}
            <button className="btn btn-primary" onClick={() => completeAndNext('d2_intro', 'd2_tools')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: AI Tools &amp; Categories <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: AI TOOLS AND CATEGORIES (TOPICS 1 & 2) */}
      {activeTab === 'd2_tools' && (
        <div>
          {/* Topic 1: 11 Categories of AI Tools */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Layers}
                title="Topic 1: 11 Categories of AI Tools"
                subtitle="Click any category to see its definition, purpose, how it works, tools, advantages, limitations, and beginner example."
              />
              <button
                type="button"
                onClick={() => setExpandAllCats(prev => !prev)}
                style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '5px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
              >
                {expandAllCats ? 'Collapse View' : 'Expand All 11 Categories'}
              </button>
            </div>

            <div style={{ display: 'grid', gap: '0.7rem' }}>
              {AI_TOOL_CATEGORIES.map((cat) => {
                const isOpen = expandAllCats || openCatId === cat.id;
                return (
                  <div key={cat.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', background: '#ffffff' }}>
                    <button
                      type="button"
                      onClick={() => {
                        if (expandAllCats) setExpandAllCats(false);
                        setOpenCatId(isOpen && !expandAllCats ? '' : cat.id);
                      }}
                      style={{ width: '100%', textAlign: 'left', border: 'none', background: isOpen ? '#eff6ff' : '#f8fafc', padding: '0.9rem 1.15rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                    >
                      <div>
                        <strong style={{ fontSize: '0.98rem', color: '#0f172a' }}>{cat.name}</strong>
                        <span style={{ display: 'block', fontSize: '0.8rem', color: '#475569', marginTop: '2px' }}>{cat.popularTools}</span>
                      </div>
                      {isOpen ? <ChevronUp size={18} color="#2563eb" /> : <ChevronDown size={18} color="#64748b" />}
                    </button>

                    {isOpen && (
                      <div style={{ padding: '1rem 1.15rem', borderTop: '1px solid #e2e8f0', fontSize: '0.87rem', color: '#334155', lineHeight: 1.55, display: 'grid', gap: '0.55rem' }}>
                        <div><strong>Definition:</strong> {cat.definition}</div>
                        <div><strong>Purpose:</strong> {cat.purpose}</div>
                        <div><strong>How It Works:</strong> {cat.howItWorks}</div>
                        <div><strong>Popular Tools:</strong> <span style={{ color: '#1d4ed8', fontWeight: 700 }}>{cat.popularTools}</span></div>
                        <div><strong>Real-World Applications:</strong> {cat.applications}</div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem', marginTop: '0.25rem' }}>
                          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.65rem' }}>
                            <strong style={{ color: '#166534' }}>Advantages:</strong> {cat.advantages}
                          </div>
                          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.65rem' }}>
                            <strong style={{ color: '#991b1b' }}>Limitations:</strong> {cat.limitations}
                          </div>
                        </div>
                        <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.65rem', color: '#0f172a' }}>
                          <strong>Beginner Example:</strong> {cat.example}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Topic 2: 12 Popular AI Tools in Detail */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Cpu}
                title="Topic 2: 12 Popular AI Tools Explained in Detail"
                subtitle="Includes purpose, key features, free vs paid access rules, copyable starter prompts, and official websites."
              />
              <div style={{ position: 'relative', minWidth: '220px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Search tool or category..."
                  value={toolSearch}
                  onChange={(e) => setToolSearch(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
              {DETAILED_AI_TOOLS.filter(t =>
                `${t.name} ${t.category} ${t.applications}`.toLowerCase().includes(toolSearch.trim().toLowerCase())
              ).map((tool) => (
                <div key={tool.name} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '14px', padding: '1.15rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.7rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '0.35rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 900, color: '#0f172a' }}>{tool.name}</h4>
                      <span style={{ background: '#eff6ff', color: '#1d4ed8', fontSize: '0.71rem', fontWeight: 800, padding: '2px 8px', borderRadius: '999px' }}>
                        {tool.category}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.84rem', color: '#334155', lineHeight: 1.5 }}>
                      <strong>Purpose:</strong> {tool.purpose}
                    </p>
                    <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: '#475569', lineHeight: 1.45 }}>
                      {tool.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    <div style={{ fontSize: '0.81rem', color: '#334155', marginBottom: '0.45rem' }}>
                      <strong>Common Applications:</strong> {tool.applications}
                    </div>
                    <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px', padding: '0.5rem 0.65rem', fontSize: '0.78rem', color: '#78350f', marginBottom: '0.5rem', lineHeight: 1.45 }}>
                      <strong>Free vs Paid Access:</strong> {tool.pricingNote}
                    </div>
                    <div style={{ background: '#0f172a', color: '#e2e8f0', borderRadius: '8px', padding: '0.55rem 0.7rem', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                        <span style={{ fontSize: '0.7rem', color: '#93c5fd', fontWeight: 800 }}>SAMPLE PROMPT</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(tool.name, tool.samplePrompt)}
                          style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#fff', borderRadius: '5px', padding: '2px 7px', fontSize: '0.7rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                        >
                          {copiedId === tool.name ? <Check size={12} color="#4ade80" /> : <Copy size={12} />}
                          {copiedId === tool.name ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div style={{ fontSize: '0.78rem', lineHeight: 1.45 }}>{tool.samplePrompt}</div>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#065f46', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.45rem 0.65rem' }}>
                      <strong>Practical Use Case:</strong> {tool.useCase}
                    </div>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: '#0f172a', color: '#ffffff', textDecoration: 'none', padding: '0.5rem 0.85rem', borderRadius: '8px', fontSize: '0.81rem', fontWeight: 700 }}
                  >
                    Visit {tool.name.replace(/^\d+\.\s*/, '')} <ExternalLink size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d2_intro')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Introduction &amp; Objectives
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d2_tools', 'd2_industries_automation')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Industries &amp; Business Automation <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: INDUSTRY APPLICATIONS, BUSINESS AUTOMATION & ADVANTAGES (TOPICS 3, 4, 5) */}
      {activeTab === 'd2_industries_automation' && (
        <div>
          {/* Topic 3: 13 Industries */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Award}
                title="Topic 3: AI Applications Across 13 Industries"
                subtitle="Problem, AI solution, relatable Indian business/school example, benefits, and real limitations."
              />
              <div style={{ position: 'relative', minWidth: '220px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter industry..."
                  value={industrySearch}
                  onChange={(e) => setIndustrySearch(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.95rem' }}>
              {INDUSTRY_USE_CASES_13.filter(ind =>
                `${ind.industry} ${ind.problem} ${ind.example}`.toLowerCase().includes(industrySearch.trim().toLowerCase())
              ).map((ind) => (
                <div key={ind.industry} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: '3px solid #2563eb', borderRadius: '12px', padding: '1rem', fontSize: '0.84rem', lineHeight: 1.5, color: '#334155', display: 'grid', gap: '0.4rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#0f172a' }}>{ind.industry}</h4>
                  <div><strong>Problem:</strong> {ind.problem}</div>
                  <div><strong>AI Solution:</strong> {ind.solution}</div>
                  <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.5rem 0.65rem', color: '#1e3a8a' }}>
                    <strong>Indian Example:</strong> {ind.example}
                  </div>
                  <div><strong style={{ color: '#059669' }}>Benefits:</strong> {ind.benefits}</div>
                  <div><strong style={{ color: '#b91c1c' }}>Limitations:</strong> {ind.limitations}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 4: AI in Business Automation */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Workflow}
              title="Topic 4: AI in Business Automation & Human-in-the-Loop Workflows"
              subtitle="Understand how traditional automation differs from AI automation and agentic automation."
              color="#059669"
            />

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>What is Business Automation?</strong><br />
              Business automation means setting up connected digital steps so repetitive office work—copying leads, sorting invoices, sending reminders—happens automatically with less manual drudgery.
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px', marginBottom: '1.25rem' }}>
              <table style={{ width: '100%', minWidth: '580px', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ padding: '0.7rem' }}>Approach</th>
                    <th style={{ padding: '0.7rem' }}>How It Works</th>
                    <th style={{ padding: '0.7rem' }}>Best Example</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Manual Work', 'Human reads every WhatsApp/PDF, copies into Excel, and types every reply by hand.', 'Taking 2 hours nightly to log student leads into spreadsheets.'],
                    ['Traditional Automation', 'Fixed IF–THEN app connectors (Form → Sheet). Breaks if customer text is messy.', 'Form entry auto-saves name and phone column into Google Sheets.'],
                    ['AI-Assisted Automation', 'Trigger runs + AI reads/summarizes messy text or drafts reply for human review.', 'Customer emails a long question → AI drafts a clean reply → Staff sends.'],
                    ['Agentic Automation', 'AI agent plans multiple steps, checks DBs, prepares action, and pauses at Human Approval.', 'Enquiry agent checks seat count, drafts personalized fee plan, awaits counselor approval.']
                  ].map(([k, w, e], idx) => (
                    <tr key={k} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                      <td style={{ padding: '0.65rem 0.7rem', fontWeight: 800, color: '#0f172a' }}>{k}</td>
                      <td style={{ padding: '0.65rem 0.7rem', color: '#334155' }}>{w}</td>
                      <td style={{ padding: '0.65rem 0.7rem', color: '#475569' }}>{e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={IMPORTANT_NOTE_STYLE}>
              <strong>Human-in-the-Loop Automation:</strong> In real businesses, AI prepares the draft, summary, or calculation preview—and a human verifies fees, customer names, and tone before clicking Approve.
            </div>

            <h4 style={{ margin: '1.25rem 0 0.75rem 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
              Visual Business Automation Workflows (Notice the Amber Human-Approval Gate!)
            </h4>
            <div style={{ display: 'grid', gap: '0.8rem', marginBottom: '1rem' }}>
              {BUSINESS_AUTOMATION_WORKFLOWS.map((wf) => (
                <AutomationFlowRow key={wf.title} title={wf.title} steps={wf.steps} />
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.8rem' }}>
              {EXTRA_AUTOMATION_EXAMPLES.map((ex) => (
                <div key={ex.name} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#166534', fontSize: '0.9rem', display: 'block', marginBottom: '3px' }}>{ex.name}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#14532d', lineHeight: 1.5 }}>{ex.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 5: 9 AI Advantages */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Sparkles}
              title="Topic 5: 9 Practical Advantages of Using AI"
              subtitle="Why individuals and small businesses adopt AI alongside human judgment."
              color="#7c3aed"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              {AI_ADVANTAGES.map((adv) => (
                <div key={adv.title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem' }}>
                  <strong style={{ color: '#0f172a', fontSize: '0.93rem', display: 'block', marginBottom: '3px' }}>{adv.title}</strong>
                  <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.83rem', color: '#334155', lineHeight: 1.45 }}>{adv.desc}</p>
                  <div style={{ fontSize: '0.8rem', color: '#1d4ed8', fontWeight: 600 }}>Example: {adv.ex}</div>
                </div>
              ))}
            </div>

            {/* Quick Advantages vs Limitations Comparison */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '10px', padding: '0.9rem' }}>
                <strong style={{ color: '#166534' }}>Strengths Summary:</strong> Speed, 24/7 readiness, multilingual drafts, quick idea generation, and structured organization.
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.9rem' }}>
                <strong style={{ color: '#991b1b' }}>Watch-Outs (Next Section):</strong> Hallucinations, bias, outdated facts, wrong calculations, and confidential data privacy leaks.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d2_tools')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: AI Tools &amp; Categories
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d2_industries_automation', 'd2_risks_ethics')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Limitations, Risks &amp; Ethics <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: AI LIMITATIONS, RISKS & ETHICS (TOPICS 6 TO 11) */}
      {activeTab === 'd2_risks_ethics' && (
        <div>
          {/* Topic 6: 11 AI Limitations */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={AlertTriangle}
              title="Topic 6: 11 AI Limitations & How to Verify Them"
              subtitle="Click any limitation to learn what goes wrong and the exact verification habit to prevent mistakes."
              color="#d97706"
            />
            <div style={{ display: 'grid', gap: '0.55rem' }}>
              {AI_LIMITATIONS_LIST.map((lim, idx) => {
                const isOpen = openLimitIdx === idx;
                return (
                  <div key={lim.title} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenLimitIdx(isOpen ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', border: 'none', background: isOpen ? '#fffbeb' : '#f8fafc', padding: '0.8rem 1.05rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                    >
                      <strong style={{ color: '#0f172a', fontSize: '0.93rem' }}>{lim.title}</strong>
                      {isOpen ? <ChevronUp size={17} color="#d97706" /> : <ChevronDown size={17} color="#64748b" />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0.8rem 1.05rem', borderTop: '1px solid #e2e8f0', fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                        <div style={{ marginBottom: '0.35rem' }}><strong>Limitation:</strong> {lim.desc}</div>
                        <div style={{ color: '#065f46', fontWeight: 700 }}>How Students Verify It: {lim.verify}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Topic 7: AI Ethics */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Shield}
              title="Topic 7: AI Ethics — 10 Core Principles"
              subtitle="Responsible AI habits for students, trainers, and businesses."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
              {AI_ETHICS_PRINCIPLES.map((p) => (
                <div key={p.name} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.88rem', display: 'block', marginBottom: '3px' }}>{p.name}</strong>
                  <span style={{ fontSize: '0.81rem', color: '#475569', lineHeight: 1.45 }}>{p.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
              <table style={{ width: '100%', minWidth: '520px', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ padding: '0.65rem 0.85rem', color: '#166534' }}>Ethical Usage Example</th>
                    <th style={{ padding: '0.65rem 0.85rem', color: '#991b1b' }}>Unethical Usage Example</th>
                  </tr>
                </thead>
                <tbody>
                  {ETHICAL_VS_UNETHICAL.map(([good, bad], idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                      <td style={{ padding: '0.65rem 0.85rem', color: '#14532d' }}>{good}</td>
                      <td style={{ padding: '0.65rem 0.85rem', color: '#7f1d1d' }}>{bad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Topic 8: AI Hallucination */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={BookOpen}
              title="Topic 8: AI Hallucination Deep Dive (5 Real Failure Examples)"
              subtitle="Why AI invents fake information cleanly, how to catch it, and when NOT to trust AI."
              color="#dc2626"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.9rem', fontSize: '0.86rem', color: '#334155', lineHeight: 1.55 }}>
                <strong>Why Does AI Hallucinate?</strong><br />
                Language models predict the next likely word—not verified truth. When a prompt asks for exact portal URLs, rare numbers, or recent events not in memory, the model fills blanks with fluent guesses.
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.9rem', fontSize: '0.86rem', color: '#7f1d1d', lineHeight: 1.55 }}>
                <strong>When Should We NOT Trust AI Alone?</strong><br />
                Medical diagnoses, legal contract advice, GST/tax penalty numbers, breaking news, scholarship portals, and critical financial totals.
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.8rem' }}>
              {HALLUCINATION_EXAMPLES.map((h) => (
                <div key={h.type} style={{ background: '#ffffff', border: '1px solid #fecaca', borderTop: '3px solid #dc2626', borderRadius: '10px', padding: '0.9rem', fontSize: '0.83rem', lineHeight: 1.5 }}>
                  <strong style={{ color: '#991b1b', display: 'block', marginBottom: '4px' }}>{h.type}</strong>
                  <div style={{ color: '#334155', marginBottom: '4px' }}><em>Wrong AI Reply:</em> {h.wrong}</div>
                  <div style={{ color: '#065f46', fontWeight: 700 }}>How to Verify: {h.fix}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Topic 9 & Topic 10: Bias & Data Privacy */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <div style={{ ...BOX_STYLE, marginBottom: 0 }}>
              <SectionHeading
                icon={Lightbulb}
                title="Topic 9: AI Bias & Fairness"
                subtitle="How biased training data skews replies and how we reduce bias."
                color="#7c3aed"
              />
              <div style={{ fontSize: '0.87rem', color: '#334155', lineHeight: 1.6, display: 'grid', gap: '0.55rem' }}>
                <div><strong>What &amp; Why:</strong> AI learns from historical internet text and past records. If historical hiring data favored one gender or city, the model can repeat that unfair pattern.</div>
                <div><strong>Biased Example:</strong> Always generating CEO pictures as men and nurse pictures as women, or favoring English resumes over qualified regional candidates.</div>
                <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: '8px', padding: '0.65rem', color: '#4c1d95', fontWeight: 600 }}>
                  How to Reduce Bias: Ask explicitly for balanced, inclusive outputs, never let AI auto-reject job candidates, and review customer text with human judgment.
                </div>
              </div>
            </div>

            <div style={{ ...BOX_STYLE, marginBottom: 0, borderColor: '#fca5a5' }}>
              <SectionHeading
                icon={Lock}
                title="Topic 10: AI Data Privacy & Anonymisation"
                subtitle="What NOT to share with AI and how to anonymise documents safely."
                color="#dc2626"
              />
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '0.8rem', marginBottom: '0.75rem' }}>
                <strong style={{ color: '#991b1b', fontSize: '0.86rem', display: 'block', marginBottom: '4px' }}>
                  What Not to Share With Public AI:
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: '#7f1d1d', lineHeight: 1.5 }}>
                  {WHAT_NOT_TO_SHARE.map((w) => <li key={w}>{w}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.75rem', fontSize: '0.81rem', color: '#14532d', lineHeight: 1.5 }}>
                <strong>Safe Data Anonymisation Example:</strong><br />
                Before: <em>"Ramesh, Phone 9876543210, Aadhaar 1234-5678-9012, Balance ₹18,000"</em><br />
                After (Safe): <em>"Student A, Pending Fee ₹18,000 — draft polite reminder."</em>
              </div>
            </div>
          </div>

          {/* Topic 11: Responsible AI Checklist */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={CheckCircle}
              title="Topic 11: Responsible AI Usage Checklist"
              subtitle="Click each habit to confirm your daily Responsible AI checklist."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.6rem' }}>
              {RESPONSIBLE_AI_CHECKLIST.map((item, idx) => {
                const checked = responsibleChecks.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setResponsibleChecks(prev => (prev.includes(idx) ? prev.filter(x => x !== idx) : [...prev, idx]))}
                    style={{
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '10px',
                      border: checked ? '1.5px solid #10b981' : '1px solid #e2e8f0',
                      background: checked ? '#f0fdf4' : '#f8fafc',
                      color: checked ? '#065f46' : '#334155',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    <CheckCircle size={16} color={checked ? '#10b981' : '#94a3b8'} style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d2_industries_automation')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Industries &amp; Automation
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d2_risks_ethics', 'd2_practical')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 2-Hour Practical Activities <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 5: PRACTICAL ACTIVITIES (2 HOURS = 120 MINS) */}
      {activeTab === 'd2_practical' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Terminal}
                title="Practical Session (2 Hours / 120 Minutes): 7 Hands-On Labs"
                subtitle="Step-by-step guided practicals comparing tools, creating business content, detecting hallucinations, and planning automation without code."
                color="#059669"
              />
              <span style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', padding: '5px 12px', borderRadius: '999px', fontWeight: 800, fontSize: '0.82rem' }}>
                Practicals Done: {donePracticals.length} / {DAY2_PRACTICALS.length}
              </span>
            </div>

            <div style={{ display: 'grid', gap: '1.2rem' }}>
              {DAY2_PRACTICALS.map((p) => {
                const isDone = donePracticals.includes(p.id);
                return (
                  <div key={p.id} style={{ background: '#f8fafc', border: `1px solid ${isDone ? '#86efac' : '#cbd5e1'}`, borderLeft: `5px solid ${isDone ? '#10b981' : '#2563eb'}`, borderRadius: '14px', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.6rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 900, color: '#0f172a' }}>{p.title}</h3>
                        <span style={{ background: '#dbeafe', color: '#1d4ed8', fontSize: '0.73rem', fontWeight: 800, padding: '2px 9px', borderRadius: '999px' }}>
                          {p.timeMins} Mins
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDonePracticals(prev => (prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id]))}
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
                        {isDone ? 'Completed' : 'Mark Practical Done'}
                      </button>
                    </div>

                    <div style={{ fontSize: '0.88rem', color: '#334155', marginBottom: '0.3rem' }}>
                      <strong>Objective:</strong> {p.objective}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.75rem' }}>
                      <strong>Required Tools:</strong> {p.tools}
                    </div>

                    {/* Copyable Prompts */}
                    <div style={{ display: 'grid', gap: '0.6rem', marginBottom: '0.85rem' }}>
                      {p.prompts.map((pr, idx) => {
                        const cid = `p-${p.id}-${idx}`;
                        return (
                          <div key={cid} style={{ background: '#0f172a', color: '#e2e8f0', borderRadius: '10px', padding: '0.8rem 1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#93c5fd', textTransform: 'uppercase' }}>{pr.label}</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(cid, pr.text)}
                                style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#ffffff', borderRadius: '6px', padding: '3px 9px', fontSize: '0.73rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              >
                                {copiedId === cid ? <Check size={12} color="#4ade80" /> : <Copy size={12} />}
                                {copiedId === cid ? 'Copied' : 'Copy Prompt'}
                              </button>
                            </div>
                            <div style={{ fontSize: '0.83rem', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{pr.text}</div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Practical 1 Observation Table */}
                    {p.observationRows && (
                      <div style={{ overflowX: 'auto', border: '1px solid #cbd5e1', borderRadius: '10px', marginBottom: '0.85rem', background: '#ffffff' }}>
                        <table style={{ width: '100%', minWidth: '480px', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
                          <thead>
                            <tr style={{ background: '#eff6ff', borderBottom: '1px solid #bfdbfe' }}>
                              <th style={{ padding: '0.6rem 0.75rem' }}>AI Tool</th>
                              <th style={{ padding: '0.6rem 0.75rem' }}>Typical Style</th>
                              <th style={{ padding: '0.6rem 0.75rem' }}>What Students Check</th>
                            </tr>
                          </thead>
                          <tbody>
                            {p.observationRows.map(([t, s, n]) => (
                              <tr key={t} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '0.55rem 0.75rem', fontWeight: 800, color: '#0f172a' }}>{t}</td>
                                <td style={{ padding: '0.55rem 0.75rem', color: '#334155' }}>{s}</td>
                                <td style={{ padding: '0.55rem 0.75rem', color: '#475569' }}>{n}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.8rem', marginBottom: '0.7rem' }}>
                      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.8rem' }}>
                        <strong style={{ fontSize: '0.84rem', color: '#0f172a', display: 'block', marginBottom: '0.3rem' }}>Step-by-Step Procedure</strong>
                        <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#334155', lineHeight: 1.55 }}>
                          {p.steps.map((st, sIdx) => <li key={sIdx}>{st}</li>)}
                        </ol>
                      </div>
                      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.8rem' }}>
                        <strong style={{ fontSize: '0.84rem', color: '#0f172a', display: 'block', marginBottom: '0.3rem' }}>Expected Output</strong>
                        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{p.expectedOutput}</p>
                        {p.conclusion && (
                          <div style={{ fontSize: '0.8rem', color: '#065f46', fontWeight: 700 }}>Conclusion: {p.conclusion}</div>
                        )}
                      </div>
                    </div>

                    <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '0.6rem 0.85rem', fontSize: '0.83rem', color: '#1e3a8a', fontWeight: 600 }}>
                      <strong>Submission Requirement:</strong> {p.submission}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d2_risks_ethics')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Limitations, Risks &amp; Ethics
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d2_practical', 'd2_project_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: Mini Project &amp; Assignment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 6: MINI PROJECT, DAILY ASSIGNMENT, INTERVIEW PREP & GLOSSARY */}
      {activeTab === 'd2_project_assignment' && (
        <div>
          {/* 6. Mini Project */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={Sparkles}
                title="Mini Project: AI Use-Case Analysis for a Small Business"
                subtitle="Select a local business type, fill all 11 analysis sections below, and download your editable report."
                color="#7c3aed"
              />
              <button
                type="button"
                onClick={() => setShowSampleProject(prev => !prev)}
                style={{ background: '#f5f3ff', color: '#5b21b6', border: '1px solid #ddd6fe', borderRadius: '8px', padding: '6px 12px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer' }}
              >
                {showSampleProject ? 'Hide Sample Project' : 'View Completed Sample Project'}
              </button>
            </div>

            {showSampleProject && (
              <div style={{ background: '#faf5ff', border: '1.5px solid #c4b5fd', borderRadius: '12px', padding: '1.15rem', marginBottom: '1.25rem', fontSize: '0.84rem', color: '#3b0764', lineHeight: 1.55, display: 'grid', gap: '0.45rem' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#4c1d95' }}>{SAMPLE_MINI_PROJECT.businessName}</h4>
                <div><strong>2. Business Type:</strong> {SAMPLE_MINI_PROJECT.businessType}</div>
                <div style={{ whiteSpace: 'pre-wrap' }}><strong>3. Current Problems:</strong>{'\n'}{SAMPLE_MINI_PROJECT.currentProblems}</div>
                <div><strong>4. Manual Processes:</strong> {SAMPLE_MINI_PROJECT.manualProcesses}</div>
                <div style={{ whiteSpace: 'pre-wrap' }}><strong>5. Possible AI Solutions:</strong>{'\n'}{SAMPLE_MINI_PROJECT.aiSolutions}</div>
                <div><strong>6. Recommended AI Tools:</strong> {SAMPLE_MINI_PROJECT.recommendedTools}</div>
                <div><strong>7. Proposed Automation Workflow:</strong> {SAMPLE_MINI_PROJECT.automationWorkflow}</div>
                <div><strong>8. Expected Benefits:</strong> {SAMPLE_MINI_PROJECT.expectedBenefits}</div>
                <div style={{ whiteSpace: 'pre-wrap' }}><strong>9. Possible Risks:</strong>{'\n'}{SAMPLE_MINI_PROJECT.possibleRisks}</div>
                <div><strong>10. Human Approval Requirements:</strong> {SAMPLE_MINI_PROJECT.humanApproval}</div>
                <div><strong>11. Final Recommendation:</strong> {SAMPLE_MINI_PROJECT.finalRecommendation}</div>
              </div>
            )}

            {/* Editable 11-Field Report Template */}
            <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1.15rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '3px' }}>1. Business Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Kaveri Fresh Mart"
                    value={projectForm.businessName}
                    onChange={(e) => setProjectForm(p => ({ ...p, businessName: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem 0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '3px' }}>2. Business Type</label>
                  <select
                    value={projectForm.businessType}
                    onChange={(e) => setProjectForm(p => ({ ...p, businessType: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem 0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', background: '#fff' }}
                  >
                    {MINI_PROJECT_BUSINESS_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', marginBottom: '0.85rem' }}>
                {[
                  ['currentProblems', '3. Current Business Problems'],
                  ['manualProcesses', '4. Existing Manual Processes'],
                  ['aiSolutions', '5. Possible AI Solutions'],
                  ['recommendedTools', '6. Recommended AI Tools'],
                  ['automationWorkflow', '7. Proposed Automation Workflow'],
                  ['expectedBenefits', '8. Expected Benefits'],
                  ['possibleRisks', '9. Possible Risks'],
                  ['humanApproval', '10. Human Approval Requirements'],
                  ['finalRecommendation', '11. Final Recommendation']
                ].map(([fieldKey, label]) => (
                  <div key={fieldKey}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '3px' }}>{label}</label>
                    <textarea
                      rows={2}
                      value={projectForm[fieldKey]}
                      onChange={(e) => setProjectForm(p => ({ ...p, [fieldKey]: e.target.value }))}
                      placeholder={`Enter ${label.toLowerCase()}...`}
                      style={{ width: '100%', padding: '0.45rem 0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.83rem', fontFamily: 'inherit' }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#059669' }}>{projectSavedMsg}</span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-outline" onClick={handleSaveProjectDraft}>
                    Save Draft Locally
                  </button>
                  <button type="button" className="btn btn-primary" onClick={handleDownloadProjectReport} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Download size={15} /> Download Report (.txt)
                  </button>
                </div>
              </div>
            </div>

            {/* Project Evaluation Rubric */}
            <h4 style={{ margin: '0 0 0.55rem 0', fontSize: '0.98rem', fontWeight: 800, color: '#0f172a' }}>Project Evaluation Rubric (Total 100%)</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.55rem' }}>
              {PROJECT_EVALUATION_RUBRIC.map(([criteria, wt]) => (
                <div key={criteria} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.6rem 0.75rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.78rem', color: '#475569', fontWeight: 700 }}>{criteria}</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1d4ed8', marginTop: '2px' }}>{wt}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Daily Assignment */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={PenTool}
              title="Day 2 Daily Assignment"
              subtitle="Complete the 5 descriptive questions, 5 practical tasks, case study, and homework activity."
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <h4 style={{ margin: '0 0 0.55rem 0', color: '#1d4ed8', fontWeight: 800 }}>Part A: 5 Descriptive Questions</h4>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: '#334155', lineHeight: 1.6 }}>
                  {DAY2_ASSIGNMENT.descriptive.map((q, i) => <li key={i} style={{ marginBottom: '0.3rem' }}>{q}</li>)}
                </ol>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <h4 style={{ margin: '0 0 0.55rem 0', color: '#059669', fontWeight: 800 }}>Part B: 5 Practical Tasks</h4>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.85rem', color: '#334155', lineHeight: 1.6 }}>
                  {DAY2_ASSIGNMENT.practical.map((t, i) => <li key={i} style={{ marginBottom: '0.3rem' }}>{t}</li>)}
                </ol>
              </div>
            </div>

            <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <h4 style={{ margin: '0 0 0.35rem 0', color: '#1e3a8a', fontWeight: 800 }}>Part C: {DAY2_ASSIGNMENT.caseStudy.title}</h4>
              <p style={{ margin: '0 0 0.55rem 0', fontSize: '0.86rem', color: '#1e40af', lineHeight: 1.55 }}>{DAY2_ASSIGNMENT.caseStudy.scenario}</p>
              <div style={{ fontSize: '0.84rem', color: '#0f172a', fontWeight: 600, display: 'grid', gap: '0.25rem' }}>
                {DAY2_ASSIGNMENT.caseStudy.questions.map(q => <div key={q}>{q}</div>)}
              </div>
            </div>

            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
              <strong style={{ color: '#166534', display: 'block', marginBottom: '3px' }}>Part D: Individual Homework Activity</strong>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#14532d', lineHeight: 1.55 }}>{DAY2_ASSIGNMENT.homework}</p>
            </div>

            <form onSubmit={handleAssignmentSubmit} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1.1rem' }}>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '0.96rem', fontWeight: 800, color: '#0f172a' }}>Submission Instructions &amp; Form</h4>
              <p style={{ margin: '0 0 0.7rem 0', fontSize: '0.83rem', color: '#475569' }}>{DAY2_ASSIGNMENT.instructions}</p>
              <input
                type="text"
                placeholder="Optional: Google Doc / Drive link to your report and assignment"
                value={assignmentUrl}
                onChange={(e) => setAssignmentUrl(e.target.value)}
                style={{ width: '100%', padding: '0.55rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.55rem', fontSize: '0.86rem' }}
              />
              <textarea
                rows={3}
                placeholder="Paste your answers to Parts A–D or key workflow takeaways here..."
                value={assignmentNotes}
                onChange={(e) => setAssignmentNotes(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '0.7rem', fontSize: '0.86rem', fontFamily: 'inherit' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ fontSize: '0.83rem', fontWeight: 700, color: assignmentStatus.startsWith('error:') ? '#dc2626' : '#059669' }}>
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

          {/* 9. Interview Preparation (10 Expandable Q&As) */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={HelpCircle}
              title="Interview Preparation: 10 Beginner Questions & Simple Answers"
              subtitle="Expand each card to review clear answers on hallucination, bias, automation, HITL, and privacy."
            />
            <div style={{ display: 'grid', gap: '0.55rem' }}>
              {DAY2_INTERVIEW_QA.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      style={{ width: '100%', textAlign: 'left', border: 'none', background: isOpen ? '#eff6ff' : '#f8fafc', padding: '0.85rem 1.05rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                    >
                      <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>Q{idx + 1}. {item.q}</strong>
                      {isOpen ? <ChevronUp size={17} color="#2563eb" /> : <ChevronDown size={17} color="#64748b" />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0.85rem 1.05rem', borderTop: '1px solid #e2e8f0', fontSize: '0.87rem', color: '#334155', lineHeight: 1.6 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 10. AI Glossary (15 Terms) */}
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={BookOpen}
                title="AI Glossary: 15 Important Terms"
                subtitle="Search and revise key terminology introduced on Day 2."
              />
              <div style={{ position: 'relative', minWidth: '220px' }}>
                <Search size={15} color="#64748b" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter 15 terms..."
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  style={{ width: '100%', padding: '0.45rem 0.75rem 0.45rem 2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))', gap: '0.75rem' }}>
              {DAY2_GLOSSARY.filter(g =>
                `${g.term} ${g.def}`.toLowerCase().includes(glossarySearch.trim().toLowerCase())
              ).map((g) => (
                <div key={g.term} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem' }}>
                  <strong style={{ color: '#1d4ed8', fontSize: '0.88rem', display: 'block', marginBottom: '3px' }}>{g.term}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>{g.def}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d2_practical')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Practical Activities
            </button>
            <button className="btn btn-primary" onClick={() => completeAndNext('d2_project_assignment', 'd2_quiz_summary')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Complete &amp; Next: 20-MCQ Quiz &amp; Day 2 Summary <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 7: INTERACTIVE 20-MCQ QUIZ & DAY 2 SUMMARY */}
      {activeTab === 'd2_quiz_summary' && (
        <div>
          <div style={BOX_STYLE}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
              <SectionHeading
                icon={CheckCircle}
                title="Day 2 Interactive Quiz: 20 Questions"
                subtitle="Answers remain hidden until you submit. Answer all 20 questions, view your score, review mistakes, or retry."
                color="#2563eb"
              />
              {quizSubmitted ? (
                <div style={{ background: quizPercent >= 70 ? '#dcfce7' : '#fef3c7', color: quizPercent >= 70 ? '#166534' : '#92400e', border: `1px solid ${quizPercent >= 70 ? '#86efac' : '#fde68a'}`, padding: '0.55rem 1rem', borderRadius: '10px', fontWeight: 900, fontSize: '0.95rem' }}>
                  Score: {quizScore} / {DAY2_MCQS.length} ({quizPercent}%)
                </div>
              ) : (
                <div style={{ background: '#f1f5f9', color: '#334155', padding: '0.5rem 0.95rem', borderRadius: '10px', fontWeight: 700, fontSize: '0.84rem' }}>
                  Answered: {answeredCount} / {DAY2_MCQS.length}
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
                    Review Incorrect Only ({DAY2_MCQS.length - quizScore})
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
              {DAY2_MCQS.map((item, qIdx) => {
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
                {answeredCount < DAY2_MCQS.length && (
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    Please answer remaining {DAY2_MCQS.length - answeredCount} question(s) to submit.
                  </span>
                )}
                <button
                  type="button"
                  disabled={answeredCount < DAY2_MCQS.length}
                  onClick={handleQuizSubmit}
                  className="btn btn-primary"
                  style={{ opacity: answeredCount < DAY2_MCQS.length ? 0.55 : 1, cursor: answeredCount < DAY2_MCQS.length ? 'not-allowed' : 'pointer' }}
                >
                  Submit Quiz ({answeredCount}/{DAY2_MCQS.length})
                </button>
              </div>
            )}
          </div>

          {/* 11. Day 2 Summary */}
          <div style={BOX_STYLE}>
            <SectionHeading
              icon={Lightbulb}
              title="Day 2 Summary & Revision Notes"
              subtitle="Complete recap of tools, business applications, limitations, practicals, and your mini project."
              color="#059669"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Key Takeaways</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY2_SUMMARY.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Skills Acquired &amp; Learning Outcomes</strong>
                <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                  {DAY2_SUMMARY.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: '#1d4ed8', lineHeight: 1.5 }}>
                  {DAY2_SUMMARY.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1rem' }}>
                <strong style={{ color: '#166534', display: 'block', marginBottom: '0.4rem' }}>Practical Activities Completed (120 Mins)</strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: '#14532d', lineHeight: 1.55 }}>
                  {DAY2_SUMMARY.practicalsCompleted.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
                <strong style={{ color: '#0f172a', display: 'block', marginBottom: '0.4rem' }}>Tools Explored &amp; Mini Project Summary</strong>
                <div style={{ marginBottom: '0.55rem' }}><strong>12 Tools:</strong> {DAY2_SUMMARY.toolsExplored}</div>
                <div><strong>Mini Project:</strong> {DAY2_SUMMARY.miniProjectSummary}</div>
              </div>
            </div>

            <div style={HIGHLIGHT_DEF_STYLE}>
              <strong>Important Revision Points:</strong>
              <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                {DAY2_SUMMARY.revisionPoints.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => goSection('d2_project_assignment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16} /> Back: Mini Project &amp; Assignment
            </button>
            <button
              className="btn btn-primary"
              onClick={() => markSectionDone('d2_quiz_summary', true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: isSectionCompleted('d2_quiz_summary') ? '#059669' : undefined }}
            >
              <CheckCircle size={16} /> {isSectionCompleted('d2_quiz_summary') ? 'Day 2 Completed' : 'Mark Day 2 Completed'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
