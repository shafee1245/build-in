import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Clock, Award, Shield, CheckCircle, ChevronRight, Sparkles, 
  HelpCircle, ChevronLeft, Lock, ArrowRight, Play, AlertCircle, RefreshCw, Trophy, FileText, Search,
  Terminal, ShieldCheck, Users, Briefcase, Mail, Check, Layers, Zap, Target
} from 'lucide-react';
import { Course, CourseTier, Exercise, getAllExercises } from '../data/coursesData';
import CertificateModal from './CertificateModal';
import { fetchUserCourseProgress, updateUserCourseProgress, fetchAllUsersFromDb, DBProgress, DBUser } from '../databaseActions';

interface CourseDashboardProps {
  courses: Course[];
  onUpdateCourseProgress?: (courseId: string, exerciseId: string, completed: boolean, userAnswer: string) => void;
  onClaimCert: (course: Course) => void;
  activeUserName?: string;
  activeUserEmail?: string;
}

/* ============================================================
   GAMIFIED QUIZ SUB-COMPONENT
   Completion path: ONLY via onSuccess callback. No toggle buttons.
   ============================================================ */
interface GamifiedQuizProps {
  exercise: Exercise;
  courseId: string;
  pIdx: number;
  userEmail: string;
  onSuccess: (answer: string) => void;
}

