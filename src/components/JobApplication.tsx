import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  ArrowLeft, 
  Upload, 
  DollarSign, 
  Calendar, 
  Rocket, 
  CheckCircle, 
  ShieldCheck, 
  Building, 
  Users, 
  Sparkles 
} from 'lucide-react';

interface JobApplicationProps {
  user: {
    email: string;
    name: string;
    avatarSeed: string;
  };
  onBack: () => void;
}

export default function JobApplication({ user, onBack }: JobApplicationProps) {
  const [resumeName, setResumeName] = useState<string>('');
  const [salaryRange, setSalaryRange] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  const salaryOptions = [
    { label: '$90,000 - $110,000 / year (Entry Systems Developer)', value: '90-110' },
    { label: '$110,000 - $140,000 / year (Systems Engineer / Integrator)', value: '110-140' },
    { label: '$140,000 - $180,000 / year (Senior Systems Architect)', value: '140-180' },
    { label: '$180,000 - $220,000+ / year (AI Solutions Director)', value: '180+' }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setResumeName(file.name);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeName) {
      setError('Please attach a secure resume PDF to match recruiter parameters.');
      return;
    }
    if (!salaryRange) {
      setError('Please select your expected salary range coordinates.');
      return;
    }
    if (!startDate) {
      setError('Please specify your availability start date.');
      return;
    }

    setError('');
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 1800);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center px-4 py-12 font-sans select-none">
      
      {/* Decorative Brand Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d3b6602_1px,transparent_1px),linear-gradient(to_bottom,#0d3b6602_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Exit Gate back button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-wider text-[#0D3B66] hover:text-[#14B8C7] transition-all py-2.5 px-4 border border-slate-200 rounded-lg bg-white shadow-sm hover:shadow cursor-pointer active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Dashboard</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-lg bg-white border border-slate-200/90 shadow-xl p-8 rounded-2xl relative overflow-hidden"
      >
        {/* Glow color accent bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 via-[#14B8C7] to-[#0D3B66] animate-pulse" />

        <AnimatePresence mode="wait">
          {success ? (
            /* SUCCESS CONFETTI & CHECKMARK SCREEN */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8 space-y-6"
            >
              <div className="flex justify-center">
                <div className="h-16 w-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center shadow-lg shadow-emerald-100">
                  <CheckCircle className="h-10 w-10 text-emerald-500 stroke-[2]" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-center space-x-1">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest font-mono">Pipeline Match Active</span>
                  <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-spin" />
                </div>
                <h3 className="font-display text-2xl font-black tracking-tight text-[#0D3B66] uppercase">
                  Application Sent!
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light max-w-sm mx-auto">
                  Recruiters from matched high-impact tech enterprises have been notified. A talent acquisition specialist will contact you shortly.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4.5 text-left max-w-sm mx-auto space-y-3.5">
                <div className="flex items-start space-x-3">
                  <Building className="h-4.5 w-4.5 text-cyan-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-slate-700 uppercase tracking-wider block">Employer Broadcast Target</span>
                    <span className="text-xs text-slate-500 font-light">
                      24 verified companies matching your portfolio qualifications.
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 border-t border-slate-200/80 pt-3">
                  <Users className="h-4.5 w-4.5 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-slate-700 uppercase tracking-wider block">Priority Candidate Status</span>
                    <span className="text-xs text-slate-500 font-light">
                      Certificate credentials hashed and attached to your application pipeline.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={onBack}
                  className="w-full py-3.5 bg-[#0D3B66] hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow active:scale-95"
                >
                  Return to Dashboard
                </button>
              </div>
            </motion.div>
          ) : submitting ? (
            /* SUBMITTING / LOADING PIPELINE SEQUENCER */
            <motion.div
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center justify-center space-y-4"
            >
              <div className="relative">
                <svg className="animate-spin h-10 w-10 text-cyan-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="#0D3B66" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <Briefcase className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-[#0D3B66]" />
              </div>
              <div className="text-center space-y-1">
                <span className="text-[9px] font-mono uppercase font-bold text-slate-400 tracking-widest block">broadcasting profile</span>
                <span className="text-xs font-black text-cyan-600 block animate-pulse">MATCHING RECRUITMENT PARAMETERS...</span>
              </div>
            </motion.div>
          ) : (
            /* DUMMY APPLICATION FORM */
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Brand Header */}
              <div className="space-y-2 text-left pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="h-8.5 w-8.5 rounded bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
                    <Briefcase className="h-4.5 w-4.5 text-white" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase font-bold text-slate-400 tracking-widest block">Job Placement Gate</span>
                    <h2 className="font-display text-md font-black tracking-tight text-[#0D3B66] uppercase">
                      Talent Acquisition Pipeline
                    </h2>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-light">
                  Submit your credentials to our verified tech partner employer catalog. Matches are made dynamically from your course certificates.
                </p>
              </div>

              {error && (
                <div className="p-3 px-4 bg-red-50 border border-red-200 rounded-lg flex items-start text-xs text-red-650 animate-bounce">
                  <span className="font-medium">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                {/* 1. Resume File Upload */}
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">
                    Resume Upload (PDF Format Required)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="job-resume-upload"
                    />
                    <label
                      htmlFor="job-resume-upload"
                      className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 border border-slate-250 border-dashed hover:border-cyan-500 rounded-xl cursor-pointer transition-all hover:bg-slate-100/50"
                    >
                      <div className="flex items-center space-x-2.5">
                        <Upload className="h-4 w-4 text-slate-400" />
                        <span className="text-xs text-slate-500 font-light font-sans truncate max-w-[280px]">
                          {resumeName || 'Select your professional resume PDF...'}
                        </span>
                      </div>
                      <span className="text-[9px] font-bold uppercase text-cyan-600 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded shrink-0">
                        Browse
                      </span>
                    </label>
                  </div>
                </div>

                {/* 2. Expected Salary Range */}
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">
                    Expected Annual Salary Target
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <select
                      value={salaryRange}
                      onChange={(e) => {
                        setSalaryRange(e.target.value);
                        setError('');
                      }}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-xl text-xs text-slate-800 outline-none font-medium placeholder-slate-400 appearance-none shadow-inner"
                    >
                      <option value="" disabled>Select expected compensation parameters...</option>
                      {salaryOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Available Start Date */}
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">
                    Available Placement Start Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        setError('');
                      }}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-xl text-xs text-slate-800 outline-none font-medium shadow-inner font-sans"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4 flex items-center justify-between space-x-3.5">
                  <button
                    type="button"
                    onClick={onBack}
                    className="py-3 px-5 border border-slate-200 text-[#0D3B66] font-black text-[10px] uppercase tracking-widest rounded-xl flex items-center space-x-2 cursor-pointer hover:bg-slate-50 transition-all active:scale-95 shrink-0"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-[10px] uppercase tracking-widest rounded-xl flex items-center justify-center space-x-2 cursor-pointer shadow hover:shadow-lg transition-all active:scale-95"
                  >
                    <span>Submit Active Placement Profile</span>
                    <Rocket className="h-4 w-4 text-amber-200" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secure connection details */}
        <div className="mt-8 pt-4 border-t border-slate-100 text-center flex justify-center items-center space-x-2 font-mono text-[9px] text-slate-400 select-none">
          <ShieldCheck className="h-3.5 w-3.5 text-cyan-505" />
          <span>ENCRYPTED PORTFOLIO BROADCAST PROTOCOLS ACTIVE</span>
        </div>
      </motion.div>
    </div>
  );
}
