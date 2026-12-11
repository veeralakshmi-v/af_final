import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Play, Bot, FileText, CheckCircle, HelpCircle, 
  ArrowRight, Sparkles, Check, ClipboardList, Target, Terminal,
  Briefcase, RefreshCw, Send, Lock, Unlock, AlertTriangle,
  Award, MessageSquare, Clock, ShieldAlert, RotateCcw
} from 'lucide-react';
import { tallyDaysData } from './tallyCourseData';
import { 
  getAssignmentValidations, 
  saveAssignmentValidation, 
  isModuleLocked, 
  getLockReason,
  getModuleConfig
} from '../../utils/htmlCssLocking';

export default function TallyCourseDay({ 
  dayId, 
  activeTab: propActiveTab, 
  onNavigate, 
  openAITutor, 
  onSubmitTask, 
  activeModuleId,
  session 
}) {
  const effectiveDayId = 
    dayId === 'tally_prime_module1' || dayId === 'tally_module1' || dayId === 'day1' ? 'day1' :
    dayId === 'tally_prime_module2' || dayId === 'tally_module2' || dayId === 'day2' ? 'day2' :
    dayId === 'tally_prime_module3' || dayId === 'tally_module3' || dayId === 'day3' ? 'day3' :
    dayId === 'tally_prime_module4' || dayId === 'tally_module4' || dayId === 'day4' ? 'day4' :
    dayId === 'tally_prime_project1' || dayId === 'tally_project1' ? 'tally_project1' :
    dayId === 'tally_prime_module5' || dayId === 'tally_module5' || dayId === 'day5' ? 'day5' :
    dayId === 'tally_prime_module6' || dayId === 'tally_module6' || dayId === 'day6' ? 'day6' :
    dayId === 'tally_prime_module7' || dayId === 'tally_module7' || dayId === 'day7' ? 'day7' :
    dayId === 'tally_prime_module8' || dayId === 'tally_module8' || dayId === 'day8' ? 'day8' :
    dayId === 'tally_prime_module9' || dayId === 'tally_module9' || dayId === 'day9' ? 'day9' :
    dayId === 'tally_prime_project2' || dayId === 'tally_project2' || dayId === 'tally_prime_module10' || dayId === 'day10' ? 'day10' :
    dayId === 'tally_prime_module11' || dayId === 'tally_module11' || dayId === 'day11' ? 'day11' :
    dayId === 'tally_prime_module12' || dayId === 'tally_module12' || dayId === 'day12' ? 'day12' :
    dayId === 'tally_prime_module13' || dayId === 'tally_module13' || dayId === 'day13' ? 'day13' :
    dayId === 'tally_prime_module14' || dayId === 'tally_module14' || dayId === 'day14' ? 'day14' :
    dayId === 'tally_prime_project3' || dayId === 'tally_project3' || dayId === 'tally_prime_module15' || dayId === 'day15' ? 'day15' :
    dayId === 'tally_prime_module16' || dayId === 'tally_module16' || dayId === 'day16' ? 'day16' :
    dayId === 'tally_prime_module17' || dayId === 'tally_module17' || dayId === 'day17' ? 'day17' :
    dayId === 'tally_prime_module18' || dayId === 'tally_module18' || dayId === 'day18' ? 'day18' :
    dayId === 'tally_prime_module19' || dayId === 'tally_module19' || dayId === 'day19' ? 'day19' :
    dayId === 'tally_prime_project4' || dayId === 'tally_project4' || dayId === 'tally_prime_module20' || dayId === 'day20' ? 'day20' :
    dayId === 'tally_prime_module21' || dayId === 'tally_module21' || dayId === 'day21' ? 'day21' :
    dayId === 'tally_prime_module22' || dayId === 'tally_module22' || dayId === 'day22' ? 'day22' :
    dayId === 'tally_prime_module23' || dayId === 'tally_module23' || dayId === 'day23' ? 'day23' :
    dayId === 'tally_prime_module24' || dayId === 'tally_module24' || dayId === 'day24' ? 'day24' :
    dayId === 'tally_prime_project5' || dayId === 'tally_project5' || dayId === 'tally_prime_module25' || dayId === 'day25' ? 'day25' :
    dayId === 'tally_prime_module26' || dayId === 'tally_module26' || dayId === 'day26' ? 'day26' :
    dayId === 'tally_prime_module27' || dayId === 'tally_module27' || dayId === 'day27' ? 'day27' :
    dayId === 'tally_prime_module28' || dayId === 'tally_module28' || dayId === 'day28' ? 'day28' :
    dayId === 'tally_prime_module29' || dayId === 'tally_module29' || dayId === 'day29' ? 'day29' :
    dayId === 'tally_prime_project6' || dayId === 'tally_project6' || dayId === 'tally_prime_module30' || dayId === 'day30' ? 'day30' :
    dayId === 'tally_prime_final_project' || dayId === 'tally_final_project' || dayId === 'tally_prime_module31' || dayId === 'day31' ? 'day31' :
    (dayId || 'day1');

  const currentModuleId = activeModuleId || (
    effectiveDayId === 'day1' ? 'tally_prime_module1' :
    effectiveDayId === 'day2' ? 'tally_prime_module2' :
    effectiveDayId === 'day3' ? 'tally_prime_module3' :
    effectiveDayId === 'day4' ? 'tally_prime_module4' :
    effectiveDayId === 'tally_project1' ? 'tally_prime_project1' :
    effectiveDayId === 'day5' ? 'tally_prime_module5' :
    effectiveDayId === 'day6' ? 'tally_prime_module6' :
    effectiveDayId === 'day7' ? 'tally_prime_module7' :
    effectiveDayId === 'day8' ? 'tally_prime_module8' :
    effectiveDayId === 'day9' ? 'tally_prime_module9' :
    effectiveDayId === 'day10' ? 'tally_prime_project2' :
    effectiveDayId === 'day11' ? 'tally_prime_module11' :
    effectiveDayId === 'day12' ? 'tally_prime_module12' :
    effectiveDayId === 'day13' ? 'tally_prime_module13' :
    effectiveDayId === 'day14' ? 'tally_prime_module14' :
    effectiveDayId === 'day15' ? 'tally_prime_project3' :
    effectiveDayId === 'day16' ? 'tally_prime_module16' :
    effectiveDayId === 'day17' ? 'tally_prime_module17' :
    effectiveDayId === 'day18' ? 'tally_prime_module18' :
    effectiveDayId === 'day19' ? 'tally_prime_module19' :
    effectiveDayId === 'day20' ? 'tally_prime_project4' :
    effectiveDayId === 'day21' ? 'tally_prime_module21' :
    effectiveDayId === 'day22' ? 'tally_prime_module22' :
    effectiveDayId === 'day23' ? 'tally_prime_module23' :
    effectiveDayId === 'day24' ? 'tally_prime_module24' :
    effectiveDayId === 'day25' ? 'tally_prime_project5' :
    effectiveDayId === 'day26' ? 'tally_prime_module26' :
    effectiveDayId === 'day27' ? 'tally_prime_module27' :
    effectiveDayId === 'day28' ? 'tally_prime_module28' :
    effectiveDayId === 'day29' ? 'tally_prime_module29' :
    effectiveDayId === 'day30' ? 'tally_prime_project6' :
    effectiveDayId === 'day31' ? 'tally_prime_final_project' :
    'tally_prime_module1'
  );

  const dayData = tallyDaysData[effectiveDayId] || tallyDaysData['day1'];
  const moduleConfig = getModuleConfig('tally_prime', currentModuleId);

  // User session
  const currentUser = (() => {
    if (session) return session;
    try {
      const raw = localStorage.getItem('lms_user_session');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  })();

  const isStaff = Boolean(currentUser && (currentUser.role === 'staff' || currentUser.role === 'admin' || currentUser.role === 'instructor'));

  // Assignment Validation & Locking State
  const [validations, setValidations] = useState(getAssignmentValidations());
  const currentValidation = validations[currentModuleId] || {};

  // Form State
  const [submissionNotes, setSubmissionNotes] = useState(currentValidation.submissionNotes || '');
  const [studentFeedback, setStudentFeedback] = useState(currentValidation.studentFeedback || '');
  const [staffFeedbackInput, setStaffFeedbackInput] = useState(currentValidation.staffFeedback || '');
  const [feedbackError, setFeedbackError] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  useEffect(() => {
    const handleSync = () => {
      setValidations(getAssignmentValidations());
    };
    window.addEventListener('html_css_validation_changed', handleSync);
    return () => window.removeEventListener('html_css_validation_changed', handleSync);
  }, []);

  useEffect(() => {
    const rec = validations[currentModuleId] || {};
    setSubmissionNotes(rec.submissionNotes || '');
    setStudentFeedback(rec.studentFeedback || '');
    setStaffFeedbackInput(rec.staffFeedback || '');
  }, [currentModuleId]);

  const renderSectionIcon = (iconName, color) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen size={20} color={color} />;
      case 'ClipboardList': return <ClipboardList size={20} color={color} />;
      case 'RefreshCw': return <RefreshCw size={20} color={color} />;
      case 'Briefcase': return <Briefcase size={20} color={color} />;
      case 'Bot': return <Bot size={20} color={color} />;
      default: return <BookOpen size={20} color={color} />;
    }
  };
  
  const dayBadgeMap = {
    day1: 'Day 3', day2: 'Day 4', day3: 'Day 5', day4: 'Day 6',
    tally_project1: 'Mini Project',
    day5: 'Day 7', day6: 'Day 8', day7: 'Day 9', day8: 'Day 10', day9: 'Day 11',
    day10: 'Day 12', day11: 'Day 13', day12: 'Day 14', day13: 'Day 15', day14: 'Day 16',
    day15: 'Day 17', day16: 'Day 18', day17: 'Day 19', day18: 'Day 20', day19: 'Day 21',
    day20: 'Day 22', day21: 'Day 23', day22: 'Day 24', day23: 'Day 25', day24: 'Day 26',
    day25: 'Day 27', day26: 'Day 28', day27: 'Day 29', day28: 'Day 30', day29: 'Day 31',
    day30: 'Day 32', day31: 'Final Project & Assessment'
  };
  const displayDayBadge = dayBadgeMap[effectiveDayId] || effectiveDayId;

  const normalizeTab = (t) => (!t || t === 'ai_activity' || (effectiveDayId === 'day1' && t === 'assignment') ? 'overview' : t);
  const [activeTab, setActiveTab] = useState(normalizeTab(propActiveTab));
  
  // Interactive Quiz States
  const [quizSelected, setQuizSelected] = useState({});
  const [quizChecked, setQuizChecked] = useState({});
  const [reflectionChecks, setReflectionChecks] = useState({});
  const [f11Toggles, setF11Toggles] = useState({ 0: true, 1: true, 2: true });
  const [revealedJournals, setRevealedJournals] = useState({});
  const [revealedSums, setRevealedSums] = useState({});
  const [groupFilter, setGroupFilter] = useState('all');

  // Interactive GST Lab & Interactive Practice Sums State
  const [gstCalcAmount, setGstCalcAmount] = useState('40000');
  const [gstCalcRate, setGstCalcRate] = useState(18);
  const [gstCalcSupply, setGstCalcSupply] = useState('intra'); // 'intra' | 'inter' | 'ut'
  const [itcBuyPrice, setItcBuyPrice] = useState('30000');
  const [itcSellPrice, setItcSellPrice] = useState('40000');
  const [gstinInput, setGstinInput] = useState('33AAACA1234A1Z5');
  const [selectedGstMenu, setSelectedGstMenu] = useState('gstr_3b');
  const [gstStepFilter, setGstStepFilter] = useState('all');
  const [interactiveInputs, setInteractiveInputs] = useState({});
  const [interactiveChecked, setInteractiveChecked] = useState({});
  const [interactiveShowSteps, setInteractiveShowSteps] = useState({});

  // Sync tab with external prop
  useEffect(() => {
    if (propActiveTab) {
      setActiveTab(normalizeTab(propActiveTab));
    }
  }, [propActiveTab]);

  // Reset page states when effectiveDayId changes
  useEffect(() => {
    setActiveTab(normalizeTab(propActiveTab));
    setQuizSelected({});
    setQuizChecked({});
    setReflectionChecks({});
    setRevealedSums({});
    setGstStepFilter('all');
    setInteractiveInputs({});
    setInteractiveChecked({});
    setInteractiveShowSteps({});
    setFeedbackError(false);
    setIsSubmittedSuccess(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [effectiveDayId]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (onNavigate && currentModuleId) {
      onNavigate(currentModuleId, tabId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuizOption = (qIdx, optIdx) => {
    if (quizChecked[qIdx]) return;
    setQuizSelected(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheckQuizQuestion = (qIdx) => {
    if (quizSelected[qIdx] !== undefined) {
      setQuizChecked(prev => ({ ...prev, [qIdx]: true }));
    }
  };

  const handleResetQuiz = () => {
    setQuizSelected({});
    setQuizChecked({});
  };

  const calculateScore = () => {
    let score = 0;
    dayData.quiz.forEach((item, idx) => {
      if (quizChecked[idx] && quizSelected[idx] === item.ans) {
        score += 1;
      }
    });
    return score;
  };

  const totalChecked = Object.keys(quizChecked).length;
  const currentScore = calculateScore();

  const handleReflectionToggle = (idx) => {
    setReflectionChecks(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const MIN_CHARS = 50;
  const isFeedbackValid = (studentFeedback.trim().length >= MIN_CHARS);

  const handleSubmitAssignment = async (e) => {
    if (e) e.preventDefault();
    if (!isFeedbackValid) {
      setFeedbackError(true);
      return;
    }
    setFeedbackError(false);

    const newRecord = {
      ...currentValidation,
      studentName: currentUser?.name || currentValidation.studentName || 'Tally Student',
      studentAccessCode: currentUser?.accessCode || currentUser?.username || currentValidation.studentAccessCode || 'STUDENT',
      submissionNotes: submissionNotes.trim(),
      studentFeedback: studentFeedback.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: isStaff ? (currentValidation.status || 'approved') : 'pending'
    };

    const updated = saveAssignmentValidation(currentModuleId, newRecord);
    if (updated) {
      setValidations(updated);
    }
    setIsSubmittedSuccess(true);

    // If backend student API exists, record the task
    const targetTallyStudentId = currentUser?.studentId || currentUser?._id || currentUser?.id || currentUser?.accessCode || currentUser?.username;
    if (targetTallyStudentId) {
      try {
        await fetch(`/api/students/${encodeURIComponent(targetTallyStudentId)}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: currentModuleId,
            tabId: 'assignment',
            taskUrl: '',
            taskText: `[Tally Learning Reflection]: ${studentFeedback.trim()}${submissionNotes.trim() ? `\n\n[Solutions / Entry Notes]:\n${submissionNotes.trim()}` : ''}`
          })
        });
      } catch (err) {
        console.error('Task API error:', err);
      }
    }
  };

  const handleStaffApproval = (newStatus) => {
    const updatedRecord = {
      ...currentValidation,
      submissionNotes: submissionNotes.trim() || currentValidation.submissionNotes || '',
      studentFeedback: studentFeedback.trim() || currentValidation.studentFeedback || 'Self-reflection: Completed Tally Prime practical exercises, ledgers, and financial report checks.',
      staffFeedback: staffFeedbackInput.trim(),
      status: newStatus,
      validatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      validatedBy: 'Staff Instructor'
    };

    const updated = saveAssignmentValidation(currentModuleId, updatedRecord);
    if (updated) {
      setValidations(updated);
    }
  };

  // Next Module navigation determination
  const nextModId = moduleConfig?.nextModuleId;
  const nextModTitle = moduleConfig?.nextModuleTitle || 'Next Day';
  const isNextLocked = nextModId ? isModuleLocked('tally_prime', nextModId, validations, currentUser) : false;

  // Dynamic ordered tabs for the active day (keeps Sidebar & top tab strip in sync)
  const dayTabs = (() => {
    const list = [{ id: 'overview', label: 'Visual Concept' }];
    if (effectiveDayId !== 'day1') {
      if (Array.isArray(dayData.gstFormsSections) && dayData.gstFormsSections.length > 0) {
        list.push({ id: 'gst_forms', label: 'Taxable Types, GSTIN & Returns' });
      }
      if (Array.isArray(dayData.gstWorkflowSections) && dayData.gstWorkflowSections.length > 0) {
        list.push({ id: 'gst_workflow', label: 'GST Workflow (8 Steps)' });
      }
      if (Array.isArray(dayData.gstSetupStepsSections) && dayData.gstSetupStepsSections.length > 0) {
        list.push({ id: 'gst_setup_steps', label: dayData.gstSetupStepsMeta?.tabLabel || 'Step 1–4 Setup Visuals' });
      }
      if (Array.isArray(dayData.gstBillingModesSections) && dayData.gstBillingModesSections.length > 0) {
        list.push({ id: 'gst_billing_modes', label: 'Interstate, Composition & Invoice' });
      }
      if (Array.isArray(dayData.gstReturnsPaymentSections) && dayData.gstReturnsPaymentSections.length > 0) {
        list.push({ id: 'gst_returns_payment', label: 'GSTR-1, GSTR-3B, Adjustment & Payment' });
      }
    }
    list.push({ id: 'practical', label: 'Tally Practical' });
    if (effectiveDayId !== 'day1') {
      list.push({ id: 'assignment', label: 'Assignment' });
    }
    list.push({ id: 'quiz', label: 'Quick Quiz' });
    list.push({ id: 'reflection', label: 'Self Check' });
    return list.map((t, idx) => ({ ...t, numberedLabel: `${idx + 1}. ${t.label}` }));
  })();

  const getAdjacentTab = (tabId, offset) => {
    const idx = dayTabs.findIndex(t => t.id === tabId);
    if (idx === -1) return null;
    return dayTabs[idx + offset] || null;
  };

  // Shared renderer for rich GST subtopic sections (intro, comparison, tally_path_cards, tally_table, practical_sums)
  const renderRichSectionCard = (sec, idx) => {
    if (sec.type === 'tally_path_cards') {
      return (
        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#3b82f6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
          {sec.summary && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem', lineHeight: 1.55 }}>{sec.summary}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem' }}>
            {(sec.cards || []).map((c, cIdx) => (
              <div key={cIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderLeft: `4px solid ${c.accent || sec.color || '#3b82f6'}`, borderRadius: '12px', padding: '0.95rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.35rem' }}>{c.heading}</div>
                {c.path && (
                  <div style={{ background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.75rem', padding: '5px 8px', borderRadius: '6px', marginBottom: '0.45rem', lineHeight: 1.4 }}>{c.path}</div>
                )}
                <div style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (sec.type === 'tally_table') {
      return (
        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#8b5cf6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
            <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
            {sec.path && (
              <span style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#334155', fontSize: '0.76rem', fontWeight: 700, padding: '3px 10px', borderRadius: '8px', fontFamily: 'monospace' }}>📍 {sec.path}</span>
            )}
          </div>
          {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}
          <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
            <table style={{ width: '100%', minWidth: '620px', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#1e293b' }}>
                  {(sec.headers || []).map((h, hIdx) => (
                    <th key={hIdx} style={{ padding: '0.7rem 0.9rem', fontWeight: 800 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(sec.rows || []).map((row, rIdx) => (
                  <tr key={rIdx} style={{ borderBottom: '1px solid #f1f5f9', background: rIdx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: '0.6rem 0.9rem', color: cIdx === 0 ? '#0f172a' : '#334155', fontWeight: cIdx === 0 ? 800 : 500, whiteSpace: cIdx === 0 ? 'nowrap' : 'normal' }}>{cell || '—'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
    if (sec.type === 'comparison') {
      return (
        <div key={idx} style={{ background: sec.bgColor || 'white', border: `1px solid ${sec.color}25`, borderRadius: '14px', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {renderSectionIcon(sec.icon, sec.color)} {sec.title}
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'white', padding: '1.2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong style={{ color: sec.color, display: 'block', marginBottom: '0.5rem', fontSize: '1rem' }}>{sec.leftTitle}</strong>
              <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.leftDesc}</p>
            </div>
            <div style={{ background: 'white', padding: '1.2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong style={{ color: '#059669', display: 'block', marginBottom: '0.5rem', fontSize: '1rem' }}>{sec.rightTitle}</strong>
              <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.rightDesc}</p>
            </div>
          </div>
        </div>
      );
    }
    if (sec.type === 'practical_sums') {
      return (
        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#2563eb'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
            <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
            <span style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>Worked Sums</span>
          </div>
          {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {(sec.sums || []).map((sm, smIdx) => (
              <div key={smIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem 1.1rem' }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#1e40af', marginBottom: '0.3rem' }}>{sm.title}</div>
                <div style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 600, marginBottom: '0.5rem', lineHeight: 1.5 }}>{sm.problem}</div>
                <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.55rem 0.75rem', marginBottom: '0.5rem' }}>
                  {(sm.steps || []).map((st, stI) => (
                    <div key={stI} style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5, marginBottom: stI < sm.steps.length - 1 ? '0.25rem' : 0 }}>• {st}</div>
                  ))}
                </div>
                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.45rem 0.75rem', fontSize: '0.85rem', color: '#065f46', fontWeight: 800 }}>✅ Answer: {sm.answer}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div key={idx} style={{ display: 'flex', gap: '1.2rem', background: sec.bgColor || 'white', border: `1px solid ${sec.color || '#059669'}20`, borderRadius: '14px', padding: '1.4rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
        <div style={{ background: `${sec.color || '#059669'}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '42px', height: '42px', borderRadius: '10px', flexShrink: 0 }}>
          {renderSectionIcon(sec.icon, sec.color || '#059669')}
        </div>
        <div>
          <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>{sec.title}</h4>
          <p style={{ margin: 0, color: '#475569', fontSize: '0.94rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.content}</p>
        </div>
      </div>
    );
  };

  const extraSubtopicConfigs = {
    gst_billing_modes: {
      sections: dayData.gstBillingModesSections,
      title: 'Inter-State Supply, Composition Scheme & GST Invoice Types',
      subtitle: 'Master Place of Supply (IGST vs CGST+SGST), Composition Scheme limits & CMP-08, Tax Invoice vs Bill of Supply, Credit/Debit Notes, E-Way Bill & E-Invoicing.',
      icon: <Briefcase size={21} color="#2563eb" />
    },
    gst_returns_payment: {
      sections: dayData.gstReturnsPaymentSections,
      title: 'GSTR-1, GSTR-3B, GST Adjustment (F7) & Payment (F5)',
      subtitle: 'Navigate GSTR-1 & GSTR-3B tables, apply Rule 88A ITC cross-utilization in F7 (Alt + J), and record PMT-06 statutory tax payments in F5 (Alt + S).',
      icon: <ClipboardList size={21} color="#059669" />
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%', paddingBottom: '5rem' }}>
      
      {/* Course Title Banner */}
      <div style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 55%, #0f766e 100%)', padding: '1.8rem', borderRadius: '18px', color: 'white', marginBottom: '1.25rem', boxShadow: '0 10px 24px rgba(5,150,105,0.18)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', background: 'rgba(255,255,255,0.2)', padding: '0.3rem 0.85rem', borderRadius: '20px', display: 'inline-block', marginBottom: '0.7rem' }}>
              📅 {displayDayBadge} of Tally Prime
            </span>
            <h1 style={{ fontSize: '1.7rem', margin: 0, fontWeight: 900, lineHeight: 1.25 }}>{dayData.title}</h1>
          </div>
          {currentValidation?.status === 'approved' && (
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.5rem 1rem', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 700 }}>
              <CheckCircle size={18} color="#86efac" /> Staff Approved
            </div>
          )}
        </div>
      </div>

      {/* Visual Tab Switcher Strip */}
      <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '1.5rem', background: '#ffffff', padding: '0.6rem', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(15,23,42,0.03)' }}>
        {dayTabs.map((tabItem) => {
          const isAct = activeTab === tabItem.id;
          return (
            <button
              key={tabItem.id}
              type="button"
              onClick={() => handleTabChange(tabItem.id)}
              style={{
                flex: '1 1 130px',
                padding: '0.55rem 0.85rem',
                borderRadius: '10px',
                border: isAct ? '1.5px solid #059669' : '1px solid transparent',
                background: isAct ? 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)' : '#f8fafc',
                color: isAct ? '#065f46' : '#475569',
                fontWeight: isAct ? 800 : 600,
                fontSize: '0.86rem',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {tabItem.numberedLabel}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: OVERVIEW & CONCEPT */}
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            {/* Visual Goals Strip */}
            <div style={{ border: '1px solid #d1fae5', borderRadius: '14px', padding: '1.25rem', marginBottom: '1.75rem', background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)' }}>
              <h3 style={{ margin: '0 0 0.85rem 0', color: '#065f46', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', fontWeight: 800 }}>
                <Target size={19} color="#059669" /> Today's Visual Roadmap
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.6rem' }}>
                {dayData.objectives.map((obj, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.6rem 0.8rem', fontSize: '0.88rem', color: '#334155', lineHeight: 1.45 }}>
                    <CheckCircle size={16} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Explanation Sections */}
            <div style={{ marginBottom: '2.25rem' }}>
              <h3 style={{ color: '#0f172a', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={20} color="#059669" /> Interactive Concept Guide
              </h3>
              
              {dayData.explanationSections ? (
                <div style={{ display: 'grid', gap: '1.35rem' }}>
                  {dayData.explanationSections.map((sec, idx) => {
                    if (sec.type === 'timeline') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#059669'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                          <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.92rem', lineHeight: 1.55 }}>{sec.summary}</p>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.6rem', marginBottom: '1.1rem' }}>
                            {(sec.highlights || []).map((hl, hIdx) => (
                              <div key={hIdx} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '0.6rem 0.85rem' }}>
                                <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#047857', textTransform: 'uppercase' }}>{hl.label}</div>
                                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{hl.value}</div>
                              </div>
                            ))}
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '0.7rem' }}>
                            {(sec.milestones || []).map((m, mIdx) => (
                              <div key={mIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.85rem', position: 'relative' }}>
                                <span style={{ display: 'inline-block', background: sec.color || '#059669', color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, padding: '2px 9px', borderRadius: '999px', marginBottom: '0.45rem' }}>
                                  {m.year}
                                </span>
                                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>{m.name}</div>
                                <div style={{ fontSize: '0.81rem', color: '#475569', lineHeight: 1.45 }}>{m.desc}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'org_cards') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#0ea5e9'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.1rem' }}>
                            {(sec.groups || []).map((grp, gIdx) => (
                              <div key={gIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: grp.accent, textTransform: 'uppercase', marginBottom: '0.7rem' }}>{grp.heading}</div>
                                <div style={{ display: 'grid', gap: '0.6rem' }}>
                                  {(grp.items || []).map((item, iIdx) => (
                                    <div key={iIdx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderLeft: `3px solid ${grp.accent}`, borderRadius: '10px', padding: '0.7rem 0.85rem' }}>
                                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                                        <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>{item.title}</strong>
                                        <span style={{ fontSize: '0.72rem', fontWeight: 800, background: `${grp.accent}15`, color: grp.accent, padding: '2px 8px', borderRadius: '999px' }}>{item.badge}</span>
                                      </div>
                                      <div style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.45 }}>{item.desc}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'rules_visual') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#8b5cf6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <h4 style={{ margin: '0 0 0.65rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                          {sec.corePill && (
                            <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', color: '#5b21b6', borderRadius: '10px', padding: '0.6rem 0.9rem', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem' }}>
                              ⚡ {sec.corePill}
                            </div>
                          )}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
                            {(sec.goldenRules || []).map((gr, grIdx) => (
                              <div key={grIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: `3px solid ${gr.color}`, borderRadius: '12px', padding: '0.85rem' }}>
                                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: gr.color, marginBottom: '0.2rem' }}>{gr.type}</div>
                                <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '0.5rem' }}>{gr.who}</div>
                                <div style={{ fontSize: '0.81rem', fontWeight: 700, color: '#1d4ed8', background: '#eff6ff', padding: '4px 8px', borderRadius: '6px', marginBottom: '0.3rem' }}>Dr → {gr.dr}</div>
                                <div style={{ fontSize: '0.81rem', fontWeight: 700, color: '#047857', background: '#ecfdf5', padding: '4px 8px', borderRadius: '6px' }}>Cr → {gr.cr}</div>
                              </div>
                            ))}
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.75rem' }}>
                            {(sec.modernRules || []).map((mr, mrIdx) => (
                              <div key={mrIdx} style={{ background: mr.bg, border: `1px solid ${mr.border}`, borderRadius: '12px', padding: '0.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                                <div>
                                  <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>{mr.label}</div>
                                  <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '2px' }}>{mr.items}</div>
                                </div>
                                <span style={{ fontSize: '0.78rem', fontWeight: 900, color: mr.text, background: '#ffffff', padding: '4px 10px', borderRadius: '8px', border: `1px solid ${mr.border}`, whiteSpace: 'nowrap' }}>{mr.rule}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'setup_steps') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#f59e0b'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <h4 style={{ margin: '0 0 0.9rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
                            {(sec.steps || []).map((st, stIdx) => (
                              <div key={stIdx} style={{ background: stIdx === 3 ? '#fffbeb' : '#f8fafc', border: stIdx === 3 ? '1px solid #fde68a' : '1px solid #e2e8f0', borderRadius: '12px', padding: '0.85rem' }}>
                                <span style={{ display: 'inline-flex', width: '24px', height: '24px', borderRadius: '50%', background: '#d97706', color: '#ffffff', fontSize: '0.78rem', fontWeight: 900, alignItems: 'center', justifyContent: 'center', marginBottom: '0.45rem' }}>{st.num}</span>
                                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>{st.title}</div>
                                <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.45 }}>{st.desc}</div>
                              </div>
                            ))}
                          </div>
                          <div style={{ background: '#0f172a', borderRadius: '12px', padding: '0.9rem 1rem', color: '#ffffff' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase', marginBottom: '0.6rem' }}>⌨️ Essential Keyboard Shortcuts</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                              {(sec.shortcuts || []).map((sc, scIdx) => (
                                <div key={scIdx} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '8px', padding: '5px 10px' }}>
                                  <kbd style={{ background: '#ffffff', color: '#0f172a', padding: '2px 7px', borderRadius: '5px', fontSize: '0.76rem', fontWeight: 900, fontFamily: 'monospace' }}>{sc.keys}</kbd>
                                  <span style={{ fontSize: '0.78rem', color: '#e2e8f0' }}>{sc.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'company_screen') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#ec4899'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <h4 style={{ margin: '0 0 0.9rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem' }}>
                            {/* Mock TallyPrime Company Creation Window */}
                            <div style={{ background: '#0b2545', color: '#e2e8f0', borderRadius: '12px', overflow: 'hidden', border: '2px solid #1d4ed8', fontFamily: 'monospace' }}>
                              <div style={{ background: '#1e3a8a', padding: '0.5rem 0.85rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 800, color: '#ffffff' }}>
                                <span>TallyPrime — Company Creation</span>
                                <span style={{ color: '#93c5fd' }}>Alt + K → Create</span>
                              </div>
                              <div style={{ padding: '0.85rem', display: 'grid', gap: '0.42rem', fontSize: '0.8rem' }}>
                                {(sec.screenFields || []).map((f, fIdx) => (
                                  <div key={fIdx} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', padding: '4px 6px', borderRadius: '4px', background: f.highlight ? 'rgba(250, 204, 21, 0.16)' : 'transparent', borderLeft: f.highlight ? '3px solid #facc15' : '3px solid transparent' }}>
                                    <span style={{ color: '#94a3b8' }}>{f.label}:</span>
                                    <span style={{ color: f.highlight ? '#fde047' : '#f8fafc', fontWeight: f.highlight ? 800 : 600, textAlign: 'right' }}>{f.value}</span>
                                  </div>
                                ))}
                              </div>
                              <div style={{ background: '#172554', padding: '0.45rem 0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', borderTop: '1px solid #1e40af' }}>
                                <span style={{ color: '#86efac' }}>Accept? [ Yes ]</span>
                                <kbd style={{ background: '#fde047', color: '#0f172a', padding: '1px 6px', borderRadius: '4px', fontWeight: 900 }}>Ctrl + A</kbd>
                              </div>
                            </div>

                            {/* Interactive F11 Company Features Preview */}
                            <div style={{ display: 'grid', gap: '0.75rem', alignContent: 'start' }}>
                              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '0.9rem' }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.6rem', display: 'flex', justifyContent: 'space-between' }}>
                                  <span>⚡ F11 Company Features (Click to Toggle)</span>
                                </div>
                                <div style={{ display: 'grid', gap: '0.45rem' }}>
                                  {(sec.featuresList || []).map((feat, ftIdx) => {
                                    const isYes = f11Toggles[ftIdx] !== false;
                                    return (
                                      <button
                                        key={ftIdx}
                                        type="button"
                                        onClick={() => setF11Toggles(prev => ({ ...prev, [ftIdx]: !isYes }))}
                                        style={{ textAlign: 'left', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.5rem 0.7rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}
                                      >
                                        <div>
                                          <div style={{ fontSize: '0.83rem', fontWeight: 800, color: '#0f172a' }}>{feat.name}</div>
                                          <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{feat.tip}</div>
                                        </div>
                                        <span style={{ fontSize: '0.76rem', fontWeight: 800, padding: '2px 9px', borderRadius: '999px', background: isYes ? '#dcfce7' : '#f1f5f9', color: isYes ? '#166534' : '#64748b' }}>
                                          {isYes ? 'Yes' : 'No'}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div style={{ background: '#fdf2f8', border: '1px solid #fbcfe8', borderRadius: '12px', padding: '0.85rem' }}>
                                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#9d174d', marginBottom: '0.35rem' }}>Quick Company Management</div>
                                {(sec.manageTips || []).map((tip, tIdx) => (
                                  <div key={tIdx} style={{ fontSize: '0.8rem', color: '#831843', lineHeight: 1.5 }}>• {tip}</div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'groups_catalog') {
                      const allGroups = sec.groups || [];
                      const filtered = groupFilter === 'primary'
                        ? allGroups.filter(g => g.kind === 'Primary')
                        : groupFilter === 'sub'
                          ? allGroups.filter(g => g.kind === 'Sub-Group')
                          : allGroups;
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#059669'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '0.85rem' }}>
                            <div>
                              <h4 style={{ margin: '0 0 0.3rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                              {sec.path && (
                                <div style={{ display: 'inline-block', background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#334155', fontSize: '0.78rem', fontWeight: 700, padding: '3px 10px', borderRadius: '8px', fontFamily: 'monospace' }}>
                                  📍 {sec.path}
                                </div>
                              )}
                            </div>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {[
                                { id: 'all', label: `All (${allGroups.length})` },
                                { id: 'primary', label: `Primary (${allGroups.filter(g => g.kind === 'Primary').length})` },
                                { id: 'sub', label: `Sub-Groups (${allGroups.filter(g => g.kind === 'Sub-Group').length})` }
                              ].map(fBtn => (
                                <button
                                  key={fBtn.id}
                                  type="button"
                                  onClick={() => setGroupFilter(fBtn.id)}
                                  style={{
                                    padding: '5px 11px',
                                    borderRadius: '8px',
                                    border: groupFilter === fBtn.id ? '1.5px solid #059669' : '1px solid #cbd5e1',
                                    background: groupFilter === fBtn.id ? '#ecfdf5' : '#f8fafc',
                                    color: groupFilter === fBtn.id ? '#065f46' : '#475569',
                                    fontSize: '0.78rem',
                                    fontWeight: 800,
                                    cursor: 'pointer'
                                  }}
                                >
                                  {fBtn.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          {sec.summary && (
                            <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem', lineHeight: 1.55 }}>{sec.summary}</p>
                          )}
                          <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
                            <table style={{ width: '100%', minWidth: '640px', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
                              <thead>
                                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#334155' }}>
                                  <th style={{ padding: '0.7rem 0.9rem', width: '44px', whiteSpace: 'nowrap' }}>#</th>
                                  <th style={{ padding: '0.7rem 0.9rem', whiteSpace: 'nowrap' }}>Group Name</th>
                                  <th style={{ padding: '0.7rem 0.9rem', whiteSpace: 'nowrap' }}>Type / Under</th>
                                  <th style={{ padding: '0.7rem 0.9rem', whiteSpace: 'nowrap' }}>Example</th>
                                  <th style={{ padding: '0.7rem 0.9rem' }}>Use</th>
                                </tr>
                              </thead>
                              <tbody>
                                {filtered.map((g, gIdx) => {
                                  const isPrimary = g.kind === 'Primary';
                                  return (
                                    <tr key={g.name} style={{ borderBottom: '1px solid #f1f5f9', background: gIdx % 2 === 0 ? '#ffffff' : '#fafafa', verticalAlign: 'middle' }}>
                                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 700, color: '#64748b', whiteSpace: 'nowrap' }}>{gIdx + 1}</td>
                                      <td style={{ padding: '0.65rem 0.9rem', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap' }}>{g.name}</td>
                                      <td style={{ padding: '0.65rem 0.9rem', whiteSpace: 'nowrap' }}>
                                        <span style={{
                                          display: 'inline-block',
                                          padding: '3px 9px',
                                          borderRadius: '6px',
                                          fontSize: '0.74rem',
                                          fontWeight: 700,
                                          whiteSpace: 'nowrap',
                                          border: isPrimary ? '1px solid #bfdbfe' : '1px solid #e2e8f0',
                                          background: isPrimary ? '#eff6ff' : '#f8fafc',
                                          color: isPrimary ? '#1d4ed8' : '#475569'
                                        }}>
                                          {isPrimary ? g.under : `↳ ${g.under}`}
                                        </span>
                                      </td>
                                      <td style={{ padding: '0.65rem 0.9rem', color: '#047857', fontWeight: 600 }}>{g.example}</td>
                                      <td style={{ padding: '0.65rem 0.9rem', color: '#475569', lineHeight: 1.45 }}>{g.use}</td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'tally_path_cards') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#3b82f6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                          {sec.summary && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem', lineHeight: 1.55 }}>{sec.summary}</p>}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem' }}>
                            {(sec.cards || []).map((c, cIdx) => (
                              <div key={cIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderLeft: `4px solid ${c.accent || sec.color || '#3b82f6'}`, borderRadius: '12px', padding: '0.95rem' }}>
                                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.35rem' }}>{c.heading}</div>
                                {c.path && (
                                  <div style={{ background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.75rem', padding: '5px 8px', borderRadius: '6px', marginBottom: '0.45rem', lineHeight: 1.4 }}>
                                    {c.path}
                                  </div>
                                )}
                                <div style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{c.desc}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'tally_table') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#8b5cf6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
                            <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                            {sec.path && (
                              <span style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#334155', fontSize: '0.76rem', fontWeight: 700, padding: '3px 10px', borderRadius: '8px', fontFamily: 'monospace' }}>
                                📍 {sec.path}
                              </span>
                            )}
                          </div>
                          {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}
                          <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                              <thead>
                                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#1e293b' }}>
                                  {(sec.headers || []).map((h, hIdx) => (
                                    <th key={hIdx} style={{ padding: '0.65rem 0.85rem', fontWeight: 800 }}>{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {(sec.rows || []).map((row, rIdx) => {
                                  const isTotalRow = String(row[0]).toLowerCase() === 'total';
                                  return (
                                    <tr key={rIdx} style={{ borderBottom: '1px solid #f1f5f9', background: isTotalRow ? '#ecfdf5' : (rIdx % 2 === 0 ? '#ffffff' : '#fafafa'), fontWeight: isTotalRow ? 900 : 500 }}>
                                      {row.map((cell, cIdx) => (
                                        <td key={cIdx} style={{ padding: '0.55rem 0.85rem', color: isTotalRow ? '#065f46' : (cIdx === 0 ? '#0f172a' : '#334155'), fontWeight: cIdx === 0 || isTotalRow ? 700 : 500 }}>
                                          {cell || '—'}
                                        </td>
                                      ))}
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'image_card') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: `4px solid ${sec.color || '#059669'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                          <h4 style={{ margin: '0 0 0.45rem 0', color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{sec.title}</h4>
                          {sec.subtitle && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.88rem', lineHeight: 1.55 }}>{sec.subtitle}</p>}
                          <div style={{ display: 'flex', justifyContent: 'center', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.85rem' }}>
                            <img
                              src={sec.image}
                              alt={sec.alt || sec.title}
                              style={{ maxWidth: '580px', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: '0 6px 18px rgba(15,23,42,0.08)', display: 'block' }}
                            />
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'tally_gst_reports_menu') {
                  const allItems = (sec.menuGroups || []).flatMap(grp => grp.items || []);
                  const activeItem = allItems.find(it => it.id === selectedGstMenu) || allItems.find(it => it.id === sec.defaultSelected) || allItems[0];

                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #1d5fa7', borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.45rem' }}>
                        <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{sec.title}</h4>
                        {sec.path && (
                          <span style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#334155', fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px', borderRadius: '8px', fontFamily: 'monospace' }}>
                            📍 {sec.path}
                          </span>
                        )}
                      </div>
                      {sec.subtitle && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.1rem', alignItems: 'start' }}>
                        {/* Authentic Tally Prime Blue/Yellow GST Reports Menu */}
                        <div style={{ border: '2px solid #93c5fd', borderRadius: '10px', overflow: 'hidden', background: '#edf4fc', fontFamily: 'system-ui, -apple-system, sans-serif', boxShadow: '0 4px 12px rgba(29,95,167,0.08)' }}>
                          <div style={{ background: '#1d5fa7', color: '#ffffff', padding: '6px 14px', fontSize: '0.86rem', fontWeight: 700, letterSpacing: '0.01em' }}>
                            <div style={{ fontSize: '0.7rem', color: '#bfdbfe', fontStyle: 'italic' }}>Statutory Reports</div>
                            GST Reports
                          </div>
                          <div style={{ padding: '0.55rem 0' }}>
                            {(sec.menuGroups || []).map((grp, gIdx) => (
                              <div key={grp.heading} style={{ marginTop: gIdx > 0 ? '0.65rem' : '0.15rem' }}>
                                <div style={{ padding: '2px 16px', fontSize: '0.7rem', fontWeight: 800, color: '#608ec2', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                                  {grp.heading}
                                </div>
                                {(grp.items || []).map((item) => {
                                  const isSelected = activeItem?.id === item.id;
                                  return (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => setSelectedGstMenu(item.id)}
                                      style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        border: 'none',
                                        background: isSelected ? '#fbbf24' : 'transparent',
                                        padding: '4px 16px',
                                        fontSize: '0.86rem',
                                        fontWeight: isSelected ? 700 : 500,
                                        color: '#0f172a',
                                        cursor: 'pointer',
                                        display: 'block'
                                      }}
                                    >
                                      {Array.isArray(item.displayParts) ? (
                                        <>
                                          {item.displayParts[0]}
                                          <strong style={{ color: isSelected ? '#0f172a' : '#1d5fa7' }}>{item.displayParts[1]}</strong>
                                          {item.displayParts[2]}
                                        </>
                                      ) : (
                                        <>
                                          {item.prefix}
                                          <strong style={{ color: isSelected ? '#0f172a' : '#1d5fa7' }}>{item.keyChar}</strong>
                                          {item.suffix}
                                        </>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            ))}
                            <div style={{ marginTop: '0.75rem', padding: '4px 16px', fontSize: '0.85rem', color: '#475569' }}>
                              <strong style={{ color: '#1d5fa7' }}>Q</strong>uit (Esc)
                            </div>
                          </div>
                        </div>

                        {/* Right Side: Interactive Detail Card for Selected Menu Option */}
                        {activeItem && (
                          <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1.15rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.6rem' }}>
                              <span style={{ background: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d', padding: '3px 10px', borderRadius: '999px', fontSize: '0.74rem', fontWeight: 800 }}>
                                SELECTED MENU ITEM
                              </span>
                              <span style={{ background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.75rem', fontWeight: 700, padding: '3px 9px', borderRadius: '6px' }}>
                                Shortcut: {activeItem.path}
                              </span>
                            </div>
                            <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '1.05rem', fontWeight: 900, color: '#0f172a' }}>
                              {Array.isArray(activeItem.displayParts)
                                ? activeItem.displayParts.join('')
                                : `${activeItem.prefix}${activeItem.keyChar}${activeItem.suffix}`}
                            </h5>
                            <p style={{ margin: '0 0 0.9rem 0', fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
                              {activeItem.summary}
                            </p>
                            <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '0.65rem 0.8rem', fontSize: '0.8rem', color: '#1e40af', fontWeight: 700 }}>
                              💡 Tip: From Gateway of Tally, press <strong>D → O → G</strong> to open GST Reports, then press <strong style={{ fontFamily: 'monospace' }}>{activeItem.keyChar}</strong> directly!
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                if (sec.type === 'practical_sums') {
                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#2563eb'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
                            <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                            <span style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                              Worked Sums
                            </span>
                          </div>
                          {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}
                          <div style={{ display: 'grid', gap: '0.85rem' }}>
                            {(sec.sums || []).map((sm, smIdx) => (
                              <div key={smIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem 1.1rem' }}>
                                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#1e40af', marginBottom: '0.3rem' }}>{sm.title}</div>
                                <div style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 600, marginBottom: '0.5rem', lineHeight: 1.5 }}>{sm.problem}</div>
                                <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.55rem 0.75rem', marginBottom: '0.5rem' }}>
                                  {(sm.steps || []).map((st, stI) => (
                                    <div key={stI} style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5, marginBottom: stI < sm.steps.length - 1 ? '0.25rem' : 0 }}>• {st}</div>
                                  ))}
                                </div>
                                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.45rem 0.75rem', fontSize: '0.85rem', color: '#065f46', fontWeight: 800 }}>
                                  ✅ Answer: {sm.answer}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'gst_interactive_lab') {
                      const cleanAmtStr = (v) => v.replace(/[^\d]/g, '').replace(/^0+(?=\d)/, '');
                      const base = Number(gstCalcAmount) || 0;
                      const rate = Number(gstCalcRate) || 0;
                      const totalTax = Math.round((base * rate) / 100);
                      const halfTax = Math.round((base * (rate / 2)) / 100);
                      const grandTotal = base + totalTax;

                      const buyBase = Number(itcBuyPrice) || 0;
                      const sellBase = Number(itcSellPrice) || 0;
                      const inputGstPaid = Math.round((buyBase * rate) / 100);
                      const outputGstColl = Math.round((sellBase * rate) / 100);
                      const netPayable = outputGstColl - inputGstPaid;
                      const shopProfit = sellBase - buyBase;

                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #059669', borderRadius: '16px', padding: '1.45rem', boxShadow: '0 6px 18px rgba(15,23,42,0.04)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.45rem' }}>
                            <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 900, fontSize: '1.14rem' }}>{sec.title}</h4>
                            <span style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #6ee7b7', fontSize: '0.75rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                              LIVE INTERACTIVE SANDBOX
                            </span>
                          </div>
                          {sec.subtitle && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}

                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.1rem' }}>
                            {/* Left: Live GST Invoice Calculator */}
                            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1.15rem' }}>
                              <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0f172a', marginBottom: '0.75rem' }}>
                                🧾 1. How GST Splits on One Bill
                              </div>

                              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                                Bill Amount Before Tax (₹)
                              </label>
                              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  value={gstCalcAmount}
                                  onChange={(e) => setGstCalcAmount(cleanAmtStr(e.target.value))}
                                  placeholder="0"
                                  style={{ flex: '1 1 120px', padding: '0.5rem 0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.92rem', fontWeight: 700, background: '#ffffff' }}
                                />
                                {[10000, 40000, 150000].map(preset => (
                                  <button
                                    key={preset}
                                    type="button"
                                    onClick={() => setGstCalcAmount(String(preset))}
                                    style={{
                                      padding: '4px 9px',
                                      borderRadius: '7px',
                                      border: Number(gstCalcAmount) === preset ? '1.5px solid #059669' : '1px solid #cbd5e1',
                                      background: Number(gstCalcAmount) === preset ? '#d1fae5' : '#ffffff',
                                      color: Number(gstCalcAmount) === preset ? '#065f46' : '#475569',
                                      fontSize: '0.75rem',
                                      fontWeight: 700,
                                      cursor: 'pointer'
                                    }}
                                  >
                                    ₹{preset.toLocaleString('en-IN')}
                                  </button>
                                ))}
                              </div>

                              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                                Where is the Customer?
                              </label>
                              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                                {[
                                  { id: 'intra', label: 'Same State (CGST+SGST)' },
                                  { id: 'inter', label: 'Other State (IGST)' },
                                  { id: 'ut', label: 'Union Territory (UTGST)' }
                                ].map(opt => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setGstCalcSupply(opt.id)}
                                    style={{
                                      flex: '1 1 auto',
                                      padding: '5px 8px',
                                      borderRadius: '8px',
                                      border: gstCalcSupply === opt.id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                                      background: gstCalcSupply === opt.id ? '#eff6ff' : '#ffffff',
                                      color: gstCalcSupply === opt.id ? '#1d4ed8' : '#475569',
                                      fontSize: '0.75rem',
                                      fontWeight: 800,
                                      cursor: 'pointer'
                                    }}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>

                              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                                GST Rate (%)
                              </label>
                              <div style={{ display: 'flex', gap: '6px', marginBottom: '0.9rem' }}>
                                {[5, 12, 18, 28].map(r => (
                                  <button
                                    key={r}
                                    type="button"
                                    onClick={() => setGstCalcRate(r)}
                                    style={{
                                      flex: 1,
                                      padding: '5px 0',
                                      borderRadius: '8px',
                                      border: gstCalcRate === r ? '1.5px solid #7c3aed' : '1px solid #cbd5e1',
                                      background: gstCalcRate === r ? '#f5f3ff' : '#ffffff',
                                      color: gstCalcRate === r ? '#6d28d9' : '#475569',
                                      fontSize: '0.8rem',
                                      fontWeight: 800,
                                      cursor: 'pointer'
                                    }}
                                  >
                                    {r}%
                                  </button>
                                ))}
                              </div>

                              {/* Output Bill Breakdown */}
                              <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.8rem 0.95rem', fontSize: '0.85rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#475569' }}>
                                  <span>Item Price (Base Value)</span>
                                  <strong>₹{base.toLocaleString('en-IN')}</strong>
                                </div>
                                {gstCalcSupply === 'inter' ? (
                                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#2563eb', fontWeight: 700 }}>
                                    <span>IGST @ {rate}% (Full tax in 1 head)</span>
                                    <span>₹{totalTax.toLocaleString('en-IN')}</span>
                                  </div>
                                ) : (
                                  <>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#059669', fontWeight: 700 }}>
                                      <span>CGST @ {rate / 2}% (Half to Centre)</span>
                                      <span>₹{halfTax.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#059669', fontWeight: 700 }}>
                                      <span>{gstCalcSupply === 'ut' ? 'UTGST' : 'SGST'} @ {rate / 2}% (Half to {gstCalcSupply === 'ut' ? 'UT' : 'State'})</span>
                                      <span>₹{halfTax.toLocaleString('en-IN')}</span>
                                    </div>
                                  </>
                                )}
                                <div style={{ borderTop: '1.5px dashed #cbd5e1', paddingTop: '6px', marginTop: '6px', display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '0.94rem', color: '#0f172a' }}>
                                  <span>Final Bill Customer Pays</span>
                                  <span style={{ color: '#047857' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
                                </div>
                              </div>
                            </div>

                            {/* Right: Ultra-Simple Buy vs Sell Input Tax Credit (ITC) Simulator */}
                            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1.15rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                              <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '0.5rem' }}>
                                  <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0f172a' }}>
                                    ⚖️ 2. How ITC Saves Double Tax (Buy → Sell)
                                  </div>
                                  <div style={{ display: 'flex', gap: '4px' }}>
                                    {[
                                      { label: '₹30k→₹40k', b: '30000', s: '40000' },
                                      { label: '₹1L→₹1.5L', b: '100000', s: '150000' }
                                    ].map(ex => (
                                      <button
                                        key={ex.label}
                                        type="button"
                                        onClick={() => { setItcBuyPrice(ex.b); setItcSellPrice(ex.s); }}
                                        style={{
                                          padding: '2px 7px',
                                          borderRadius: '6px',
                                          border: itcBuyPrice === ex.b && itcSellPrice === ex.s ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                                          background: itcBuyPrice === ex.b && itcSellPrice === ex.s ? '#eff6ff' : '#ffffff',
                                          color: '#1e40af',
                                          fontSize: '0.72rem',
                                          fontWeight: 700,
                                          cursor: 'pointer'
                                        }}
                                      >
                                        {ex.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
                                  In business, you <strong>subtract</strong> the GST you already paid while buying from the GST you collected while selling (using <strong>{rate}%</strong> GST):
                                </p>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', marginBottom: '0.85rem' }}>
                                  <div>
                                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '3px' }}>
                                      1. Bought Stock For (₹)
                                    </label>
                                    <input
                                      type="text"
                                      inputMode="numeric"
                                      value={itcBuyPrice}
                                      onChange={(e) => setItcBuyPrice(cleanAmtStr(e.target.value))}
                                      placeholder="0"
                                      style={{ width: '100%', padding: '0.48rem 0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', fontWeight: 700, background: '#ffffff', boxSizing: 'border-box' }}
                                    />
                                    <div style={{ fontSize: '0.74rem', color: '#2563eb', fontWeight: 700, marginTop: '3px' }}>
                                      Paid Input GST ({rate}%): ₹{inputGstPaid.toLocaleString('en-IN')}
                                    </div>
                                  </div>
                                  <div>
                                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '3px' }}>
                                      2. Sold Stock For (₹)
                                    </label>
                                    <input
                                      type="text"
                                      inputMode="numeric"
                                      value={itcSellPrice}
                                      onChange={(e) => setItcSellPrice(cleanAmtStr(e.target.value))}
                                      placeholder="0"
                                      style={{ width: '100%', padding: '0.48rem 0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', fontWeight: 700, background: '#ffffff', boxSizing: 'border-box' }}
                                    />
                                    <div style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 700, marginTop: '3px' }}>
                                      Collected Output ({rate}%): ₹{outputGstColl.toLocaleString('en-IN')}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div style={{ background: netPayable >= 0 ? '#ecfdf5' : '#eff6ff', border: `1px solid ${netPayable >= 0 ? '#a7f3d0' : '#bfdbfe'}`, borderRadius: '10px', padding: '0.8rem 0.95rem', fontSize: '0.84rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#334155', marginBottom: '3px' }}>
                                  <span>Tax Collected on Sale (Output):</span>
                                  <strong>₹{outputGstColl.toLocaleString('en-IN')}</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2563eb', marginBottom: '5px' }}>
                                  <span>Less Tax Paid on Buy (ITC Credit):</span>
                                  <strong>− ₹{inputGstPaid.toLocaleString('en-IN')}</strong>
                                </div>
                                <div style={{ borderTop: '1px dashed #94a3b8', paddingTop: '6px', display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '0.92rem', color: netPayable >= 0 ? '#065f46' : '#1d4ed8' }}>
                                  <span>{netPayable >= 0 ? '✅ Pay Only Balance to Govt:' : '💡 Saved ITC Credit for Next Month:'}</span>
                                  <span>₹{Math.abs(netPayable).toLocaleString('en-IN')}</span>
                                </div>
                                {shopProfit > 0 && (
                                  <div style={{ fontSize: '0.74rem', color: '#475569', marginTop: '4px' }}>
                                    (Notice: ₹{netPayable.toLocaleString('en-IN')} is just {rate}% GST on your ₹{shopProfit.toLocaleString('en-IN')} profit!)
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'gstin_anatomy') {
                      const STATE_CODES = {
                        '33': 'Tamil Nadu',
                        '29': 'Karnataka',
                        '27': 'Maharashtra',
                        '07': 'Delhi',
                        '32': 'Kerala',
                        '36': 'Telangana',
                        '37': 'Andhra Pradesh',
                        '24': 'Gujarat',
                        '09': 'Uttar Pradesh',
                        '19': 'West Bengal'
                      };
                      const code = (gstinInput || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15);
                      const stateCode = code.slice(0, 2);
                      const panPart = code.slice(2, 12);
                      const entityDigit = code.slice(12, 13);
                      const defaultZ = code.slice(13, 14);
                      const checkDigit = code.slice(14, 15);
                      const stateName = STATE_CODES[stateCode] || (stateCode.length === 2 ? `State Code ${stateCode}` : '—');
                      const isValidFormat = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(code);

                      return (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #7c3aed', borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.4rem' }}>
                            <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{sec.title}</h4>
                            <span style={{ background: '#f5f3ff', color: '#6d28d9', border: '1px solid #ddd6fe', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                              INTERACTIVE GSTIN DECODER
                            </span>
                          </div>
                          {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}

                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1rem' }}>
                            <input
                              type="text"
                              maxLength={15}
                              value={gstinInput}
                              onChange={(e) => setGstinInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15))}
                              placeholder="Enter 15-digit GSTIN (e.g. 33AAACA1234A1Z5)"
                              style={{ flex: '1 1 230px', padding: '0.55rem 0.85rem', borderRadius: '9px', border: `1.5px solid ${isValidFormat ? '#059669' : '#cbd5e1'}`, fontFamily: 'monospace', fontSize: '1rem', fontWeight: 800, letterSpacing: '0.08em', background: '#f8fafc' }}
                            />
                            {[
                              { label: 'Tamil Nadu (33)', val: '33AAACA1234A1Z5' },
                              { label: 'Karnataka (29)', val: '29ABCDE5678F1Z2' },
                              { label: 'Maharashtra (27)', val: '27XYZAB9012C2Z8' }
                            ].map(preset => (
                              <button
                                key={preset.val}
                                type="button"
                                onClick={() => setGstinInput(preset.val)}
                                style={{
                                  padding: '5px 10px',
                                  borderRadius: '8px',
                                  border: code === preset.val ? '1.5px solid #7c3aed' : '1px solid #cbd5e1',
                                  background: code === preset.val ? '#ede9fe' : '#ffffff',
                                  color: code === preset.val ? '#5b21b6' : '#475569',
                                  fontSize: '0.76rem',
                                  fontWeight: 700,
                                  cursor: 'pointer'
                                }}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.65rem', marginBottom: '0.75rem' }}>
                            {[
                              { label: 'Digits 1–2: State Code', value: stateCode || '—', note: stateName, bg: '#eff6ff', border: '#bfdbfe', color: '#1d4ed8' },
                              { label: 'Digits 3–12: PAN Number', value: panPart || '—', note: 'Owner / Company PAN', bg: '#ecfdf5', border: '#a7f3d0', color: '#047857' },
                              { label: 'Digit 13: Entity No.', value: entityDigit || '—', note: 'Registrations in State', bg: '#fffbeb', border: '#fde68a', color: '#b45309' },
                              { label: 'Digit 14: Default Letter', value: defaultZ || '—', note: 'Always "Z" by default', bg: '#f5f3ff', border: '#ddd6fe', color: '#6d28d9' },
                              { label: 'Digit 15: Checksum', value: checkDigit || '—', note: 'Error Check Character', bg: '#fdf2f8', border: '#fbcfe8', color: '#be185d' }
                            ].map((box) => (
                              <div key={box.label} style={{ background: box.bg, border: `1px solid ${box.border}`, borderRadius: '10px', padding: '0.65rem 0.75rem' }}>
                                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>{box.label}</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: 900, fontFamily: 'monospace', color: box.color, margin: '2px 0' }}>{box.value}</div>
                                <div style={{ fontSize: '0.74rem', color: '#334155', fontWeight: 600 }}>{box.note}</div>
                              </div>
                            ))}
                          </div>

                          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isValidFormat ? '#047857' : '#b45309' }}>
                            {isValidFormat
                              ? `✅ Valid 15-Digit GSTIN Format (${stateName})`
                              : `ℹ️ Length: ${code.length}/15 characters — Format: 2 digits State + 10 chars PAN + Entity + Z + Checksum`}
                          </div>
                        </div>
                      );
                    }

                    if (sec.type === 'comparison') {
                      return (
                        <div key={idx} style={{ background: sec.bgColor || 'white', border: `1px solid ${sec.color}25`, borderRadius: '14px', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                          <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {renderSectionIcon(sec.icon, sec.color)} {sec.title}
                          </h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                            <div style={{ background: 'white', padding: '1.2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                              <strong style={{ color: sec.color, display: 'block', marginBottom: '0.5rem', fontSize: '1rem' }}>{sec.leftTitle}</strong>
                              <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.leftDesc}</p>
                            </div>
                            <div style={{ background: 'white', padding: '1.2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                              <strong style={{ color: '#059669', display: 'block', marginBottom: '0.5rem', fontSize: '1rem' }}>{sec.rightTitle}</strong>
                              <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.rightDesc}</p>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    
                    return (
                      <div key={idx} style={{ display: 'flex', gap: '1.2rem', background: sec.bgColor || 'white', border: `1px solid ${sec.color}15`, borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                        <div style={{ background: `${sec.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '42px', height: '42px', borderRadius: '10px', flexShrink: 0 }}>
                          {renderSectionIcon(sec.icon, sec.color)}
                        </div>
                        <div>
                          <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>{sec.title}</h4>
                          <p style={{ margin: 0, color: '#475569', fontSize: '0.96rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ color: '#475569', fontSize: '0.98rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                  {dayData.explanation}
                </div>
              )}
            </div>

            {/* Interactive Sums Quick Launch Banner (When module has interactiveSums) */}
            {Array.isArray(dayData.interactiveSums) && dayData.interactiveSums.length > 0 && (
              <div style={{ background: 'linear-gradient(135deg, #f5f3ff 0%, #eff6ff 100%)', border: '1.5px solid #c4b5fd', borderRadius: '14px', padding: '1.15rem 1.35rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontWeight: 900, fontSize: '1.02rem', color: '#4c1d95', marginBottom: '0.2rem' }}>
                    🧮 Interactive Mode: {dayData.interactiveSums.length} Hands-On GST Practice Sums
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#5b21b6' }}>
                    Pick CGST+SGST / IGST / UTGST, calculate ₹ tax values live, and get instant step-by-step feedback.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleTabChange('practical')}
                  style={{ background: '#7c3aed', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.6rem 1.15rem', fontSize: '0.85rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Launch Interactive Sums <ArrowRight size={15} />
                </button>
              </div>
            )}

            {/* Worked Practical Example Sums (Preview of first 2 solved sums on Visual Concept tab) */}
            {Array.isArray(dayData.practicalSums) && dayData.practicalSums.length > 0 && (
              <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #2563eb', borderRadius: '14px', padding: '1.35rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(15,23,42,0.03)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.85rem' }}>
                  <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.1rem', fontWeight: 800 }}>
                    🧮 Practical Example Sums (Worked Step-by-Step)
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleTabChange('practical')}
                    style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '4px 11px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Practice All {dayData.practicalSums.length} Sums →
                  </button>
                </div>
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  {dayData.practicalSums.slice(0, 2).map((sum, sIdx) => (
                    <div key={sIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.95rem 1.05rem' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#1e40af', marginBottom: '0.3rem' }}>{sum.title}</div>
                      <div style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 600, marginBottom: '0.5rem', lineHeight: 1.5 }}>{sum.problem}</div>
                      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.5rem 0.75rem', marginBottom: '0.5rem' }}>
                        {(sum.steps || []).map((st, stI) => (
                          <div key={stI} style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5, marginBottom: stI < sum.steps.length - 1 ? '0.2rem' : 0 }}>• {st}</div>
                        ))}
                      </div>
                      <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.42rem 0.75rem', fontSize: '0.85rem', color: '#065f46', fontWeight: 800 }}>
                        ✅ {sum.answer}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Real World Example */}
            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
              <h3 style={{ margin: '0 0 0.8rem 0', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: 800 }}>
                💼 Real-World Business Scenario
              </h3>
              {typeof dayData.realWorldExample === 'object' && dayData.realWorldExample !== null ? (
                <div style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  {dayData.realWorldExample.business && <p style={{ margin: '0 0 0.4rem 0' }}><strong>Business:</strong> {dayData.realWorldExample.business}</p>}
                  {dayData.realWorldExample.context && <p style={{ margin: '0 0 0.4rem 0' }}><strong>Context:</strong> {dayData.realWorldExample.context}</p>}
                  {dayData.realWorldExample.scenario && <p style={{ margin: '0 0 0.4rem 0', whiteSpace: 'pre-wrap' }}><strong>Scenario:</strong> {dayData.realWorldExample.scenario}</p>}
                  {dayData.realWorldExample.outcome && <p style={{ margin: 0 }}><strong>Outcome:</strong> {dayData.realWorldExample.outcome}</p>}
                </div>
              ) : (
                <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {dayData.realWorldExample}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => handleTabChange(
                  Array.isArray(dayData.gstFormsSections) && dayData.gstFormsSections.length > 0
                    ? 'gst_forms'
                    : Array.isArray(dayData.gstWorkflowSections) && dayData.gstWorkflowSections.length > 0
                      ? 'gst_workflow'
                      : Array.isArray(dayData.gstSetupStepsSections) && dayData.gstSetupStepsSections.length > 0
                        ? 'gst_setup_steps'
                        : 'practical'
                )}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                {Array.isArray(dayData.gstFormsSections) && dayData.gstFormsSections.length > 0
                  ? 'Next: Taxable Types, GSTIN & Returns'
                  : Array.isArray(dayData.gstWorkflowSections) && dayData.gstWorkflowSections.length > 0
                    ? 'Next: GST Workflow (8 Steps)'
                    : Array.isArray(dayData.gstSetupStepsSections) && dayData.gstSetupStepsSections.length > 0
                      ? `Next: ${dayData.gstSetupStepsMeta?.tabLabel || 'Visual Step Guides'}`
                      : 'Proceed to Practical'} <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 1C: GST WORKFLOW IN TALLYPRIME (Shown when dayData.gstWorkflowSections exists) */}
        {activeTab === 'gst_workflow' && Array.isArray(dayData.gstWorkflowSections) && (
          <motion.div
            key="gst_workflow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#0f172a', margin: '0 0 0.4rem 0', fontSize: '1.22rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={21} color="#059669" /> GST Workflow in TallyPrime (8-Step End-to-End Guide)
              </h3>
              <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>
                Visual workflow showing every step from Company GST Setup (F11) to Purchase/Sales Vouchers and GSTR-1 / GSTR-3B filing.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.35rem' }}>
              {dayData.gstWorkflowSections.map((sec, idx) => {
                if (sec.type === 'image_card') {
                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: `4px solid ${sec.color || '#059669'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                      <h4 style={{ margin: '0 0 0.45rem 0', color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{sec.title}</h4>
                      {sec.subtitle && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.88rem', lineHeight: 1.55 }}>{sec.subtitle}</p>}
                      <div style={{ display: 'flex', justifyContent: 'center', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.85rem' }}>
                        <img
                          src={sec.image}
                          alt={sec.alt || sec.title}
                          style={{ maxWidth: '640px', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: '0 6px 18px rgba(15,23,42,0.08)', display: 'block' }}
                        />
                      </div>
                    </div>
                  );
                }
                if (sec.type === 'tally_path_cards') {
                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#059669'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                      <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                      {sec.summary && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem', lineHeight: 1.55 }}>{sec.summary}</p>}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
                        {(sec.cards || []).map((c, cIdx) => (
                          <div key={cIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderLeft: `4px solid ${c.accent || sec.color || '#059669'}`, borderRadius: '12px', padding: '0.95rem' }}>
                            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.35rem' }}>{c.heading}</div>
                            {c.path && (
                              <div style={{ background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.74rem', padding: '4px 8px', borderRadius: '6px', marginBottom: '0.45rem', lineHeight: 1.4 }}>{c.path}</div>
                            )}
                            <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{c.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.75rem' }}>
              <button className="btn btn-outline" onClick={() => handleTabChange('overview')}>Back to Overview</button>
              <button
                className="btn btn-primary"
                onClick={() => handleTabChange(Array.isArray(dayData.gstSetupStepsSections) && dayData.gstSetupStepsSections.length > 0 ? 'gst_setup_steps' : 'practical')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                {Array.isArray(dayData.gstSetupStepsSections) && dayData.gstSetupStepsSections.length > 0 ? 'Next: Step 1–4 Setup Visuals' : 'Proceed to Tally Practical'} <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 1D: STEP 1–4 VISUAL SETUP GUIDES (Shown when dayData.gstSetupStepsSections exists) */}
        {activeTab === 'gst_setup_steps' && Array.isArray(dayData.gstSetupStepsSections) && (
          <motion.div
            key="gst_setup_steps"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ color: '#0f172a', margin: '0 0 0.35rem 0', fontSize: '1.22rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={21} color="#0f766e" /> {dayData.gstSetupStepsMeta?.heading || 'TallyPrime GST Setup — Steps 1 to 4 Visual Guides'}
                </h3>
                <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>
                  {dayData.gstSetupStepsMeta?.subheading || 'Step-by-step illustrated setup posters for Company GST Activation (Step 1), Tax Ledgers (Step 2), Stock Items & HSN (Step 3), and Party Ledgers (Step 4).'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {[
                  { id: 'all', label: dayData.gstSetupStepsMeta?.allLabel || 'All Steps (1–4)' },
                  ...dayData.gstSetupStepsSections.map(s => ({
                    id: s.stepId,
                    label: s.filterLabel || (s.stepId === 'step1' ? 'Step 1: Enable GST' : s.stepId === 'step2' ? 'Step 2: Tax Ledgers' : s.stepId === 'step3' ? 'Step 3: Stock Items' : s.stepId === 'step4' ? 'Step 4: Party Ledgers' : s.title)
                  }))
                ].map(fBtn => (
                  <button
                    key={fBtn.id}
                    type="button"
                    onClick={() => setGstStepFilter(fBtn.id)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '8px',
                      border: gstStepFilter === fBtn.id ? '1.5px solid #0f766e' : '1px solid #cbd5e1',
                      background: gstStepFilter === fBtn.id ? '#ccfbf1' : '#f8fafc',
                      color: gstStepFilter === fBtn.id ? '#115e59' : '#475569',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {fBtn.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1.4rem' }}>
              {dayData.gstSetupStepsSections
                .filter(item => gstStepFilter === 'all' || item.stepId === gstStepFilter)
                .map((item, idx) => (
                  <div key={item.stepId || idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: `4px solid ${item.color || '#0f766e'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.4rem' }}>
                      <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{item.title}</h4>
                      {item.badge && (
                        <span style={{ background: '#ccfbf1', color: '#0f766e', border: '1px solid #99f6e4', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.subtitle && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.88rem', lineHeight: 1.55 }}>{item.subtitle}</p>}
                    <div style={{ display: 'flex', justifyContent: 'center', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.75rem' }}>
                      <img
                        src={item.image}
                        alt={item.alt || item.title}
                        style={{ maxWidth: '880px', width: '100%', height: 'auto', borderRadius: '10px', boxShadow: '0 6px 18px rgba(15,23,42,0.08)', display: 'block' }}
                      />
                    </div>
                  </div>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.75rem' }}>
              <button
                className="btn btn-outline"
                onClick={() => handleTabChange(getAdjacentTab('gst_setup_steps', -1)?.id || 'overview')}
              >
                Back to {getAdjacentTab('gst_setup_steps', -1)?.label || 'Overview'}
              </button>
              <button
                className="btn btn-primary"
                onClick={() => handleTabChange(getAdjacentTab('gst_setup_steps', 1)?.id || 'practical')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                Next: {getAdjacentTab('gst_setup_steps', 1)?.label || 'Tally Practical'} <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 1E/1F: EXTRA GST SUBTOPICS (Inter-State/Composition/Invoice & GSTR-1/3B/Adjustment/Payment) */}
        {extraSubtopicConfigs[activeTab] && Array.isArray(extraSubtopicConfigs[activeTab].sections) && (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ color: '#0f172a', margin: '0 0 0.4rem 0', fontSize: '1.22rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                {extraSubtopicConfigs[activeTab].icon} {extraSubtopicConfigs[activeTab].title}
              </h3>
              <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>
                {extraSubtopicConfigs[activeTab].subtitle}
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.35rem' }}>
              {extraSubtopicConfigs[activeTab].sections.map((sec, idx) => renderRichSectionCard(sec, idx))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.75rem' }}>
              <button
                className="btn btn-outline"
                onClick={() => handleTabChange(getAdjacentTab(activeTab, -1)?.id || 'overview')}
              >
                Back to {getAdjacentTab(activeTab, -1)?.label || 'Overview'}
              </button>
              <button
                className="btn btn-primary"
                onClick={() => handleTabChange(getAdjacentTab(activeTab, 1)?.id || 'practical')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                Next: {getAdjacentTab(activeTab, 1)?.label || 'Tally Practical'} <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 1B: TAXABLE TYPES, GSTIN & GST RETURN FORMS (Shown when dayData.gstFormsSections exists) */}
        {activeTab === 'gst_forms' && Array.isArray(dayData.gstFormsSections) && (
          <motion.div
            key="gst_forms"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ color: '#0f172a', margin: '0 0 0.4rem 0', fontSize: '1.22rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ClipboardList size={21} color="#059669" /> Taxable Supply Types, GST Registration (GSTIN) &amp; Return Forms
              </h3>
              <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>
                Understand taxable vs exempt vs zero-rated supplies, decode any 15-digit GSTIN, and master all 14 GST Return forms (GSTR-1 to GSTR-11 &amp; CMP-08).
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.35rem' }}>
              {dayData.gstFormsSections.map((sec, idx) => {
                if (sec.type === 'gstin_anatomy') {
                  const STATE_CODES = {
                    '33': 'Tamil Nadu', '29': 'Karnataka', '27': 'Maharashtra', '07': 'Delhi',
                    '32': 'Kerala', '36': 'Telangana', '37': 'Andhra Pradesh', '24': 'Gujarat',
                    '09': 'Uttar Pradesh', '19': 'West Bengal'
                  };
                  const code = (gstinInput || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15);
                  const stateCode = code.slice(0, 2);
                  const panPart = code.slice(2, 12);
                  const entityDigit = code.slice(12, 13);
                  const defaultZ = code.slice(13, 14);
                  const checkDigit = code.slice(14, 15);
                  const stateName = STATE_CODES[stateCode] || (stateCode.length === 2 ? `State Code ${stateCode}` : '—');
                  const isValidFormat = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(code);

                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #7c3aed', borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.4rem' }}>
                        <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{sec.title}</h4>
                        <span style={{ background: '#f5f3ff', color: '#6d28d9', border: '1px solid #ddd6fe', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                          INTERACTIVE GSTIN DECODER
                        </span>
                      </div>
                      {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}

                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1rem' }}>
                        <input
                          type="text"
                          maxLength={15}
                          value={gstinInput}
                          onChange={(e) => setGstinInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15))}
                          placeholder="Enter 15-digit GSTIN (e.g. 33AAACA1234A1Z5)"
                          style={{ flex: '1 1 230px', padding: '0.55rem 0.85rem', borderRadius: '9px', border: `1.5px solid ${isValidFormat ? '#059669' : '#cbd5e1'}`, fontFamily: 'monospace', fontSize: '1rem', fontWeight: 800, letterSpacing: '0.08em', background: '#f8fafc' }}
                        />
                        {[
                          { label: 'Tamil Nadu (33)', val: '33AAACA1234A1Z5' },
                          { label: 'Karnataka (29)', val: '29ABCDE5678F1Z2' },
                          { label: 'Maharashtra (27)', val: '27XYZAB9012C2Z8' }
                        ].map(preset => (
                          <button
                            key={preset.val}
                            type="button"
                            onClick={() => setGstinInput(preset.val)}
                            style={{
                              padding: '5px 10px', borderRadius: '8px',
                              border: code === preset.val ? '1.5px solid #7c3aed' : '1px solid #cbd5e1',
                              background: code === preset.val ? '#ede9fe' : '#ffffff',
                              color: code === preset.val ? '#5b21b6' : '#475569',
                              fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer'
                            }}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.65rem', marginBottom: '0.75rem' }}>
                        {[
                          { label: 'Digits 1–2: State Code', value: stateCode || '—', note: stateName, bg: '#eff6ff', border: '#bfdbfe', color: '#1d4ed8' },
                          { label: 'Digits 3–12: PAN Number', value: panPart || '—', note: 'Owner / Company PAN', bg: '#ecfdf5', border: '#a7f3d0', color: '#047857' },
                          { label: 'Digit 13: Entity No.', value: entityDigit || '—', note: 'Registrations in State', bg: '#fffbeb', border: '#fde68a', color: '#b45309' },
                          { label: 'Digit 14: Default Letter', value: defaultZ || '—', note: 'Always "Z" by default', bg: '#f5f3ff', border: '#ddd6fe', color: '#6d28d9' },
                          { label: 'Digit 15: Checksum', value: checkDigit || '—', note: 'Error Check Character', bg: '#fdf2f8', border: '#fbcfe8', color: '#be185d' }
                        ].map((box) => (
                          <div key={box.label} style={{ background: box.bg, border: `1px solid ${box.border}`, borderRadius: '10px', padding: '0.65rem 0.75rem' }}>
                            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>{box.label}</div>
                            <div style={{ fontSize: '1.05rem', fontWeight: 900, fontFamily: 'monospace', color: box.color, margin: '2px 0' }}>{box.value}</div>
                            <div style={{ fontSize: '0.74rem', color: '#334155', fontWeight: 600 }}>{box.note}</div>
                          </div>
                        ))}
                      </div>

                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isValidFormat ? '#047857' : '#b45309' }}>
                        {isValidFormat
                          ? `✅ Valid 15-Digit GSTIN Format (${stateName})`
                          : `ℹ️ Length: ${code.length}/15 characters — Format: 2 digits State + 10 chars PAN + Entity + Z + Checksum`}
                      </div>
                    </div>
                  );
                }
                if (sec.type === 'tally_path_cards') {
                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#3b82f6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                      <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                      {sec.summary && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem', lineHeight: 1.55 }}>{sec.summary}</p>}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem' }}>
                        {(sec.cards || []).map((c, cIdx) => (
                          <div key={cIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderLeft: `4px solid ${c.accent || sec.color || '#3b82f6'}`, borderRadius: '12px', padding: '0.95rem' }}>
                            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.35rem' }}>{c.heading}</div>
                            {c.path && (
                              <div style={{ background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.75rem', padding: '5px 8px', borderRadius: '6px', marginBottom: '0.45rem', lineHeight: 1.4 }}>{c.path}</div>
                            )}
                            <div style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.5 }}>{c.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                if (sec.type === 'tally_table') {
                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#8b5cf6'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
                        <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                        {sec.path && (
                          <span style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#334155', fontSize: '0.76rem', fontWeight: 700, padding: '3px 10px', borderRadius: '8px', fontFamily: 'monospace' }}>📍 {sec.path}</span>
                        )}
                      </div>
                      {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}
                      <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
                        <table style={{ width: '100%', minWidth: '620px', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                          <thead>
                            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#1e293b' }}>
                              {(sec.headers || []).map((h, hIdx) => (
                                <th key={hIdx} style={{ padding: '0.7rem 0.9rem', fontWeight: 800 }}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {(sec.rows || []).map((row, rIdx) => (
                              <tr key={rIdx} style={{ borderBottom: '1px solid #f1f5f9', background: rIdx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} style={{ padding: '0.6rem 0.9rem', color: cIdx === 0 ? '#0f172a' : '#334155', fontWeight: cIdx === 0 ? 800 : 500, whiteSpace: cIdx === 0 ? 'nowrap' : 'normal' }}>{cell || '—'}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                }
                if (sec.type === 'comparison') {
                  return (
                    <div key={idx} style={{ background: sec.bgColor || 'white', border: `1px solid ${sec.color}25`, borderRadius: '14px', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                      <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {renderSectionIcon(sec.icon, sec.color)} {sec.title}
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                        <div style={{ background: 'white', padding: '1.2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                          <strong style={{ color: sec.color, display: 'block', marginBottom: '0.5rem', fontSize: '1rem' }}>{sec.leftTitle}</strong>
                          <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.leftDesc}</p>
                        </div>
                        <div style={{ background: 'white', padding: '1.2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                          <strong style={{ color: '#059669', display: 'block', marginBottom: '0.5rem', fontSize: '1rem' }}>{sec.rightTitle}</strong>
                          <p style={{ margin: 0, color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{sec.rightDesc}</p>
                        </div>
                      </div>
                    </div>
                  );
                }
                if (sec.type === 'tally_gst_reports_menu') {
                  const allItems = (sec.menuGroups || []).flatMap(grp => grp.items || []);
                  const activeItem = allItems.find(it => it.id === selectedGstMenu) || allItems.find(it => it.id === sec.defaultSelected) || allItems[0];

                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #1d5fa7', borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.45rem' }}>
                        <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 900, fontSize: '1.12rem' }}>{sec.title}</h4>
                        {sec.path && (
                          <span style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#334155', fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px', borderRadius: '8px', fontFamily: 'monospace' }}>
                            📍 {sec.path}
                          </span>
                        )}
                      </div>
                      {sec.subtitle && <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.1rem', alignItems: 'start' }}>
                        {/* Authentic Tally Prime Blue/Yellow GST Reports Menu */}
                        <div style={{ border: '2px solid #93c5fd', borderRadius: '10px', overflow: 'hidden', background: '#edf4fc', fontFamily: 'system-ui, -apple-system, sans-serif', boxShadow: '0 4px 12px rgba(29,95,167,0.08)' }}>
                          <div style={{ background: '#1d5fa7', color: '#ffffff', padding: '6px 14px', fontSize: '0.86rem', fontWeight: 700, letterSpacing: '0.01em' }}>
                            <div style={{ fontSize: '0.7rem', color: '#bfdbfe', fontStyle: 'italic' }}>Statutory Reports</div>
                            GST Reports
                          </div>
                          <div style={{ padding: '0.55rem 0' }}>
                            {(sec.menuGroups || []).map((grp, gIdx) => (
                              <div key={grp.heading} style={{ marginTop: gIdx > 0 ? '0.65rem' : '0.15rem' }}>
                                <div style={{ padding: '2px 16px', fontSize: '0.7rem', fontWeight: 800, color: '#608ec2', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                                  {grp.heading}
                                </div>
                                {(grp.items || []).map((item) => {
                                  const isSelected = activeItem?.id === item.id;
                                  return (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => setSelectedGstMenu(item.id)}
                                      style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        border: 'none',
                                        background: isSelected ? '#fbbf24' : 'transparent',
                                        padding: '4px 16px',
                                        fontSize: '0.86rem',
                                        fontWeight: isSelected ? 700 : 500,
                                        color: '#0f172a',
                                        cursor: 'pointer',
                                        display: 'block'
                                      }}
                                    >
                                      {Array.isArray(item.displayParts) ? (
                                        <>
                                          {item.displayParts[0]}
                                          <strong style={{ color: isSelected ? '#0f172a' : '#1d5fa7' }}>{item.displayParts[1]}</strong>
                                          {item.displayParts[2]}
                                        </>
                                      ) : (
                                        <>
                                          {item.prefix}
                                          <strong style={{ color: isSelected ? '#0f172a' : '#1d5fa7' }}>{item.keyChar}</strong>
                                          {item.suffix}
                                        </>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            ))}
                            <div style={{ marginTop: '0.75rem', padding: '4px 16px', fontSize: '0.85rem', color: '#475569' }}>
                              <strong style={{ color: '#1d5fa7' }}>Q</strong>uit (Esc)
                            </div>
                          </div>
                        </div>

                        {/* Right Side: Interactive Detail Card for Selected Menu Option */}
                        {activeItem && (
                          <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '1.15rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.6rem' }}>
                              <span style={{ background: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d', padding: '3px 10px', borderRadius: '999px', fontSize: '0.74rem', fontWeight: 800 }}>
                                SELECTED MENU ITEM
                              </span>
                              <span style={{ background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.75rem', fontWeight: 700, padding: '3px 9px', borderRadius: '6px' }}>
                                Shortcut: {activeItem.path}
                              </span>
                            </div>
                            <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '1.05rem', fontWeight: 900, color: '#0f172a' }}>
                              {Array.isArray(activeItem.displayParts)
                                ? activeItem.displayParts.join('')
                                : `${activeItem.prefix}${activeItem.keyChar}${activeItem.suffix}`}
                            </h5>
                            <p style={{ margin: '0 0 0.9rem 0', fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
                              {activeItem.summary}
                            </p>
                            <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '0.65rem 0.8rem', fontSize: '0.8rem', color: '#1e40af', fontWeight: 700 }}>
                              💡 Tip: From Gateway of Tally, press <strong>D → O → G</strong> to open GST Reports, then press <strong style={{ fontFamily: 'monospace' }}>{activeItem.keyChar}</strong> directly!
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                if (sec.type === 'practical_sums') {
                  return (
                    <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: `4px solid ${sec.color || '#2563eb'}`, borderRadius: '16px', padding: '1.4rem', boxShadow: '0 4px 14px rgba(15,23,42,0.03)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.65rem' }}>
                        <h4 style={{ margin: 0, color: '#0f172a', fontWeight: 800, fontSize: '1.12rem' }}>{sec.title}</h4>
                        <span style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>Worked Sums</span>
                      </div>
                      {sec.subtitle && <p style={{ margin: '0 0 0.9rem 0', color: '#475569', fontSize: '0.88rem' }}>{sec.subtitle}</p>}
                      <div style={{ display: 'grid', gap: '0.85rem' }}>
                        {(sec.sums || []).map((sm, smIdx) => (
                          <div key={smIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem 1.1rem' }}>
                            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#1e40af', marginBottom: '0.3rem' }}>{sm.title}</div>
                            <div style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 600, marginBottom: '0.5rem', lineHeight: 1.5 }}>{sm.problem}</div>
                            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.55rem 0.75rem', marginBottom: '0.5rem' }}>
                              {(sm.steps || []).map((st, stI) => (
                                <div key={stI} style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5, marginBottom: stI < sm.steps.length - 1 ? '0.25rem' : 0 }}>• {st}</div>
                              ))}
                            </div>
                            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.45rem 0.75rem', fontSize: '0.85rem', color: '#065f46', fontWeight: 800 }}>✅ Answer: {sm.answer}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.75rem' }}>
              <button className="btn btn-outline" onClick={() => handleTabChange('overview')}>Back to Overview</button>
              <button className="btn btn-primary" onClick={() => handleTabChange('practical')} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                Proceed to Tally Practical <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 2: TALLY PRACTICAL */}
        {activeTab === 'practical' && (
          <motion.div
            key="practical"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div style={{ background: '#fffbeb', borderLeft: '5px solid #d97706', padding: '1.2rem', borderRadius: '8px', color: '#b45309', fontSize: '0.92rem', marginBottom: '2rem' }}>
              <strong>⚠️ Course Mode Reminder (Educational Mode):</strong> Practice these transactions using dates <strong>1st, 2nd, or 31st</strong> in your free Tally software to ensure compatibility.
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '14px', padding: '1.5rem', marginBottom: '2rem' }}>
              <h3 style={{ margin: '0 0 1rem 0', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.15rem' }}>
                <Terminal size={20} color="#059669" /> Step-by-Step Tally Practice Walkthrough
              </h3>
              <div style={{ background: '#0f172a', color: '#e2e8f0', padding: '1.2rem', borderRadius: '10px', fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                {typeof dayData.demonstration === 'object' && dayData.demonstration !== null ? (
                  <div>
                    {dayData.demonstration.title && <div style={{ fontWeight: 'bold', color: '#38bdf8', marginBottom: '0.6rem' }}>{dayData.demonstration.title}</div>}
                    {Array.isArray(dayData.demonstration.steps) ? (
                      dayData.demonstration.steps.map((s, i) => <div key={i} style={{ marginBottom: '0.4rem' }}>{s}</div>)
                    ) : (
                      JSON.stringify(dayData.demonstration, null, 2)
                    )}
                  </div>
                ) : (
                  dayData.demonstration
                )}
              </div>
            </div>

            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '14px', padding: '1.5rem', marginBottom: '2rem' }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#166534', fontWeight: 800 }}>🎯 Today's Hands-on Goal</h4>
              <p style={{ margin: 0, color: '#14532d', fontSize: '0.95rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                {typeof dayData.handsOnTask === 'object' && dayData.handsOnTask !== null ? (
                  <div>
                    {dayData.handsOnTask.title && <strong>{dayData.handsOnTask.title}: </strong>}
                    {Array.isArray(dayData.handsOnTask.steps) ? dayData.handsOnTask.steps.join('\n') : JSON.stringify(dayData.handsOnTask)}
                  </div>
                ) : (
                  dayData.handsOnTask
                )}
              </p>
            </div>

            {/* 30 Journal Entry Assignment Questions (Shown on Day 3) */}
            {Array.isArray(dayData.journalQuestions) && dayData.journalQuestions.length > 0 && (
              <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #059669', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid #e2e8f0' }}>
                  <div>
                    <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.15rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ClipboardList size={20} color="#059669" /> Journal Entry Assignment Questions ({dayData.journalQuestions.length} Transactions)
                    </h3>
                    <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.86rem' }}>
                      Journalize the following {dayData.journalQuestions.length} business transactions (identify Debit &amp; Credit accounts in ₹). Click &ldquo;Show Entry&rdquo; to verify your answer.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => {
                        const allOpen = dayData.journalQuestions.every((_, i) => revealedJournals[i]);
                        if (allOpen) {
                          setRevealedJournals({});
                        } else {
                          const next = {};
                          dayData.journalQuestions.forEach((_, i) => { next[i] = true; });
                          setRevealedJournals(next);
                        }
                      }}
                      style={{
                        background: '#ecfdf5',
                        border: '1px solid #6ee7b7',
                        color: '#065f46',
                        borderRadius: '8px',
                        padding: '6px 12px',
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      {dayData.journalQuestions.every((_, i) => revealedJournals[i]) ? 'Hide All Answers' : 'Show All Answers'}
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: '0.7rem' }}>
                  {dayData.journalQuestions.map((item, jIdx) => {
                    const isShown = !!revealedJournals[jIdx];
                    return (
                      <div key={jIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.85rem 1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: '1 1 320px' }}>
                            <span style={{ background: '#059669', color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: '6px', flexShrink: 0, marginTop: '2px' }}>
                              Q{jIdx + 1}
                            </span>
                            <div>
                              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.45 }}>
                                {item.q}
                              </div>
                              {item.date && (
                                <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                                  Date: {item.date}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setRevealedJournals(prev => ({ ...prev, [jIdx]: !prev[jIdx] }))}
                            style={{
                              background: isShown ? '#e2e8f0' : '#0f172a',
                              color: isShown ? '#334155' : '#ffffff',
                              border: 'none',
                              borderRadius: '7px',
                              padding: '5px 11px',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              flexShrink: 0
                            }}
                          >
                            {isShown ? 'Hide Entry' : 'Show Entry'}
                          </button>
                        </div>

                        {isShown && (
                          <div style={{ marginTop: '0.65rem', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', overflow: 'hidden' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '8px', background: '#f1f5f9', padding: '5px 10px', fontSize: '0.73rem', fontWeight: 800, color: '#475569', borderBottom: '1px solid #e2e8f0' }}>
                              <span>Particulars</span>
                              <span style={{ minWidth: '80px', textAlign: 'right' }}>Debit (₹)</span>
                              <span style={{ minWidth: '80px', textAlign: 'right' }}>Credit (₹)</span>
                            </div>
                            <div style={{ padding: '7px 10px', fontFamily: 'monospace', fontSize: '0.82rem', display: 'grid', gap: '4px' }}>
                              {(item.drLines || []).map((dl, di) => (
                                <div key={di} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '8px', color: '#1d4ed8', fontWeight: 700 }}>
                                  <span>{dl.acc} &nbsp;Dr.</span>
                                  <span style={{ minWidth: '80px', textAlign: 'right' }}>{dl.amt}</span>
                                  <span style={{ minWidth: '80px', textAlign: 'right', color: '#94a3b8' }}>—</span>
                                </div>
                              ))}
                              {(item.crLines || []).map((cl, ci) => (
                                <div key={ci} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '8px', color: '#047857', fontWeight: 700, paddingLeft: '14px' }}>
                                  <span>To {cl.acc}</span>
                                  <span style={{ minWidth: '80px', textAlign: 'right', color: '#94a3b8' }}>—</span>
                                  <span style={{ minWidth: '80px', textAlign: 'right' }}>{cl.amt}</span>
                                </div>
                              ))}
                              {item.narration && (
                                <div style={{ fontSize: '0.76rem', color: '#64748b', fontStyle: 'italic', marginTop: '2px', fontFamily: 'system-ui' }}>
                                  {item.narration}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Practical Example & Practice Sums */}
            {Array.isArray(dayData.practicalSums) && dayData.practicalSums.length > 0 && (
              <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #2563eb', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 4px 14px rgba(15,23,42,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid #e2e8f0' }}>
                  <div>
                    <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.15rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      🧮 Practical Example Sums ({dayData.practicalSums.length} Sums)
                    </h3>
                    <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.86rem' }}>
                      Work out these {dayData.practicalSums.length} practical Tally sums step-by-step, then click &ldquo;Show Solution&rdquo; to check your answer.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const allOpen = dayData.practicalSums.every((_, i) => revealedSums[i]);
                      if (allOpen) {
                        setRevealedSums({});
                      } else {
                        const next = {};
                        dayData.practicalSums.forEach((_, i) => { next[i] = true; });
                        setRevealedSums(next);
                      }
                    }}
                    style={{
                      background: '#eff6ff',
                      border: '1px solid #bfdbfe',
                      color: '#1d4ed8',
                      borderRadius: '8px',
                      padding: '6px 12px',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {dayData.practicalSums.every((_, i) => revealedSums[i]) ? 'Hide All Solutions' : 'Show All Solutions'}
                  </button>
                </div>

                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  {dayData.practicalSums.map((sum, sIdx) => {
                    const isShown = !!revealedSums[sIdx];
                    return (
                      <div key={sIdx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '0.95rem 1.05rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: '1 1 320px' }}>
                            <span style={{ background: '#2563eb', color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: '6px', flexShrink: 0, marginTop: '2px' }}>
                              Sum {sIdx + 1}
                            </span>
                            <div>
                              <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.2rem' }}>{sum.title}</div>
                              <div style={{ fontSize: '0.89rem', color: '#334155', lineHeight: 1.5 }}>{sum.problem}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setRevealedSums(prev => ({ ...prev, [sIdx]: !prev[sIdx] }))}
                            style={{
                              background: isShown ? '#e2e8f0' : '#0f172a',
                              color: isShown ? '#334155' : '#ffffff',
                              border: 'none',
                              borderRadius: '7px',
                              padding: '5px 11px',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              flexShrink: 0
                            }}
                          >
                            {isShown ? 'Hide Solution' : 'Show Solution'}
                          </button>
                        </div>

                        {isShown && (
                          <div style={{ marginTop: '0.7rem', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.75rem 0.9rem' }}>
                            {sum.tallyPath && (
                              <div style={{ display: 'inline-block', background: '#0f172a', color: '#fde047', fontFamily: 'monospace', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '6px', marginBottom: '0.45rem' }}>
                                📍 {sum.tallyPath}
                              </div>
                            )}
                            <div style={{ display: 'grid', gap: '0.25rem', marginBottom: '0.5rem' }}>
                              {(sum.steps || []).map((st, stI) => (
                                <div key={stI} style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.5 }}>• {st}</div>
                              ))}
                            </div>
                            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '8px', padding: '0.45rem 0.75rem', fontSize: '0.86rem', color: '#065f46', fontWeight: 800 }}>
                              ✅ {sum.answer}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* INTERACTIVE PRACTICE SUMS SIMULATOR (Shown when dayData.interactiveSums exists) */}
            {Array.isArray(dayData.interactiveSums) && dayData.interactiveSums.length > 0 && (() => {
              const totalSums = dayData.interactiveSums.length;
              const solvedCount = dayData.interactiveSums.filter((sum) => {
                const st = interactiveChecked[sum.id];
                return st && st.allCorrect;
              }).length;

              const cleanNum = (val) => {
                const n = Number(String(val ?? '').replace(/[₹,\s]/g, ''));
                return Number.isFinite(n) ? n : NaN;
              };

              const checkSum = (sum) => {
                const ans = interactiveInputs[sum.id] || {};
                const optOk = !sum.options || ans.__option === sum.correctOption;
                const fieldStatus = {};
                let fieldsOk = true;
                (sum.fields || []).forEach(f => {
                  const userNum = cleanNum(ans[f.key]);
                  const ok = !Number.isNaN(userNum) && Math.abs(userNum - Number(f.answer)) < 0.01;
                  fieldStatus[f.key] = ok;
                  if (!ok) fieldsOk = false;
                });
                setInteractiveChecked(prev => ({
                  ...prev,
                  [sum.id]: { checked: true, optOk, fieldStatus, allCorrect: optOk && fieldsOk }
                }));
              };

              return (
                <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderTop: '4px solid #7c3aed', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 6px 18px rgba(15,23,42,0.04)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem', paddingBottom: '0.9rem', borderBottom: '1px solid #e2e8f0' }}>
                    <div>
                      <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.18rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        🧮 Interactive Practice Mode ({totalSums} GST Sums)
                      </h3>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.86rem' }}>
                        Select the tax routing, type your exact ₹ amounts, and click <strong>Check Sum</strong> for instant grading &amp; feedback.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ background: solvedCount === totalSums ? '#dcfce7' : '#f5f3ff', color: solvedCount === totalSums ? '#166534' : '#6d28d9', border: `1px solid ${solvedCount === totalSums ? '#86efac' : '#ddd6fe'}`, padding: '5px 12px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 900 }}>
                        Score: {solvedCount} / {totalSums} Solved
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setInteractiveInputs({});
                          setInteractiveChecked({});
                          setInteractiveShowSteps({});
                        }}
                        style={{ background: '#f8fafc', border: '1px solid #cbd5e1', color: '#334155', borderRadius: '8px', padding: '5px 10px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                      >
                        <RotateCcw size={13} /> Reset All
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {dayData.interactiveSums.map((sum, sIdx) => {
                      const ans = interactiveInputs[sum.id] || {};
                      const result = interactiveChecked[sum.id];
                      const stepsOpen = !!interactiveShowSteps[sum.id];

                      return (
                        <div
                          key={sum.id}
                          style={{
                            background: result?.allCorrect ? '#f0fdf4' : '#f8fafc',
                            border: result ? (result.allCorrect ? '1.5px solid #22c55e' : '1.5px solid #f97316') : '1px solid #e2e8f0',
                            borderRadius: '14px',
                            padding: '1.1rem 1.2rem'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.45rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                              <span style={{ background: '#7c3aed', color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, padding: '2px 9px', borderRadius: '6px' }}>
                                Sum {sIdx + 1}
                              </span>
                              <strong style={{ color: '#0f172a', fontSize: '0.96rem' }}>{sum.title}</strong>
                            </div>
                            {sum.badge && (
                              <span style={{ background: '#e0e7ff', color: '#3730a3', fontSize: '0.73rem', fontWeight: 800, padding: '2px 9px', borderRadius: '999px' }}>
                                {sum.badge}
                              </span>
                            )}
                          </div>

                          <p style={{ margin: '0 0 0.85rem 0', fontSize: '0.9rem', color: '#1e293b', fontWeight: 600, lineHeight: 1.55 }}>
                            {sum.problem}
                          </p>

                          {/* Option Selector */}
                          {Array.isArray(sum.options) && sum.options.length > 0 && (
                            <div style={{ marginBottom: '0.85rem' }}>
                              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '5px' }}>
                                {sum.choiceLabel || 'Select Applicable GST Type'}:
                              </div>
                              <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
                                {sum.options.map((opt) => {
                                  const selected = ans.__option === opt;
                                  const optBorder = result?.checked && selected
                                    ? (result.optOk ? '#16a34a' : '#dc2626')
                                    : (selected ? '#7c3aed' : '#cbd5e1');
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => {
                                        setInteractiveInputs(prev => ({ ...prev, [sum.id]: { ...(prev[sum.id] || {}), __option: opt } }));
                                        setInteractiveChecked(prev => ({ ...prev, [sum.id]: undefined }));
                                      }}
                                      style={{
                                        padding: '5px 12px',
                                        borderRadius: '8px',
                                        border: `1.5px solid ${optBorder}`,
                                        background: selected ? '#ede9fe' : '#ffffff',
                                        color: selected ? '#5b21b6' : '#334155',
                                        fontSize: '0.8rem',
                                        fontWeight: 800,
                                        cursor: 'pointer'
                                      }}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Numeric Answer Fields */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.7rem', marginBottom: '0.85rem' }}>
                            {(sum.fields || []).map((f) => {
                              const fOk = result?.fieldStatus?.[f.key];
                              const inputBorder = result?.checked
                                ? (fOk ? '2px solid #16a34a' : '2px solid #ef4444')
                                : '1px solid #cbd5e1';
                              return (
                                <div key={f.key}>
                                  <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '3px' }}>
                                    {f.label}
                                  </label>
                                  <input
                                    type="text"
                                    inputMode="numeric"
                                    placeholder="Enter ₹ amount"
                                    value={ans[f.key] ?? ''}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      setInteractiveInputs(prev => ({ ...prev, [sum.id]: { ...(prev[sum.id] || {}), [f.key]: val } }));
                                      setInteractiveChecked(prev => ({ ...prev, [sum.id]: undefined }));
                                    }}
                                    style={{
                                      width: '100%',
                                      padding: '0.48rem 0.65rem',
                                      borderRadius: '8px',
                                      border: inputBorder,
                                      background: '#ffffff',
                                      fontSize: '0.88rem',
                                      fontWeight: 700,
                                      boxSizing: 'border-box'
                                    }}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          {/* Action Buttons & Live Feedback */}
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                onClick={() => checkSum(sum)}
                                style={{ background: '#7c3aed', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '6px 14px', fontSize: '0.82rem', fontWeight: 800, cursor: 'pointer' }}
                              >
                                Check Sum
                              </button>
                              <button
                                type="button"
                                onClick={() => setInteractiveShowSteps(prev => ({ ...prev, [sum.id]: !prev[sum.id] }))}
                                style={{ background: '#ffffff', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '6px 12px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                              >
                                {stepsOpen ? 'Hide Working' : 'Show Working'}
                              </button>
                            </div>

                            {result?.checked && (
                              <span style={{ fontSize: '0.84rem', fontWeight: 800, color: result.allCorrect ? '#15803d' : '#c2410c' }}>
                                {result.allCorrect
                                  ? '✅ Perfect! All values matched.'
                                  : (!result.optOk ? '⚠️ Check the selected GST Type and highlighted ₹ boxes.' : '⚠️ Check the red highlighted ₹ box(es) and try again.')}
                              </span>
                            )}
                          </div>

                          {stepsOpen && (
                            <div style={{ marginTop: '0.75rem', background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0.75rem 0.9rem' }}>
                              <div style={{ fontWeight: 800, fontSize: '0.8rem', color: '#1d4ed8', marginBottom: '4px' }}>
                                Step-by-Step Working:
                              </div>
                              {(sum.steps || []).map((st, stI) => (
                                <div key={stI} style={{ fontSize: '0.83rem', color: '#334155', lineHeight: 1.5, marginBottom: stI < sum.steps.length - 1 ? '3px' : 0 }}>
                                  • {st}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => handleTabChange('overview')}>Back</button>
              <button className="btn btn-primary" onClick={() => handleTabChange(effectiveDayId === 'day1' ? 'quiz' : 'assignment')} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {effectiveDayId === 'day1' ? 'Take Quick Quiz' : 'Proceed to Assignment'} <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 4: ASSIGNMENT & FEEDBACK */}
        {activeTab === 'assignment' && (
          <motion.div
            key="assignment"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            {/* Homework Assignment Tasks */}
            <div className="panel" style={{ borderTop: '5px solid #059669', marginBottom: '2rem' }}>
              <h3 style={{ color: '#0f172a', marginTop: 0, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem' }}>
                <ClipboardList size={22} color="#059669" /> Daily Homework Assignment
              </h3>
              <p style={{ color: '#475569', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>
                {dayData.assignment}
              </p>
            </div>

            {/* Submission Status Alert */}
            {currentValidation?.status && (
              <div style={{
                padding: '1.2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                border: '1px solid',
                background: currentValidation.status === 'approved' ? '#f0fdf4' : currentValidation.status === 'rejected' ? '#fef2f2' : '#fffbeb',
                borderColor: currentValidation.status === 'approved' ? '#86efac' : currentValidation.status === 'rejected' ? '#fca5a5' : '#fde047',
                color: currentValidation.status === 'approved' ? '#166534' : currentValidation.status === 'rejected' ? '#991b1b' : '#854d0e',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1rem', marginBottom: '0.4rem' }}>
                  {currentValidation.status === 'approved' && <><CheckCircle size={18} /> Staff Evaluation: Approved ✅</>}
                  {currentValidation.status === 'pending' && <><Clock size={18} /> Assignment Submitted — Pending Staff Evaluation ⏳</>}
                  {currentValidation.status === 'rejected' && <><AlertTriangle size={18} /> Revision Requested by Staff ⚠️</>}
                </div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {currentValidation.status === 'approved' && 'Your assignment and reflection have been approved. Next day is fully unlocked!'}
                  {currentValidation.status === 'pending' && 'Your assignment has been recorded! Staff will evaluate your answers to permanently verify completion.'}
                  {currentValidation.status === 'rejected' && (currentValidation.staffFeedback || 'Please refine your submission answers and resubmit.')}
                </div>
              </div>
            )}

            {/* Submission Form */}
            <form onSubmit={handleSubmitAssignment} style={{ background: '#f8fafc', padding: '1.8rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
              <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontWeight: 800, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Send size={18} color="#059669" /> Submit Assignment Solutions & Student Feedback
              </h4>

              {/* Assignment Solutions Box */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontWeight: 700, color: '#334155', fontSize: '0.92rem', marginBottom: '0.5rem' }}>
                  1. Practical Solutions & Entry Answers:
                </label>
                <textarea
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  placeholder="Enter your journal entries, debits/credits, group folders, or Trial Balance totals here..."
                  rows={4}
                  style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.92rem', fontFamily: 'inherit', boxSizing: 'border-box' }}
                />
              </div>

              {/* Student Feedback & Learning Reflection */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label style={{ fontWeight: 700, color: '#334155', fontSize: '0.92rem' }}>
                    2. Learning Reflection & Feedback (Required min 50 characters):
                  </label>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: studentFeedback.trim().length >= MIN_CHARS ? '#10b981' : '#dc2626' }}>
                    {studentFeedback.trim().length} / {MIN_CHARS} chars
                  </span>
                </div>
                <textarea
                  value={studentFeedback}
                  onChange={(e) => setStudentFeedback(e.target.value)}
                  placeholder="Write a brief reflection on what you learned today in Tally Prime, what was easy, and what you practiced..."
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.8rem',
                    borderRadius: '8px',
                    border: feedbackError ? '2px solid #ef4444' : '1px solid #cbd5e1',
                    fontSize: '0.92rem',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box'
                  }}
                />
                {feedbackError && (
                  <p style={{ color: '#dc2626', fontSize: '0.84rem', marginTop: '0.4rem', fontWeight: 600 }}>
                    ⚠️ Please provide at least {MIN_CHARS} characters of learning reflection before submitting for staff evaluation.
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.7rem 1.6rem',
                    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                    border: 'none',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(5,150,105,0.2)'
                  }}
                >
                  <Send size={16} /> Submit for Staff Review & Unlock Next Day
                </button>

                {isSubmittedSuccess && (
                  <span style={{ color: '#166534', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Check size={16} /> Successfully Submitted!
                  </span>
                )}
              </div>
            </form>

            {/* Staff Feedback Display */}
            {currentValidation?.staffFeedback && (
              <div style={{ background: '#f8fafc', borderLeft: '4px solid #16a34a', borderRadius: '0 10px 10px 0', padding: '1.15rem 1.3rem', marginBottom: '2rem', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MessageSquare size={16} color="#16a34a" /> Feedback from {currentValidation.validatedBy || 'Staff Instructor'}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    {currentValidation.validatedAt || 'Reviewed'}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55, color: '#334155', fontStyle: 'italic' }}>
                  &ldquo;{currentValidation.staffFeedback}&rdquo;
                </p>
              </div>
            )}

            {/* Interactive Staff Evaluation Panel (Instructor Mode only) */}
            {isStaff && (
              <div style={{ background: '#faf5ff', border: '2px solid #c084fc', borderRadius: '14px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 4px 14px rgba(147, 51, 234, 0.12)' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#6b21a8', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Award size={20} /> Staff Evaluation &amp; Validation Panel (Instructor Mode)
                  </h4>
                  <span style={{ fontSize: '0.82rem', color: '#7e22ce' }}>
                    Staff members validate student assignments and feedback to unlock next day content.
                  </span>
                </div>
                <div style={{ background: 'white', border: '1px solid #d8b4fe', borderRadius: '10px', padding: '1rem' }}>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.88rem', color: '#581c87', marginBottom: '6px' }}>
                    Staff Feedback Remarks to Student:
                  </label>
                  <textarea
                    rows={3}
                    value={staffFeedbackInput}
                    onChange={(e) => setStaffFeedbackInput(e.target.value)}
                    placeholder="Enter instructor evaluation comments..."
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #c084fc', fontSize: '0.88rem', outline: 'none', marginBottom: '12px', boxSizing: 'border-box' }}
                  />
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => handleStaffApproval('approved')}
                      style={{ background: '#16a34a', color: 'white', border: 'none', padding: '0.65rem 1.35rem', borderRadius: '8px', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Check size={16} /> Approve &amp; Unlock {nextModTitle || 'Next Day'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStaffApproval('rejected')}
                      style={{ background: '#dc2626', color: 'white', border: 'none', padding: '0.65rem 1.35rem', borderRadius: '8px', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <AlertTriangle size={16} /> Request Revision
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => handleTabChange('practical')}>Back</button>
              <button className="btn btn-primary" onClick={() => handleTabChange('quiz')} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                Take Quick Quiz <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 5: QUICK QUIZ WITH INSTANT FEEDBACK */}
        {activeTab === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.3rem', fontWeight: 800 }}>
                  <HelpCircle size={24} color="#059669" /> Daily Assessment Quiz ({dayData.quiz.length} Questions)
                </h3>
                <p style={{ margin: '0.3rem 0 0 0', color: '#64748b', fontSize: '0.92rem' }}>
                  Select an answer for each question and click <strong>Check Answer</strong> for immediate explanation.
                </p>
              </div>

              {totalChecked > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: '#f0fdf4', border: '1px solid #86efac', padding: '0.5rem 1rem', borderRadius: '10px', fontWeight: 800, color: '#166534' }}>
                    Score: {currentScore} / {dayData.quiz.length} ({Math.round((currentScore / dayData.quiz.length) * 100)}%)
                  </div>
                  <button onClick={handleResetQuiz} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}>
                    <RotateCcw size={14} /> Retry
                  </button>
                </div>
              )}
            </div>

            {/* Questions List */}
            <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {dayData.quiz.map((qItem, qIdx) => {
                const isSelected = quizSelected[qIdx] !== undefined;
                const isChecked = Boolean(quizChecked[qIdx]);
                const chosenOpt = quizSelected[qIdx];
                const isCorrect = isChecked && chosenOpt === qItem.ans;

                return (
                  <div key={qIdx} style={{ background: '#f8fafc', padding: '1.6rem', borderRadius: '16px', border: isChecked ? (isCorrect ? '2px solid #22c55e' : '2px solid #ef4444') : '1px solid #e2e8f0', transition: 'all 0.2s' }}>
                    <strong style={{ color: '#0f172a', display: 'block', fontSize: '1.05rem', marginBottom: '1.2rem', lineHeight: 1.5 }}>
                      Q{qIdx + 1}: {qItem.q}
                    </strong>
                    
                    <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1rem' }}>
                      {qItem.opts.map((opt, optIdx) => {
                        const isThisChosen = chosenOpt === optIdx;
                        const isThisCorrect = optIdx === qItem.ans;

                        let optBg = 'white';
                        let optBorder = '1px solid #cbd5e1';
                        let optColor = '#334155';
                        let optFontWeight = 500;

                        if (isChecked) {
                          if (isThisCorrect) {
                            optBg = '#f0fdf4';
                            optBorder = '2px solid #22c55e';
                            optColor = '#166534';
                            optFontWeight = 700;
                          } else if (isThisChosen) {
                            optBg = '#fef2f2';
                            optBorder = '2px solid #ef4444';
                            optColor = '#991b1b';
                            optFontWeight = 700;
                          }
                        } else if (isThisChosen) {
                          optBg = '#eff6ff';
                          optBorder = '2px solid #3b82f6';
                          optColor = '#1d4ed8';
                          optFontWeight = 700;
                        }

                        return (
                          <div
                            key={optIdx}
                            onClick={() => handleSelectQuizOption(qIdx, optIdx)}
                            style={{
                              background: optBg,
                              border: optBorder,
                              color: optColor,
                              fontWeight: optFontWeight,
                              padding: '0.8rem 1.2rem',
                              borderRadius: '10px',
                              cursor: isChecked ? 'default' : 'pointer',
                              fontSize: '0.92rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              transition: 'all 0.15s'
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{ 
                                display: 'inline-flex', 
                                width: '24px', 
                                height: '24px', 
                                borderRadius: '50%', 
                                background: isThisChosen ? (isChecked ? (isThisCorrect ? '#16a34a' : '#dc2626') : '#2563eb') : '#f1f5f9',
                                color: isThisChosen ? 'white' : '#64748b',
                                alignItems: 'center', 
                                justifyContent: 'center',
                                fontSize: '0.8rem',
                                fontWeight: 800
                              }}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              {opt}
                            </span>
                            {isChecked && isThisCorrect && <Check size={18} color="#16a34a" />}
                          </div>
                        );
                      })}
                    </div>

                    {/* Check Answer Button */}
                    {!isChecked && isSelected && (
                      <button
                        onClick={() => handleCheckQuizQuestion(qIdx)}
                        style={{
                          marginTop: '0.5rem',
                          background: '#059669',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.5rem 1.4rem',
                          cursor: 'pointer',
                          fontWeight: 700,
                          fontSize: '0.88rem'
                        }}
                      >
                        Check Answer
                      </button>
                    )}

                    {/* Instant Feedback & Accounting Explanation */}
                    {isChecked && (
                      <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                        <div style={{ fontWeight: 800, color: isCorrect ? '#15803d' : '#dc2626', marginBottom: '0.4rem', fontSize: '0.95rem' }}>
                          {isCorrect ? '✅ Correct Answer!' : `❌ Incorrect. Correct Answer: Option ${String.fromCharCode(65 + qItem.ans)} (${qItem.opts[qItem.ans]})`}
                        </div>
                        {qItem.exp && (
                          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.8rem', color: '#166534', fontSize: '0.88rem', lineHeight: 1.5 }}>
                            <strong>💡 Accounting Rule:</strong> {qItem.exp}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => handleTabChange(effectiveDayId === 'day1' ? 'practical' : 'assignment')}>Back</button>
              <button className="btn btn-primary" onClick={() => handleTabChange('reflection')} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                Proceed to Self Check <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 6: REFLECTION & UNLOCK STATUS */}
        {activeTab === 'reflection' && (
          <motion.div
            key="reflection"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="learning-card"
          >
            <div className="panel" style={{ borderTop: '5px solid #059669', marginBottom: '2rem' }}>
              <h3 style={{ color: '#0f172a', marginTop: 0, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem' }}>
                <CheckCircle size={22} color="#059669" /> Daily Student Self Check
              </h3>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Check each item you feel confident about. If you leave any item unchecked, we recommend reviewing the lesson notes and practicing again in Tally Prime.
              </p>

              <div style={{ display: 'grid', gap: '0.8rem' }}>
                {dayData.reflection.map((ref, idx) => {
                  const isChecked = !!reflectionChecks[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => handleReflectionToggle(idx)}
                      style={{
                        background: isChecked ? '#f0fdf4' : 'white',
                        border: `1px solid ${isChecked ? '#bbf7d0' : '#cbd5e1'}`,
                        padding: '1rem 1.2rem',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        transition: 'all 0.15s'
                      }}
                    >
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        border: '2px solid',
                        borderColor: isChecked ? '#10b981' : '#64748b',
                        background: isChecked ? '#10b981' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.15s'
                      }}>
                        {isChecked && <Check size={14} color="white" />}
                      </div>
                      <span style={{ color: isChecked ? '#065f46' : '#334155', fontSize: '0.95rem', fontWeight: 600 }}>
                        {ref}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Locking & Next Day Flow Banner */}
            {nextModId && (
              <div style={{
                background: isNextLocked ? '#fffbeb' : '#f0fdf4',
                border: isNextLocked ? '1px solid #fde047' : '1px solid #86efac',
                padding: '1.4rem',
                borderRadius: '14px',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                {isNextLocked ? <Lock size={22} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} /> : <Unlock size={22} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />}
                <div>
                  <strong style={{ color: isNextLocked ? '#92400e' : '#166534', fontSize: '1rem', display: 'block', marginBottom: '0.3rem' }}>
                    {isNextLocked ? `🔒 ${nextModTitle} is currently locked` : `🔓 ${nextModTitle} is unlocked!`}
                  </strong>
                  <p style={{ margin: 0, color: isNextLocked ? '#78350f' : '#14532d', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    {isNextLocked ? (
                      currentValidation?.status === 'pending' ?
                        'Your assignment is submitted and currently under review by instructors. Once evaluated, next day will be unlocked permanently.' :
                        'Submit your assignment & feedback in the Assignment tab to send it for staff evaluation and unlock the next day.'
                    ) : (
                      'Great job! You have satisfied all prerequisites. You can proceed to the next module.'
                    )}
                  </p>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-outline" onClick={() => handleTabChange('quiz')}>Back to Quiz</button>
              
              {nextModId ? (
                <button 
                  className="btn btn-primary" 
                  onClick={() => onNavigate(nextModId, 'overview')} 
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  Proceed to {nextModTitle} <ArrowRight size={16} />
                </button>
              ) : (
                <button 
                  className="btn btn-primary" 
                  onClick={() => onNavigate('dashboard', '')} 
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  Finish Course! Return to Dashboard <CheckCircle size={16} />
                </button>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
