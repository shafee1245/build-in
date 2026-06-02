import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Target, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Rocket, 
  ShieldCheck, 
  GraduationCap, 
  Compass, 
  LogOut 
} from 'lucide-react';

interface OnboardingProps {
  user: {
    email: string;
    name: string;
    avatarSeed: string;
  };
  onSubmit: (learningWhat: string, learningWhy: string) => Promise<void>;
  onLogout: () => void;
}

export default function Onboarding({ user, onSubmit, onLogout }: OnboardingProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [learningWhat, setLearningWhat] = useState('');
  const [learningWhy, setLearningWhy] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Quick Tags to prefill/append for "What"
  const quickTagsWhat = [
    "Full-Stack Web Development",
    "AI & Machine Learning",
    "Systems & Cloud Architecture",
    "Database Engineering & Scaling",
    "Data Structures & Algorithms"
  ];

  // Quick Tags to prefill/append for "Why"
  const quickTagsWhy = [
    "Accelerating my career transition",
    "Upskilling for high-impact roles",
    "Building innovative startup projects",
    "Mastering cutting-edge systems design",
    "Driven by personal technical curiosity"
  ];

  const handleNext = () => {
    if (step === 1) {
      if (!learningWhat.trim()) {
        setError('Please outline what you want to learn before proceeding.');
        return;
      }
      setError('');
      setStep(2);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setError('');
      setStep(1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!learningWhat.trim() || !learningWhy.trim()) {
      setError('Both fields must be populated to personalize your dashboard.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await onSubmit(learningWhat.trim(), learningWhy.trim());
    } catch (err: any) {
      setError(err?.message || 'Database connection error. Please try again.');
      setSubmitting(false);
    }
  };

  const handleTagClick = (tag: string, type: 'what' | 'why') => {
    setError('');
    if (type === 'what') {
      setLearningWhat(tag);
    } else {
      setLearningWhy(tag);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center px-4 py-12 font-sans select-none">
      
      {/* Premium Decorative Brand Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#0d3b66]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d3b6602_1px,transparent_1px),linear-gradient(to_bottom,#0d3b6602_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Left Logout Gate button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={onLogout}
          className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-wider text-slate-500 hover:text-red-600 transition-all py-2.5 px-4 border border-slate-200 rounded-lg bg-white shadow-sm hover:shadow cursor-pointer active:scale-95"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-lg bg-white border border-slate-200/90 shadow-xl p-8 rounded-2xl relative overflow-hidden"
      >
        {/* Glow color accent bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0D3B66] via-[#14B8C7] to-amber-500 animate-pulse" />

        {/* Stepper Header */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="h-8.5 w-8.5 rounded bg-[#0D3B66] flex items-center justify-center shadow-md">
              <Compass className="h-4.5 w-4.5 text-cyan-400 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-mono text-[9px] uppercase font-bold text-slate-400 tracking-widest block">Tailoring Experience</span>
              <span className="font-display text-sm font-black tracking-tight text-[#0D3B66] uppercase">
                Welcome, <span className="text-cyan-500">{user.name}</span>
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1.5 bg-slate-100/80 px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-500 font-mono">
            <span>Step {step} of 2</span>
            <div className="flex space-x-1 ml-1.5">
              <div className={`h-1.5 w-1.5 rounded-full transition-all ${step === 1 ? 'w-4 bg-[#14B8C7]' : 'bg-slate-300'}`} />
              <div className={`h-1.5 w-1.5 rounded-full transition-all ${step === 2 ? 'w-4 bg-[#14B8C7]' : 'bg-slate-300'}`} />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-5 p-3 px-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2 text-xs text-red-650 animate-bounce">
            <span className="font-medium">{error}</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {submitting ? (
            /* SUBMITTING DATABASE SEQUENCER */
            <motion.div
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center space-y-4"
            >
              <div className="relative">
                <svg className="animate-spin h-10 w-10 text-cyan-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="#0D3B66" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-[#0D3B66]" />
              </div>
              <div className="text-center space-y-1">
                <span className="text-[9px] font-mono uppercase font-bold text-slate-400 tracking-widest block">persisting profiles</span>
                <span className="text-xs font-black text-cyan-600 block animate-pulse">SAVING ONBOARDING PREFERENCES...</span>
              </div>
            </motion.div>
          ) : step === 1 ? (
            /* STEP 1: WHAT */
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="space-y-2 text-left">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-[#14B8C7]" />
                  <h3 className="font-display text-lg font-black tracking-tight text-[#0D3B66] uppercase">
                    What are you learning?
                  </h3>
                </div>
                <p className="text-xs text-slate-500 font-light">
                  Specify your active academic focus, target technology stacks, or skill acquisitions.
                </p>
              </div>

              <div className="space-y-1 text-left">
                <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider mb-1">
                  Active Learning Focus / Topic
                </label>
                <input
                  type="text"
                  placeholder="e.g. Next.js full-stack system optimization and agentic AI tools"
                  value={learningWhat}
                  onChange={(e) => {
                    setLearningWhat(e.target.value);
                    setError('');
                  }}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-xl text-xs text-slate-800 outline-none font-medium placeholder-slate-400 shadow-inner"
                  autoFocus
                />
              </div>

              {/* Smart Tag Suggestions */}
              <div className="text-left space-y-2.5">
                <span className="text-[9px] font-bold uppercase text-slate-400 font-mono tracking-wider">
                  Quick Focus Presets
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickTagsWhat.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagClick(tag, 'what')}
                      className={`text-[10px] px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-medium active:scale-95 ${
                        learningWhat === tag 
                          ? 'bg-cyan-50 border-cyan-400 text-cyan-700 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-50'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className={`py-3 px-6 bg-[#0D3B66] hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest rounded-xl flex items-center space-x-2 cursor-pointer shadow hover:shadow-lg transition-all active:scale-95 ${
                    !learningWhat.trim() ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  disabled={!learningWhat.trim()}
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4 text-cyan-400" />
                </button>
              </div>
            </motion.div>
          ) : (
            /* STEP 2: WHY */
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="space-y-2 text-left">
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-amber-500" />
                  <h3 className="font-display text-lg font-black tracking-tight text-[#0D3B66] uppercase">
                    Why are you learning this?
                  </h3>
                </div>
                <p className="text-xs text-slate-500 font-light">
                  Tell us about your drive. Are you switching careers, scaling a product, or just naturally curious?
                </p>
              </div>

              <div className="space-y-1 text-left">
                <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider mb-1">
                  Intrinsic Motivation / Goal
                </label>
                <textarea
                  placeholder="e.g. Seeking to transitions into a Senior AI Solutions architect by mastering dynamic model orchestration"
                  value={learningWhy}
                  onChange={(e) => {
                    setLearningWhy(e.target.value);
                    setError('');
                  }}
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-xl text-xs text-slate-800 outline-none font-medium placeholder-slate-400 shadow-inner resize-none"
                  autoFocus
                />
              </div>

              {/* Smart Tag Suggestions */}
              <div className="text-left space-y-2.5">
                <span className="text-[9px] font-bold uppercase text-slate-400 font-mono tracking-wider">
                  Quick Motivation Presets
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickTagsWhy.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagClick(tag, 'why')}
                      className={`text-[10px] px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-medium active:scale-95 ${
                        learningWhy === tag 
                          ? 'bg-amber-50 border-amber-400 text-amber-800 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-50'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleBack}
                  className="py-3 px-5 border border-slate-200 text-[#0D3B66] font-black text-[10px] uppercase tracking-widest rounded-xl flex items-center space-x-2 cursor-pointer hover:bg-slate-50 transition-all active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className={`py-3 px-6 bg-gradient-to-r from-[#0D3B66] to-cyan-600 hover:to-cyan-700 text-white font-black text-[10px] uppercase tracking-widest rounded-xl flex items-center space-x-2 cursor-pointer shadow hover:shadow-lg transition-all active:scale-95 ${
                    !learningWhy.trim() ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  disabled={!learningWhy.trim() || submitting}
                >
                  <span>Build Academy Profile</span>
                  <Rocket className="h-4 w-4 text-cyan-300 animate-bounce" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secure connection details */}
        <div className="mt-8 pt-4 border-t border-slate-100 text-center flex justify-center items-center space-x-2 font-mono text-[9px] text-slate-400 select-none">
          <GraduationCap className="h-3.5 w-3.5 text-cyan-500" />
          <span>PERSONALIZING INDIVIDUAL EXPERIMENT TARGETS</span>
        </div>
      </motion.div>
    </div>
  );
}