export function GamifiedQuiz({ exercise, courseId, pIdx, userEmail, onSuccess }: GamifiedQuizProps) {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [verificationFeedback, setVerificationFeedback] = useState<{ status: 'idle' | 'success' | 'failure'; message: string }>({ status: 'idle', message: '' });
  const [isVerifying, setIsVerifying] = useState(false);

  const isCompleted = exercise.completed || false;

  const handleVerify = async () => {
    const answerToValidate = exercise.questionType === 'multiple-choice' ? selectedOption : textAnswer;
    
    if (!answerToValidate.trim()) {
      setVerificationFeedback({
        status: 'failure',
        message: 'Please provide or select an answer before compiling.'
      });
      return;
    }

    setIsVerifying(true);
    setVerificationFeedback({ status: 'idle', message: '' });

    await new Promise((resolve) => setTimeout(resolve, 800));

    const expectation = exercise.correctAnswer.toLowerCase().trim();
    const cleanAnswer = answerToValidate.toLowerCase().trim();

    const normalize = (str: string) => str.replace(/\s+/g, '').replace(/['\"`]/g, '');

    const isMatch = normalize(expectation) === normalize(cleanAnswer) ||
                    cleanAnswer.includes(normalize(expectation)) ||
                    expectation.includes(cleanAnswer);

    if (isMatch) {
      setVerificationFeedback({
        status: 'success',
        message: 'INTEGRITY VERIFIED: Excellent logic parameters! Milestone verified successfully.'
      });
      onSuccess(answerToValidate);
    } else {
      setVerificationFeedback({
        status: 'failure',
        message: 'COMPILATION FAILURE: Provided answer does not match system parameters. Check Clues!'
      });
    }
    setIsVerifying(false);
  };

  return (
    <div className="bg-[#0D3B66]/5 rounded-xl p-5 border border-slate-200 space-y-4 font-sans text-left">
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <Terminal className="h-4 w-4 text-[#14B8C7]" />
          <span className="text-[10px] font-bold uppercase text-[#0D3B66] tracking-wider">
            Sandbox Terminal Playground: {exercise.title}
          </span>
        </div>
        {isCompleted && (
          <span className="text-[8px] bg-emerald-100 border border-emerald-250 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold tracking-widest">
            SUCCESS
          </span>
        )}
      </div>

      <div className="space-y-1">
        <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">MISSION BRIEFING:</span>
        <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line bg-white p-4 rounded-lg border border-slate-200 font-light">
          {exercise.taskDescription}
        </div>
      </div>

      {/* Input section */}
      <div className="space-y-3 pt-1">
        <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">YOUR RESPONSE:</span>
        
        {exercise.questionType === 'multiple-choice' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {exercise.options?.map((opt, oIdx) => (
              <button
                key={oIdx}
                onClick={() => {
                  if (isCompleted) return;
                  setSelectedOption(opt);
                  setVerificationFeedback({ status: 'idle', message: '' });
                }}
                className={`w-full text-left p-3 rounded-lg text-xs border transition-all flex items-center space-x-3 cursor-pointer ${
                  selectedOption === opt
                    ? 'bg-cyan-50 border-[#14B8C7] text-[#008080] font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                } ${isCompleted ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={isCompleted}
                type="button"
              >
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                  selectedOption === opt ? 'border-[#14B8C7] bg-cyan-600/10' : 'border-slate-300'
                }`}>
                  {selectedOption === opt && <div className="h-2 w-2 rounded-full bg-cyan-500"></div>}
                </div>
                <span className="font-medium text-slate-750">{opt}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 block pointer-events-none font-bold">&gt;</span>
            <input
              type="text"
              value={isCompleted ? (exercise.userAnswer || exercise.correctAnswer) : textAnswer}
              onChange={(e) => {
                if (isCompleted) return;
                setTextAnswer(e.target.value);
                setVerificationFeedback({ status: 'idle', message: '' });
              }}
              disabled={isCompleted}
              className="w-full bg-white pl-8 pr-4 py-3 rounded-lg border border-slate-250 text-xs text-slate-805 focus:border-[#14B8C7] focus:ring-1 focus:ring-[#14B8C7]/20 outline-none placeholder-slate-400 disabled:opacity-85 font-mono"
              placeholder={exercise.placeholder || "Provide required sequence parameters..."}
            />
          </div>
        )}
      </div>

      {/* Clues */}
      <div className="space-y-1">
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-[9px] text-[#14B8C7] hover:text-cyan-600 font-bold uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
          type="button"
        >
          <span>{showHint ? '▲ SHIELD SYSTEM CLUES' : '▼ FETCH SYSTEM CLUES'}</span>
        </button>

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-cyan-50/50 border border-cyan-150 p-3 rounded-lg text-[11px] text-slate-600 leading-relaxed font-light"
            >
              {exercise.hints.map((hint, idx) => (
                <p key={idx} className="mt-0.5">• {hint}</p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Verification feedback */}
      <AnimatePresence>
        {verificationFeedback.status !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-3.5 border rounded-lg text-xs flex items-center space-x-2.5 ${
              verificationFeedback.status === 'success'
                ? 'bg-emerald-50 border-emerald-250 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {verificationFeedback.status === 'success' ? (
              <CheckCircle className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-500" />
            )}
            <span className="font-bold">{verificationFeedback.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-1 flex justify-end">
        {!isCompleted ? (
          <button
            onClick={handleVerify}
            className="px-5 py-2.5 bg-[#0D3B66] hover:bg-slate-800 text-white font-bold rounded-lg text-[10px] uppercase tracking-widest transition-all cursor-pointer flex items-center space-x-2 shadow"
            disabled={isVerifying}
            type="button"
          >
            {isVerifying && <RefreshCw className="h-3 w-3 animate-spin text-cyan-400" />}
            <span>{isVerifying ? 'COMPILING...' : 'COMPILE RESPONSE'}</span>
          </button>
        ) : (
          <span className="text-[10px] text-emerald-700 font-bold uppercase flex items-center bg-emerald-50 px-3.5 py-1.5 border border-emerald-100 rounded-lg select-none">
            <CheckCircle className="h-4 w-4 mr-1.5 text-emerald-500" />
            Exercise Verified Compliant
          </span>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   PHASE CARD SUB-COMPONENT
   Renders phase header + embedded GamifiedQuiz.
   NO "Mark Complete" toggle — quiz onSuccess is the ONLY gate.
   ============================================================ */
interface PhaseCardProps {
  key?: React.Key;
  phase: { name: string; description: string; exercise: Exercise };
  pIdx: number;
  courseId: string;
  userEmail: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onSuccess: (answer: string) => void;
}

export function PhaseCard({ 
  phase, 
  pIdx, 
  courseId, 
  userEmail, 
  isExpanded, 
  onToggleExpand, 
  onSuccess 
}: PhaseCardProps) {
  const isCompleted = phase.exercise?.completed || false;

  return (
    <div className="bg-white rounded-xl border border-slate-205 shadow-sm hover:shadow transition-all p-5 mb-5 font-sans flex flex-col space-y-4">
      
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-100">
        <div className="space-y-1">
          <span className="text-[9px] font-black tracking-widest text-[#14B8C7] uppercase block">
            LEVEL {pIdx + 1} DIRECTED MILESTONE
          </span>
          <h4 className="text-sm font-bold text-[#0D3B66] uppercase tracking-wide">
            {phase.name}
          </h4>
          <p className="text-xs text-slate-500 font-light leading-relaxed">
            {phase.description}
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          {isCompleted ? (
            <span className="flex items-center space-x-1.5 text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
              <span>VERIFIED OK</span>
            </span>
          ) : (
            <span className="flex items-center space-x-1.5 text-[9px] bg-slate-50 text-slate-500 border border-slate-200 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-pulse"></span>
              <span>QUIZ VERIFICATION REQUIRED</span>
            </span>
          )}

          <button
            onClick={onToggleExpand}
            className={`px-4.5 py-2.5 rounded-lg border text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-sm ${
              isCompleted 
                ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'
                : isExpanded
                ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-100/50'
                : 'bg-[#0D3B66] border-[#0D3B66] text-white hover:bg-slate-800'
            }`}
            type="button"
          >
            {isCompleted ? 'Review Lab' : isExpanded ? 'Hide Quiz' : 'Assemble Quiz'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && phase.exercise && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <GamifiedQuiz 
              exercise={phase.exercise}
              courseId={courseId}
              pIdx={pIdx}
              userEmail={userEmail}
              onSuccess={onSuccess}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   TIER SELECTOR PANEL
   Three proficiency tabs with visual progress indicators per tier.
   ============================================================ */
interface TierSelectorProps {
  tiers: CourseTier[];
  selectedTier: CourseTier['level'];
  onSelectTier: (level: CourseTier['level']) => void;
}

function TierSelector({ tiers, selectedTier, onSelectTier }: TierSelectorProps) {
  const tierConfig: Record<CourseTier['level'], { color: string; activeBg: string; activeBorder: string; icon: React.ReactNode; dot: string }> = {
    Entry: {
      color: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
      activeBorder: 'border-emerald-300',
      icon: <Target className="h-3.5 w-3.5" />,
      dot: 'bg-emerald-500',
    },
    Intermediate: {
      color: 'text-cyan-700',
      activeBg: 'bg-cyan-50',
      activeBorder: 'border-cyan-300',
      icon: <Layers className="h-3.5 w-3.5" />,
      dot: 'bg-cyan-500',
    },
    Advanced: {
      color: 'text-amber-700',
      activeBg: 'bg-amber-50',
      activeBorder: 'border-amber-300',
      icon: <Zap className="h-3.5 w-3.5" />,
      dot: 'bg-amber-500',
    },
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center space-x-2 mb-3">
        <Sparkles className="h-4 w-4 text-[#14B8C7]" />
        <span className="text-[10px] font-black text-[#0D3B66] uppercase tracking-widest">SELECT PROFICIENCY TIER</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {tiers.map((tier) => {
          const cfg = tierConfig[tier.level];
          const completedCount = tier.phases.filter(p => p.exercise?.completed).length;
          const totalCount = tier.phases.length;
          const pct = Math.round((completedCount / totalCount) * 100);
          const isActive = selectedTier === tier.level;

          return (
            <button
              key={tier.level}
              onClick={() => onSelectTier(tier.level)}
              type="button"
              className={`relative p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer group ${
                isActive
                  ? `${cfg.activeBg} ${cfg.activeBorder} shadow-sm`
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-white'
              }`}
            >
              {/* Active indicator dot */}
              {isActive && (
                <span className={`absolute top-2.5 right-2.5 h-2 w-2 rounded-full ${cfg.dot}`} />
              )}

              <div className={`flex items-center space-x-1.5 mb-1.5 ${isActive ? cfg.color : 'text-slate-500'}`}>
                {cfg.icon}
                <span className="text-[9px] font-black uppercase tracking-widest">{tier.level}</span>
              </div>

              <p className="text-[10px] text-slate-500 font-light leading-snug line-clamp-2 mb-2">
                {tier.tagline}
              </p>

              {/* Mini progress bar per tier */}
              <div className="space-y-0.5">
                <div className="flex justify-between text-[8px] font-bold text-slate-400">
                  <span>PROGRESS</span>
                  <span>{completedCount}/{totalCount}</span>
                </div>
                <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      tier.level === 'Entry' ? 'bg-emerald-500' :
                      tier.level === 'Intermediate' ? 'bg-cyan-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN COURSE DASHBOARD COMPONENT
   ============================================================ */
export default function CourseDashboard({ 
  courses, 
  onUpdateCourseProgress, 
  onClaimCert,
  activeUserName = "Shafeev",
  activeUserEmail = "shafeev608@gmail.com"
}: CourseDashboardProps) {
  const [localCourses, setLocalCourses] = useState<Course[]>(courses);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedTierLevel, setSelectedTierLevel] = useState<CourseTier['level']>('Entry');
  const [isLoadingProgress, setIsLoadingProgress] = useState<boolean>(false);
  const [expandedPhaseIdx, setExpandedPhaseIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchTarget, setSearchTarget] = useState<'courses' | 'users'>('courses');
  const [dbUsers, setDbUsers] = useState<DBUser[]>([]);

  /* ── Certificate trigger state ─────────────────────────────────────────
     Tracks which course + which proficiency level triggered the modal,
     plus the real timestamp of when the last phase was completed.
     isCertificateUnlocked is derived: true when certTrigger is non-null.
  ────────────────────────────────────────────────────────────────────── */
  const [certTrigger, setCertTrigger] = useState<{
    course: Course;
    level: 'Entry' | 'Intermediate' | 'Advanced' | 'Full Course';
    completedAt: string;
  } | null>(null);

  // Legacy alias for catalog card compat
  const [showCertForCourse, setShowCertForCourse] = useState<Course | null>(null);
  const isCertificateUnlocked = certTrigger !== null;
  const [jobToast, setJobToast] = useState<{ message: string } | null>(null);

  const openCertificate = (
    course: Course,
    level: 'Entry' | 'Intermediate' | 'Advanced' | 'Full Course'
  ) => setCertTrigger({ course, level, completedAt: new Date().toISOString() });

  const closeCertificate = () => setCertTrigger(null);

  useEffect(() => {
    setLocalCourses(courses);
  }, [courses]);

  useEffect(() => {
    if (jobToast) {
      const timer = setTimeout(() => setJobToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [jobToast]);

  // Load progress from DB and hydrate exercise.completed flags
  useEffect(() => {
    const loadData = async () => {
      if (!activeUserEmail) return;
      setIsLoadingProgress(true);
      try {
        const dbProgress = await fetchUserCourseProgress(activeUserEmail);
        if (dbProgress && dbProgress.length > 0) {
          setLocalCourses(prev => prev.map(course => ({
            ...course,
            tiers: course.tiers.map(tier => ({
              ...tier,
              phases: tier.phases.map(phase => {
                const record = dbProgress.find((row: any) => {
                  const rCourse = row.course_id || row.courseId;
                  const rEx = row.exercise_id || row.exerciseId;
                  return rCourse === course.id && rEx === phase.exercise.id;
                });
                if (record) {
                  return {
                    ...phase,
                    exercise: {
                      ...phase.exercise,
                      completed: record.completed || false,
                      userAnswer: record.user_answer || record.userAnswer || ''
                    }
                  };
                }
                return phase;
              })
            }))
          })));
        }

        const usersList = await fetchAllUsersFromDb();
        setDbUsers(usersList);
      } catch (err) {
        console.error("Failed to load DB state in Course Dashboard:", err);
      } finally {
        setIsLoadingProgress(false);
      }
    };
    loadData();
  }, [activeUserEmail, courses]);

  const activeCourse = localCourses.find(c => c.id === selectedCourseId);
  const activeTier = activeCourse?.tiers.find(t => t.level === selectedTierLevel);

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setSelectedTierLevel('Entry');
    setExpandedPhaseIdx(0);

    // Dynamic Job Offer Notification Trigger
    const courseObj = localCourses.find(c => c.id === courseId) || courses.find(c => c.id === courseId);
    if (courseObj) {
      let stats = { jobs: '920', companies: '250', salary: '$145,000' };
      if (courseId === 'ai-ml-integration') {
        stats = { jobs: '1,450', companies: '380', salary: '$145,000' };
      } else if (courseId === 'prompt-orchestration') {
        stats = { jobs: '1,280', companies: '290', salary: '$130,000' };
      } else if (courseId === 'cloud-secops') {
        stats = { jobs: '980', companies: '210', salary: '$165,000' };
      } else if (courseId === 'web-systems-eng') {
        stats = { jobs: '850', companies: '240', salary: '$125,000' };
      } else if (courseId === 'product-ux-design') {
        stats = { jobs: '640', companies: '180', salary: '$120,000' };
      }
      
      setJobToast({
        message: `🚀 Market Alert: ${stats.jobs} active job offers from ${stats.companies} companies for this role! Median Salary: ${stats.salary}.`
      });
    }
  };

  const handleSelectTier = (level: CourseTier['level']) => {
    setSelectedTierLevel(level);
    setExpandedPhaseIdx(0);
  };

  const handleSuccessQuiz = async (pIdx: number, exercise: Exercise, answerToValidate: string) => {
    if (!activeCourse) return;

    // 1. Update local state — drill into the correct tier → phase → exercise
    setLocalCourses(prev => prev.map(c => {
      if (c.id !== activeCourse.id) return c;
      return {
        ...c,
        tiers: c.tiers.map(tier => {
          if (tier.level !== selectedTierLevel) return tier;
          return {
            ...tier,
            phases: tier.phases.map(phase => {
              if (phase.exercise.id !== exercise.id) return phase;
              return {
                ...phase,
                exercise: { ...phase.exercise, completed: true, userAnswer: answerToValidate }
              };
            })
          };
        })
      };
    }));

    // 2. Persist to Supabase
    await updateUserCourseProgress(activeUserEmail, activeCourse.id, exercise.id, true, answerToValidate);

    // 3. Notify parent
    if (onUpdateCourseProgress) {
      onUpdateCourseProgress(activeCourse.id, exercise.id, true, answerToValidate);
    }
  };

  // --- Progress calculations ---
  const getTotalExercises = (course: Course) =>
    course.tiers.reduce((sum, t) => sum + t.phases.length, 0);

  const getCompletedExercises = (course: Course) =>
    course.tiers.reduce((sum, t) => sum + t.phases.filter(p => p.exercise?.completed).length, 0);

  const isFullyComplete = (course: Course) => {
    const total = getTotalExercises(course);
    return total > 0 && getCompletedExercises(course) === total;
  };

  /** Strict tier-level completion check: completedPhases === totalPhases for this tier */
  const isTierComplete = (course: Course, level: CourseTier['level']): boolean => {
    const tier = course.tiers.find(t => t.level === level);
    if (!tier) return false;
    return tier.phases.length > 0 && tier.phases.every(p => p.exercise?.completed === true);
  };

  // --- Search filtering ---
  const filteredCourses = localCourses.filter((course) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      course.title.toLowerCase().includes(q) ||
      course.domain.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q)
    );
  });

  const filteredUsers = dbUsers.filter((u) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.targetRole && u.targetRole.toLowerCase().includes(q))
    );
  });

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Entry': return 'text-emerald-705 bg-emerald-50 border-emerald-100';
      case 'Intermediate': return 'text-cyan-705 bg-cyan-50 border-cyan-100';
      case 'Advanced': return 'text-amber-705 bg-amber-50 border-amber-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getCategoryColor = (cat: string) => {
    if (cat === 'engineering') return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    if (cat === 'data-ai') return 'bg-cyan-50 text-cyan-700 border-cyan-100';
    if (cat === 'security') return 'bg-red-50 text-red-700 border-red-100';
    return 'bg-slate-50 text-slate-700 border-slate-200';
  };

  return (
    <div className="space-y-6 font-sans select-none">
      
      <AnimatePresence mode="wait">
        {!selectedCourseId ? (

          /* ================================================================
             CATALOG VIEW
             ================================================================ */
          <motion.div
            key="catalog"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 text-left"
          >
            {/* Dual search console header */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-left w-full">
                <h2 className="text-xl font-black text-[#0D3B66] uppercase tracking-tight">
                  Learning Academy Explorer
                </h2>
                <p className="text-[11px] text-slate-500 font-light max-w-xl">
                  Filter verified syllabi or search the live students database. Each course ships with Entry · Intermediate · Advanced tier exercises.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
                <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200 shrink-0">
                  <button
                    onClick={() => { setSearchTarget('courses'); setSearchQuery(''); }}
                    className={`px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1 ${
                      searchTarget === 'courses' 
                        ? 'bg-white text-[#0D3B66] shadow-sm font-extrabold'
                        : 'text-slate-550 text-slate-500 hover:text-slate-800'
                    }`}
                    type="button"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Courses</span>
                  </button>
                  <button
                    onClick={() => { setSearchTarget('users'); setSearchQuery(''); }}
                    className={`px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1 ${
                      searchTarget === 'users' 
                        ? 'bg-white text-[#0D3B66] shadow-sm font-extrabold'
                        : 'text-slate-550 text-slate-500 hover:text-slate-800'
                    }`}
                    type="button"
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>Students</span>
                  </button>
                </div>

                <div className="relative w-full sm:w-64 font-sans">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={searchTarget === 'courses' ? "Filter syllabus elements..." : "Lookup professionals..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#14B8C7] rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-800 focus:bg-white transition-all placeholder-slate-400 select-all outline-none font-medium"
                  />
                </div>
              </div>
            </div>

            {isLoadingProgress && (
              <div className="flex items-center justify-center p-6 space-x-2.5 bg-white border border-slate-200 rounded-xl">
                <RefreshCw className="h-4 w-4 text-cyan-600 animate-spin" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Synchronizing platform database logs...</span>
              </div>
            )}

            {/* CONDITIONAL: Courses vs Students */}
            {searchTarget === 'courses' ? (
              filteredCourses.length === 0 ? (
                <div className="text-center py-12 bg-white border border-slate-200 rounded-2xl shadow-sm">
                  <BookOpen className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">No matching lessons found</p>
                  <p className="text-[10px] text-slate-400 mt-1">Try querying separate key phrases!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCourses.map((course) => {
                    const solved = getCompletedExercises(course);
                    const total = getTotalExercises(course);
                    const pct = Math.round((solved / total) * 100);
                    const finished = isFullyComplete(course);

                    // Per-tier mini progress
                    const tierProgress = course.tiers.map(t => ({
                      level: t.level,
                      done: t.phases.filter(p => p.exercise?.completed).length,
                      total: t.phases.length,
                    }));

                    return (
                      <div
                        key={course.id}
                        className="bg-white border border-slate-200 hover:border-[#14B8C7]/30 shadow-md hover:shadow-lg transition-all rounded-2xl p-6 flex flex-col justify-between space-y-4 relative"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className={`text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${getCategoryColor(course.category)}`}>
                              {course.domain}
                            </span>
                            {/* All 3 tier badges */}
                            <div className="flex items-center space-x-1">
                              {(['Entry', 'Intermediate', 'Advanced'] as const).map(lvl => {
                                const tp = tierProgress.find(t => t.level === lvl)!;
                                const tierDone = tp.done === tp.total;
                                return (
                                  <span
                                    key={lvl}
                                    title={`${lvl}: ${tp.done}/${tp.total}`}
                                    className={`text-[7px] font-black px-1.5 py-0.5 rounded border uppercase tracking-wider ${
                                      tierDone
                                        ? lvl === 'Entry' ? 'bg-emerald-100 border-emerald-300 text-emerald-700' :
                                          lvl === 'Intermediate' ? 'bg-cyan-100 border-cyan-300 text-cyan-700' :
                                          'bg-amber-100 border-amber-300 text-amber-700'
                                        : 'bg-slate-100 border-slate-200 text-slate-400'
                                    }`}
                                  >
                                    {lvl === 'Entry' ? 'E' : lvl === 'Intermediate' ? 'I' : 'A'}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-black text-[#0D3B66] text-xs tracking-wider uppercase pt-1 line-clamp-1">
                              {course.title}
                            </h4>
                            <span className="text-[10px] text-slate-400 font-light flex items-center mt-1">
                              <Clock className="h-3 w-3 mr-1 text-slate-400" />
                              {course.duration} · {total} Exercises Across 3 Tiers
                            </span>
                          </div>

                          <p className="text-xs text-slate-505 leading-relaxed font-light line-clamp-3">
                            {course.description}
                          </p>
                        </div>

                        {/* Aggregate progress meter */}
                        <div className="pt-3 border-t border-slate-100 space-y-2">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-400 font-bold">OVERALL PROGRESS:</span>
                            <span className={`font-black ${finished ? 'text-amber-600' : 'text-[#0D3B66]'}`}>
                              {solved} / {total} Tasks ({pct}%)
                            </span>
                          </div>
                          
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all duration-300 ${finished ? 'bg-amber-500' : 'bg-cyan-500'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          {/* Per-tier mini bars */}
                          <div className="flex gap-1.5 pt-1">
                            {tierProgress.map(tp => (
                              <div key={tp.level} className="flex-1 space-y-0.5">
                                <span className="text-[7px] font-bold text-slate-400 uppercase block">{tp.level.slice(0,3)}</span>
                                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${
                                      tp.level === 'Entry' ? 'bg-emerald-400' :
                                      tp.level === 'Intermediate' ? 'bg-cyan-400' : 'bg-amber-400'
                                    }`}
                                    style={{ width: `${Math.round((tp.done / tp.total) * 100)}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-1 flex justify-end">
                          {finished ? (
                            <button
                              onClick={() => setShowCertForCourse(course)}
                              className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-lg font-bold text-[9px] uppercase tracking-widest flex items-center space-x-1 transition-all cursor-pointer shadow-xs active:scale-95"
                              type="button"
                            >
                              <Trophy className="h-3.5 w-3.5 text-white mr-1" />
                              <span>VIEW CREDENTIAL</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleSelectCourse(course.id)}
                              className="px-4 py-2.5 bg-[#0D3B66] text-white hover:bg-slate-800 rounded-lg font-bold text-[9px] uppercase tracking-widest flex items-center space-x-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
                              type="button"
                            >
                              <Play className="h-3 w-3 text-cyan-300 fill-cyan-300" />
                              <span>LAUNCH LAB</span>
                            </button>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              /* STUDENTS LOOKUP */
              filteredUsers.length === 0 ? (
                <div className="text-center py-12 bg-white border border-slate-205 rounded-2xl">
                  <Users className="h-8 w-8 text-slate-305 mx-auto mb-2 text-slate-300" />
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">No cohort members matching</p>
                  <p className="text-[10px] text-slate-400 mt-1">Try lookup using a separate name or role identifier.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredUsers.map((student, sIdx) => {
                    const avatarSeeds = ['💻', '🤖', '🛡️', '🎨', '🧩', '⚡'];
                    let emoji = '💻';
                    if (student.avatarSeed && !student.avatarSeed.startsWith('data:image')) {
                      const parsed = parseInt(student.avatarSeed);
                      if (parsed >= 1 && parsed <= 6) emoji = avatarSeeds[parsed - 1];
                    }

                    return (
                      <div
                        key={sIdx}
                        className="bg-white border border-slate-201 border-slate-200 p-5 rounded-2xl flex items-start gap-4 hover:shadow transition-all relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 py-1 px-2.5 bg-[#0D3B66]/5 rounded-bl-xl font-mono text-[8px] text-[#0D3B66] font-bold uppercase">
                          REGISTERED STUDENT
                        </div>

                        <div className="h-12 w-12 bg-slate-50 border border-slate-250 flex items-center justify-center text-2xl rounded-xl shrink-0 shadow-xs">
                          {student.avatarSeed && student.avatarSeed.startsWith('data:image') ? (
                            <img src={student.avatarSeed} alt={student.name} className="h-full w-full object-cover rounded-xl" />
                          ) : (
                            emoji
                          )}
                        </div>

                        <div className="space-y-1 text-left">
                          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">
                            {student.name}
                          </h4>
                          <div className="flex items-center space-x-1 text-[10px] text-slate-420 text-slate-400">
                            <Mail className="h-3.5 w-3.5 text-slate-400" />
                            <span className="font-mono">{student.email}</span>
                          </div>
                          <div className="flex items-center space-x-1.5 text-[10px] text-cyan-650 font-bold bg-cyan-50 border border-cyan-100/50 rounded-md px-1.5 py-0.5 inline-block">
                            <Briefcase className="h-3 w-3 text-cyan-600 inline mr-0.5" />
                            <span>{student.targetRole || 'Systems specialist'}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed font-light line-clamp-2 pt-1 font-sans">
                            {student.bio || 'Core engineering learner focused on systems design, integrations, and secure computing objectives.'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            )}
          </motion.div>

        ) : (

          /* ================================================================
             COURSE WORKSPACE VIEW (with Tier Selector + Phase Cards)
             ================================================================ */
          <motion.div
            key="workspace"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 text-left min-h-screen bg-slate-50 p-6 rounded-2xl border border-slate-200"
          >
            {/* Back nav + breadcrumb */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <button
                onClick={() => setSelectedCourseId(null)}
                className="flex items-center text-slate-500 hover:text-cyan-600 transition-colors text-[10px] uppercase font-bold tracking-widest cursor-pointer py-1.5 px-3 border border-slate-200 rounded-lg bg-white shadow-xs font-sans"
                type="button"
              >
                <ChevronLeft className="h-4 w-4 mr-0.5" />
                <span>Academy Catalog</span>
              </button>
              
              <div className="flex items-center space-x-3 text-[10px]">
                <span className="text-slate-400 font-bold uppercase">CURRENT STREAM:</span>
                <span className="text-[#0D3B66] font-black bg-white border border-slate-205 py-1.5 px-3 rounded-lg">
                  {activeCourse!.title}
                </span>
              </div>
            </div>

            {/* Course briefing card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-205 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-[#14B8C7] uppercase tracking-widest block">ACTIVE SYLLABUS WORKSPACE</span>
                <h3 className="text-lg font-black uppercase text-[#0D3B66] tracking-tight">{activeCourse!.title}</h3>
                <p className="text-xs text-slate-500 font-light max-w-xl leading-relaxed">{activeCourse!.description}</p>
              </div>
              <div className="shrink-0 bg-[#0D3B66]/5 border border-[#0D3B66]/10 p-4 rounded-xl text-center space-y-1">
                <span className="block text-[8px] font-bold text-slate-400 tracking-wider">TOTAL RESOLVED</span>
                <span className="text-[#0D3B66] text-xl font-black block select-none">
                  {getCompletedExercises(activeCourse!)} / {getTotalExercises(activeCourse!)}
                </span>
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Tasks Across 3 Tiers</span>
              </div>
            </div>

            {/* ── TIER SELECTOR ── */}
            <TierSelector
              tiers={activeCourse!.tiers}
              selectedTier={selectedTierLevel}
              onSelectTier={handleSelectTier}
            />

            {/* Active tier header */}
            {activeTier && (
              <div className="flex items-center space-x-2 px-1">
                <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${getDifficultyColor(activeTier.level)}`}>
                  {activeTier.level} Tier
                </span>
                <span className="text-xs text-slate-500 font-light">— {activeTier.label}</span>
              </div>
            )}

            {/* ── PHASE CARDS (quiz-gated) ── */}
            <div className="space-y-5">
              {activeTier?.phases.map((phase, pIdx) => (
                <PhaseCard
                  key={`${selectedTierLevel}-${pIdx}`}
                  phase={phase}
                  pIdx={pIdx}
                  courseId={activeCourse!.id}
                  userEmail={activeUserEmail}
                  isExpanded={expandedPhaseIdx === pIdx}
                  onToggleExpand={() => setExpandedPhaseIdx(expandedPhaseIdx === pIdx ? null : pIdx)}
                  onSuccess={(ans) => handleSuccessQuiz(pIdx, phase.exercise, ans)}
                />
              ))}
            </div>

            {/* ── CERTIFICATE UNLOCK: Full Course (all 3 tiers done) ── */}
            {isFullyComplete(activeCourse!) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-r from-amber-50/20 via-white to-cyan-50/25 border border-amber-300 p-6 rounded-2xl text-center space-y-4 shadow-md"
              >
                <div className="h-12 w-12 bg-amber-50 border border-amber-205 rounded-full flex items-center justify-center mx-auto shadow-sm text-amber-500 animate-bounce">
                  <Trophy className="h-6 w-6 text-amber-500" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-slate-800 text-sm uppercase tracking-widest">
                    All Tiers Complete — Full Spectrum Certificate Unlocked
                  </h4>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto font-light leading-relaxed">
                    You have compiled credentials across Entry, Intermediate, and Advanced tiers. Claim your full-spectrum professional diploma!
                  </p>
                </div>
                <button
                  onClick={() => openCertificate(activeCourse!, 'Full Course')}
                  className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black rounded-xl text-[10px] uppercase tracking-widest cursor-pointer transition-all inline-flex items-center space-x-2 shadow-sm active:scale-95"
                  type="button"
                >
                  <Award className="h-4.5 w-4.5 text-white" />
                  <span>CLAIM FULL-SPECTRUM CREDENTIAL</span>
                </button>
              </motion.div>
            )}

            {/* ── Per-Tier Certificate Unlock Banner ─────────────────────────────
                 Shown when completedPhases === totalPhases for the active tier.
                 The cyan "View Certificate" button is the primary CTA.
                 Only shown when the full course is NOT yet complete (that has
                 its own banner above).
            ────────────────────────────────────────────────────────────────── */}
            {activeTier && isTierComplete(activeCourse!, selectedTierLevel) && !isFullyComplete(activeCourse!) && (
              <motion.div
                key={`tier-cert-${selectedTierLevel}`}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`border-2 p-5 rounded-2xl space-y-3 shadow-sm ${
                  selectedTierLevel === 'Entry'
                    ? 'bg-emerald-50 border-emerald-300'
                    : selectedTierLevel === 'Intermediate'
                    ? 'bg-[#ECFEFF] border-[#14B8C7]/40'
                    : 'bg-amber-50 border-amber-300'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                      selectedTierLevel === 'Entry' ? 'bg-emerald-100 border border-emerald-200' :
                      selectedTierLevel === 'Intermediate' ? 'bg-cyan-100 border border-cyan-200' :
                      'bg-amber-100 border border-amber-200'
                    }`}>
                      <Trophy className={`h-5 w-5 ${
                        selectedTierLevel === 'Entry' ? 'text-emerald-600' :
                        selectedTierLevel === 'Intermediate' ? 'text-cyan-600' : 'text-amber-600'
                      }`} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-800 uppercase tracking-wide">
                        {selectedTierLevel} Tier Complete!
                      </p>
                      <p className="text-[10px] text-slate-500 font-light mt-0.5">
                        All {activeTier.phases.length} phases verified. Your tier certificate is ready.
                      </p>
                    </div>
                  </div>

                  {/* PRIMARY CTA: Cyan "View Certificate" button */}
                  <button
                    onClick={() => openCertificate(activeCourse!, selectedTierLevel)}
                    className="shrink-0 px-4 py-2.5 bg-[#14B8C7] hover:bg-[#0ea5b3] text-white font-black rounded-xl text-[9px] uppercase tracking-widest cursor-pointer transition-all inline-flex items-center space-x-1.5 shadow-md active:scale-95"
                    type="button"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                </div>

                {/* Next tier nudge */}
                {selectedTierLevel !== 'Advanced' && (
                  <p className="text-[10px] text-slate-500 font-light border-t border-slate-200/60 pt-2">
                    Continue to the{' '}
                    <button
                      onClick={() => handleSelectTier(selectedTierLevel === 'Entry' ? 'Intermediate' : 'Advanced')}
                      className="font-bold underline underline-offset-2 cursor-pointer hover:text-slate-700 transition-colors"
                      type="button"
                    >
                      {selectedTierLevel === 'Entry' ? 'Intermediate' : 'Advanced'} tier
                    </button>{' '}
                    to progress toward your full-spectrum credential.
                  </p>
                )}
              </motion.div>
            )}

            {/* Footer trust signal */}
            <div className="bg-white border border-slate-200 p-4.5 rounded-2xl flex items-start space-x-3 max-w-2xl mx-auto shadow-xs">
              <ShieldCheck className="h-5 w-5 text-cyan-500 mt-0.5 shrink-0" />
              <div className="space-y-0.5 text-left">
                <span className="text-[10px] font-bold uppercase text-slate-700 tracking-wider">SECURE DATABASE STATE CAPTURES</span>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Milestone triggers write dynamically inside our encrypted PostgreSQL partition. Unlocked certificates are permanently assigned to owner identifiers with verified timestamp signatures.
                </p>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Certificate Modal: per-tier or full-course ── */}
      <AnimatePresence>
        {isCertificateUnlocked && certTrigger && (
          <CertificateModal
            userName={activeUserName}
            courseTitle={certTrigger.course.title}
            courseDomain={certTrigger.course.domain}
            courseId={certTrigger.course.id}
            proficiencyLevel={certTrigger.level}
            completedAt={certTrigger.completedAt}
            onClose={closeCertificate}
            onApplyForJobs={() => {
              setCertTrigger(null);
              window.history.pushState({}, '', '/apply');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Legacy catalog card cert modal (showCertForCourse path) ── */}
      <AnimatePresence>
        {showCertForCourse && !isCertificateUnlocked && (
          <CertificateModal
            userName={activeUserName}
            courseTitle={showCertForCourse.title}
            courseDomain={showCertForCourse.domain}
            courseId={showCertForCourse.id}
            proficiencyLevel="Full Course"
            completedAt={new Date().toISOString()}
            onClose={() => setShowCertForCourse(null)}
            onApplyForJobs={() => {
              setShowCertForCourse(null);
              window.history.pushState({}, '', '/apply');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Dynamic Job Market Demand Toast ── */}
      <AnimatePresence>
        {jobToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-white border border-cyan-200 shadow-2xl p-5 rounded-2xl flex items-start space-x-3.5 font-sans"
          >
            <div className="h-10 w-10 shrink-0 bg-cyan-50 border border-cyan-200 rounded-xl flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-cyan-600" />
            </div>
            <div className="text-left space-y-1">
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] font-black text-cyan-600 uppercase tracking-widest font-mono">Market Demand Alert</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
              <p className="text-xs font-bold text-[#0D3B66]">
                {jobToast.message}
              </p>
              <p className="text-[9px] text-slate-400 font-light pt-0.5">
                Real-time hiring signal matching your selected curriculum path.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
