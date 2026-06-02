import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Clock, Award, BookOpen, CheckCircle, Sparkles, RefreshCw, UserCheck, Zap, ArrowRight, Play, Star } from 'lucide-react';
import { CareerRole } from '../types';

interface RoadmapWizardProps {
  roles: CareerRole[];
  liftedCompletedSteps?: number[];
  onLiftedCompletedStepsChange?: (steps: number[]) => void;
  liftedRoleId?: string;
  onLiftedRoleIdChange?: (roleId: string) => void;
}

export default function RoadmapWizard({ 
  roles,
  liftedCompletedSteps,
  onLiftedCompletedStepsChange,
  liftedRoleId,
  onLiftedRoleIdChange
}: RoadmapWizardProps) {
  const [step, setStep] = useState(1);
  const [localRoleId, setLocalRoleId] = useState('');
  
  const selectedRoleId = liftedRoleId !== undefined ? liftedRoleId : localRoleId;
  const setSelectedRoleId = (roleId: string) => {
    setLocalRoleId(roleId);
    if (onLiftedRoleIdChange) onLiftedRoleIdChange(roleId);
  };

  const [experienceLevel, setExperienceLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [weeklyHours, setWeeklyHours] = useState<'subset' | 'accelerated'>('accelerated');
  const [learningStyle, setLearningStyle] = useState<'practical' | 'conceptual'>('practical');

  // Generated state
  const [hasGenerated, setHasGenerated] = useState(false);
  const [percentageComplete, setPercentageComplete] = useState(0);
  
  const [localCompletedSteps, setLocalCompletedSteps] = useState<number[]>([]);
  const completedSteps = liftedCompletedSteps !== undefined ? liftedCompletedSteps : localCompletedSteps;
  
  const setCompletedSteps = (steps: number[]) => {
    setLocalCompletedSteps(steps);
    if (onLiftedCompletedStepsChange) {
      onLiftedCompletedStepsChange(steps);
    }
  };

  const selectedRole = roles.find(r => r.id === selectedRoleId) || roles[0];

  const handleNextStep = () => {
    if (step === 1 && !selectedRoleId) {
      setSelectedRoleId(roles[0].id);
    }
    if (step < 4) {
      setStep(step + 1);
    } else {
      setHasGenerated(true);
      setCompletedSteps([]);
      setPercentageComplete(0);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedRoleId(roles[0].id);
    setExperienceLevel('intermediate');
    setWeeklyHours('accelerated');
    setLearningStyle('practical');
    setHasGenerated(false);
    setCompletedSteps([]);
    setPercentageComplete(0);
  };

  const toggleStepCompleted = (index: number) => {
    let newCompleted;
    if (completedSteps.includes(index)) {
      newCompleted = completedSteps.filter(i => i !== index);
    } else {
      newCompleted = [...completedSteps, index];
    }
    setCompletedSteps(newCompleted);

    const totalSteps = selectedRole.roadmaps?.steps?.length || 1;
    setPercentageComplete(Math.round((newCompleted.length / totalSteps) * 100));
  };

  const getEstimationStats = () => {
    const baseMonths = selectedRole.entryReadiness.monthsNeeded;
    let multiplier = 1.0;

    if (experienceLevel === 'beginner') multiplier *= 1.35;
    if (experienceLevel === 'advanced') multiplier *= 0.7;

    if (weeklyHours === 'subset') multiplier *= 1.5;

    const finalWeeks = Math.ceil(baseMonths * 4.3 * multiplier);
    return {
      weeks: finalWeeks,
      totalHours: finalWeeks * (weeklyHours === 'accelerated' ? 25 : 8),
      intensity: weeklyHours === 'accelerated' ? 'High Velocity (20-30 hours/wk)' : 'Flexible Flow (8-12 hours/wk)'
    };
  };

  const currentStats = getEstimationStats();

  const getCustomizedAdvice = () => {
    if (experienceLevel === 'beginner') {
      return `Since you are originating as a beginner, prioritize ${selectedRole.entryReadiness.prerequisites.join(', ')} before parsing complex model APIs. Emphasize standard documentation.`;
    }
    if (experienceLevel === 'advanced') {
      return `With your advanced systems background, bypass early tutorials. Immediately construct AI-agentic structures or configure production-grade CI/CD pipelines right off the bat!`;
    }
    return `Your intermediate foundations are perfect. Combine clean structural code design with automated prompt testing models.`;
  };

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8 font-sans relative text-left">
      <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#14B8C7] rounded-t-2xl" />
      
      {!hasGenerated ? (
        <div className="max-w-2xl mx-auto py-2 animate-fade-in">
          
          {/* Header */}
          <div className="mb-6 border-b border-slate-100 pb-5">
            <div>
              <span className="inline-flex items-center space-x-1.5 text-[9px] font-black text-cyan-705 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-155 uppercase tracking-widest font-mono">
                <Compass className="h-3.5 w-3.5 text-cyan-505" />
                <span>Diagnostic Roadmap Configurator</span>
              </span>
            </div>
            
            <h3 className="font-display text-2xl font-black text-slate-900 uppercase tracking-tight mt-3">Configure Career Pathway</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-light">
              Complete these 4 diagnostic points to compile a personalized, milestone-backed curriculum aligned with dynamic market metrics.
            </p>

            {/* Stepper progress tags */}
            <div className="flex items-center space-x-2 mt-6">
              {[1, 2, 3, 4].map((num) => (
                <React.Fragment key={num}>
                  <div 
                    className={`h-2 rounded transition-all duration-300 flex-1 ${
                      step >= num ? 'bg-[#14B8C7]' : 'bg-slate-100'
                    }`}
                  />
                  {num < 4 && <div className="h-px w-2 bg-slate-100" />}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono uppercase text-slate-400 mt-2 font-bold">
              <span>Step {step} of 4</span>
              <span>{Math.round((step / 4) * 100)}% Configured</span>
            </div>
          </div>

          {/* Interactive Question Step Router */}
          <div className="min-h-[200px] mb-6 text-left">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0D3B66]">
                    1. Choose your core destination tech role
                  </label>
                  <p className="text-xs text-slate-500 mb-3 font-light">
                    Your learning curriculum steps will adapt directly to the technologies and toolstacks this role commands.
                  </p>
                  
                  <div className="grid grid-cols-1 gap-2 max-h-[260px] overflow-y-auto pr-2">
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRoleId(r.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                          selectedRoleId === r.id
                            ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-100/50'
                        }`}
                      >
                        <div>
                          <span className="font-display font-black text-xs uppercase tracking-wider block text-slate-900">{r.name}</span>
                          <span className="text-[11px] text-slate-500 mt-1 line-clamp-1 font-light">{r.description}</span>
                        </div>
                        <span className={`text-[9px] uppercase font-bold px-2.5 py-1 rounded-full border shrink-0 ml-4 ${
                          r.demandLevel === 'Very High' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-cyan-50 text-cyan-705 border-cyan-150'
                        }`}>
                          {r.demandLevel} Outlook
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0D3B66]">
                    2. State your current engineering or technical baseline
                  </label>
                  <p className="text-xs text-slate-500 mb-2 font-light">
                    Our roadmap rules-engine will automatically calibrate intermediate milestones and prerequisite buffers depending on this.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button
                      type="button"
                      onClick={() => setExperienceLevel('beginner')}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[140px] ${
                        experienceLevel === 'beginner'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100/50'
                      }`}
                    >
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">Competency Baselining</span>
                        <span className="text-[10px] text-cyan-601 font-mono mt-1 block uppercase font-bold">Entry-Level</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-2 font-light leading-relaxed">No prior engineering or developer work records.</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExperienceLevel('intermediate')}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[140px] ${
                        experienceLevel === 'intermediate'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100/50'
                      }`}
                    >
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">Standard Frameworks</span>
                        <span className="text-[10px] text-cyan-601 font-mono mt-1 block uppercase font-bold">Intermediate</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-2 font-light leading-relaxed">Comfortable handling basic code structures and databases.</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExperienceLevel('advanced')}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[140px] ${
                        experienceLevel === 'advanced'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100/50'
                      }`}
                    >
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">Systems Mastery</span>
                        <span className="text-[10px] text-cyan-601 font-mono mt-1 block uppercase font-bold">Advanced</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-2 font-light leading-relaxed">Experienced deployment records in system runtimes.</p>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0D3B66]">
                    3. Weekly commitment allocation capability
                  </label>
                  <p className="text-xs text-slate-500 mb-3 font-light">
                    Calculates cumulative pacing velocity and sets completion timelines.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setWeeklyHours('subset')}
                      className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-3 cursor-pointer ${
                        weeklyHours === 'subset'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-350'
                      }`}
                    >
                      <Clock className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">Flexible Flow Mode</span>
                        <span className="text-[10px] text-cyan-601 font-mono font-bold uppercase tracking-wider mt-0.5 block">8-12 hours / week</span>
                        <p className="text-[11px] text-slate-500 mt-2 font-light leading-relaxed">Integrated along daily lifestyle coordinates at your own pace.</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setWeeklyHours('accelerated')}
                      className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-3 cursor-pointer ${
                        weeklyHours === 'accelerated'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-605 hover:border-slate-350'
                      }`}
                    >
                      <Zap className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">High Velocity Sprint</span>
                        <span className="text-[10px] text-amber-600 font-mono font-bold uppercase tracking-wider mt-0.5 block font-mono">20-30 hours / week</span>
                        <p className="text-[11px] text-slate-500 mt-2 font-light leading-relaxed">Rapid tracking designed for speedy market entry and fast certifications.</p>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0D3B66]">
                    4. Choose your core cognitive learning style
                  </label>
                  <p className="text-xs text-slate-500 mb-3 font-light">
                    Modulates suggested resource guidelines inside each curriculum block.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setLearningStyle('practical')}
                      className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-3 cursor-pointer ${
                        learningStyle === 'practical'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <UserCheck className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">Applied Build Protocol</span>
                        <p className="text-[11px] text-slate-500 mt-1.5 font-light leading-relaxed">Focus deeply on coding, sandboxes, and actual task exercises.</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLearningStyle('conceptual')}
                      className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-3 cursor-pointer ${
                        learningStyle === 'conceptual'
                          ? 'bg-cyan-50 border-cyan-500 text-[#008080] font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <BookOpen className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-display font-black uppercase text-xs text-slate-900">Structured Foundations</span>
                        <p className="text-[11px] text-slate-500 mt-1.5 font-light leading-relaxed">Trace system design blueprints, lectures, and specifications before coding.</p>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Stepper Navigation controls */}
          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => step > 1 && setStep(step - 1)}
              disabled={step === 1}
              className="px-4.5 py-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-505 hover:text-slate-800 transition-colors border border-slate-200 rounded-lg bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              Back
            </button>
            <button
              id="roadmap-next-btn"
              type="button"
              onClick={handleNextStep}
              className="px-5.5 py-3 bg-[#0D3B66] text-white hover:bg-slate-800 text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center space-x-1.5 shadow-sm cursor-pointer transition-all active:scale-95"
            >
              <span>{step === 4 ? 'GENERATE INTELLIGENCE ROADMAP' : 'Next Step'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      ) : (
        /* Generated Curriculum Roadmap Block Output View */
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 animate-fade-in text-left"
        >
          {/* Diagnostic Status Box */}
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded bg-emerald-500 animate-pulse animate-duration-1000" />
                <span className="text-[9px] uppercase font-mono font-black text-emerald-700 tracking-widest">
                  Curriculum Generated Successfully
                </span>
              </div>
              <h4 className="font-display text-xl font-black text-slate-900 uppercase tracking-tight mt-1.5 leading-none">
                {selectedRole.roadmaps?.title || 'Personalized System Course Route'}
              </h4>
              <p className="text-xs text-slate-500 mt-2 font-mono">
                Duration Estimate: <span className="text-cyan-601 font-black">{currentStats.weeks} weeks</span> total ({currentStats.intensity}) &bull; Learning Strategy: <span className="text-[#0D3B66] font-black">{learningStyle === 'practical' ? 'Applied Building' : 'Theory & Blueprints'}</span>
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <span className="block text-[8px] font-black text-slate-400 tracking-widest uppercase font-mono">COMPLETED PACE</span>
                <span className="font-display text-2xl font-black text-cyan-601 font-mono">{percentageComplete}%</span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-slate-350 text-slate-500 hover:text-slate-800 transition-all cursor-pointer shadow-sm active:scale-90"
                title="Re-calibrate Roadmap"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Advice/Tip Box */}
          <div className="bg-cyan-50/50 border border-cyan-155 rounded-xl p-4 flex items-start space-x-3">
            <Sparkles className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-705 font-bold block">
                Rule-Based Catalyst Clue
              </span>
              <p className="text-xs text-slate-650 mt-1 leading-relaxed font-light font-medium">
                {getCustomizedAdvice()}
              </p>
            </div>
          </div>

          {/* Milestone timeline blocks */}
          <div className="relative border-l-2 border-slate-100 ml-4.5 pl-8 space-y-6 py-2">
            {selectedRole.roadmaps?.steps?.map((stepData, idx) => {
              const isDone = completedSteps.includes(idx);
              return (
                <div key={idx} className="relative group text-left">
                  {/* Timeline bullet */}
                  <button
                    onClick={() => toggleStepCompleted(idx)}
                    className={`absolute -left-[46px] top-1 h-9 w-9 rounded-xl flex items-center justify-center transition-all border outline-none cursor-pointer shadow-xs ${
                      isDone
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold'
                        : 'bg-white border-slate-200 text-slate-400 hover:border-cyan-500 hover:text-cyan-600'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                    ) : (
                      <span className="font-mono text-xs font-black">{idx + 1}</span>
                    )}
                  </button>

                  <div className={`p-5 rounded-2xl border transition-all ${
                    isDone 
                      ? 'bg-emerald-50/20 border-emerald-250 shadow-3xs' 
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-3xs'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <div>
                        <span className="text-[9px] font-bold uppercase bg-slate-50 text-slate-500 px-2.5 py-1 rounded font-mono border border-slate-200">
                          {stepData.phase}
                        </span>
                        <h5 className="font-display font-black uppercase text-slate-900 mt-2 text-xs sm:text-sm tracking-wider">
                          {stepData.title}
                        </h5>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => toggleStepCompleted(idx)}
                        className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-lg transition-all cursor-pointer border ${
                          isDone 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100/50' 
                            : 'bg-[#0D3B66] text-white hover:bg-slate-800 border-transparent shadow-xs'
                        }`}
                      >
                        {isDone ? 'Mark Incomplete' : 'Complete Step'}
                      </button>
                    </div>

                    {/* Topics list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 pl-1">
                      {stepData.topics?.map((topic, tIdx) => (
                        <div key={tIdx} className="flex items-center space-x-2 text-xs text-slate-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-300 shrink-0" />
                          <span className="font-light">{topic}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono font-bold">
                      <span className="text-slate-400 uppercase tracking-widest text-[8px]">
                        SUGGESTED STUDY MODULE:
                      </span>
                      <span className="text-cyan-601 uppercase">
                        {stepData.resourceSuggestion}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Special certificate target trigger if 100% complete */}
          {percentageComplete === 100 && (
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-6 bg-white border-2 border-dashed border-amber-400 rounded-2xl text-center space-y-4 shadow-md max-w-2xl mx-auto"
            >
              <Award className="h-11 w-11 text-amber-500 mx-auto animate-bounce mt-2" />
              <div>
                <h5 className="font-display font-black text-slate-900 text-sm uppercase tracking-widest">
                  Curriculum Milestones Completed
                </h5>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1.5 font-light leading-relaxed">
                  You have logged progress on all phases of the {selectedRole.name} trajectory! Head over to your Academy Courses to complete the tasks and print your authenticated credentials.
                </p>
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 bg-[#0D3B66] text-[10px] font-black uppercase tracking-widest rounded-lg text-white hover:bg-slate-800 transition-colors flex items-center space-x-1.5 cursor-pointer shadow-sm"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Configure Different Pathway</span>
                </button>
              </div>
            </motion.div>
          )}

        </motion.div>
      )}

    </div>
  );
}
