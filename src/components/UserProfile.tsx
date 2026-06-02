import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Mail, ArrowRight, ShieldCheck, Edit3, Save, Camera, 
  UploadCloud, Award, BookOpen, Clock, CheckCircle, Sparkles, AlertCircle, FileText, Printer, Trophy
} from 'lucide-react';
import { Course, getAllExercises } from '../data/coursesData';
import { CareerRole } from '../types';
import CertificateComponent from './CertificateComponent';

interface UserProfileProps {
  user: {
    email: string;
    name: string;
    avatarSeed: string;
    bio?: string;
    targetRole?: string;
  };
  roles: CareerRole[];
  courses: Course[];
  onUpdateProfile: (updates: { name: string; email: string; bio: string; targetRole: string; avatarSeed: string }) => void;
  initialCertCourse?: Course | null;
  onClearInitialCertCourse?: () => void;
  /** ISO timestamp of last Supabase sync — changing this triggers reactive re-render */
  lastDbSync?: string;
}

export default function UserProfile({ 
  user, 
  roles, 
  courses, 
  onUpdateProfile,
  initialCertCourse,
  onClearInitialCertCourse,
  lastDbSync,
}: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [bio, setBio] = useState(user.bio || 'Productive systems engineer looking to deploy efficient full-stack logic streams and secure multi-cloud targets.');
  const [targetRole, setTargetRole] = useState(user.targetRole || roles[0]?.id || 'ai-ml-integration-engineer');
  const [avatarSeed, setAvatarSeed] = useState(user.avatarSeed || '1');
  const [uploadError, setUploadError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  // Certificate Modal State
  const [selectedCertCourse, setSelectedCertCourse] = useState<Course | null>(null);

  React.useEffect(() => {
    if (initialCertCourse) {
      setSelectedCertCourse(initialCertCourse);
    }
  }, [initialCertCourse]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const presetAvatars = [
    { id: '1', label: 'Systems specialist', icon: '💻' },
    { id: '2', label: 'AI Pilot', icon: '🤖' },
    { id: '3', label: 'SecOps Agent', icon: '🛡️' },
    { id: '4', label: 'UX designer', icon: '🎨' },
    { id: '5', label: 'Integrator Core', icon: '🧩' },
    { id: '6', label: 'Product Strategist', icon: '⚡' },
  ];

  // Drag and drop event logic
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('Select a valid image file configuration (PNG/JPG).');
      return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB restriction
      setUploadError('Selected avatar image exceeds safe 2MB upload metrics.');
      return;
    }

    setUploadError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        setAvatarSeed(e.target.result); // Store Base64 string directly in state
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onUpdateProfile({
      name,
      email,
      bio,
      targetRole,
      avatarSeed
    });
    setIsEditing(false);
  };

  // Find targeted career role details
  const matchedRole = roles.find(r => r.id === targetRole);

  const getAllEx = (c: Course) => getAllExercises(c);

  const completedCourses = courses.filter(c => {
    const exs = getAllEx(c);
    return exs.length > 0 && exs.every(e => e.completed);
  });
  
  const inProgressCourses = courses.filter(c => {
    const exs = getAllEx(c);
    const solvedCount = exs.filter(e => e.completed).length;
    return solvedCount > 0 && solvedCount < exs.length;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* High Fidelity Card Header (No Tech-Larping or unnecessary margins) */}
      <div className="relative bg-white border border-slate-200/90 shadow-sm rounded-2xl p-6 overflow-hidden transition-all">
        {/* Glow Effects in Cyan / Blue */}
        <div className="absolute top-0 right-0 w-[300px] h-[150px] bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute top-0 left-[20%] w-[150px] h-[150px] bg-amber-500/5 rounded-full blur-[50px] pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 relative z-10 text-left">
          
          {/* Left profile identification block */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            
            {/* Avatar block with camera trigger */}
            <div className="relative group shrink-0">
              <div className="h-24 w-24 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center text-4xl overflow-hidden shadow-md relative select-none">
                {avatarSeed.startsWith('data:image') ? (
                  <img 
                    src={avatarSeed} 
                    alt="Custom profile" 
                    className="h-full w-full object-cover animate-fade-in"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>
                    {presetAvatars.find(a => a.id === avatarSeed)?.icon || '🧩'}
                  </span>
                )}
              </div>
              <button 
                onClick={() => setIsEditing(true)}
                className="absolute bottom-[-6px] right-[-6px] p-2 bg-[#0D3B66] text-white rounded-full hover:bg-slate-800 transition-colors cursor-pointer shadow-lg active:scale-90"
                title="Modify Profile Icon / Upload Photo"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>

            {/* Profile specifications */}
            <div className="space-y-2 mt-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h3 className="font-display text-2xl font-black text-slate-900 uppercase tracking-tight leading-none">
                  {user.name || 'Anonymous User'}
                </h3>
                <span className="flex items-center space-x-1 text-[9px] bg-cyan-50 text-cyan-705 border border-cyan-155 font-black px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                  <ShieldCheck className="h-3 w-3 text-cyan-500" />
                  <span>Authenticated Peer</span>
                </span>
              </div>
              <p className="text-xs text-slate-505 font-mono tracking-tight">{user.email}</p>
              <p className="text-xs text-slate-500 max-w-md font-light italic leading-relaxed">
                "{user.bio || 'Actively working through micro lessons and scenario roadmaps.'}"
              </p>
              
              <div className="pt-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400 flex flex-wrap items-center justify-center sm:justify-start gap-1.5 font-mono">
                <span>Active Target Study:</span>
                <span className="text-[#0D3B66] font-black">{matchedRole?.name || 'Systems Specialist'}</span>
              </div>
            </div>

          </div>

          {/* Right Statistics readout */}
          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0 mt-2 lg:mt-0">
            <div className="bg-slate-50 border border-slate-200 p-4.5 rounded-xl text-center min-w-[120px] shadow-xs">
              <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest font-mono">Syllabus Certified</span>
              <span className="font-display text-3xl font-black text-cyan-600 leading-none block mt-1">{completedCourses.length}</span>
              <span className="block text-[8px] font-mono text-slate-400 mt-1.5">Claimable Badges</span>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-4.5 rounded-xl text-center min-w-[120px] shadow-xs">
              <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest font-mono">Courses Active</span>
              <span className="font-display text-3xl font-black text-amber-500 leading-none block mt-1">{inProgressCourses.length}</span>
              <span className="block text-[8px] font-mono text-slate-400 mt-1.5">Phases in flight</span>
            </div>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4.5 py-3 hover:bg-slate-800 bg-[#0D3B66] text-white border border-transparent rounded-lg font-bold uppercase tracking-widest text-[10px] cursor-pointer transition-colors shadow-sm active:scale-95"
            >
              <div className="flex items-center space-x-1.5">
                <Edit3 className="h-4 w-4 text-cyan-300" />
                <span>{isEditing ? 'Close' : 'Modify Bio'}</span>
              </div>
            </button>
          </div>

        </div>

      </div>

      {/* Profile Editing Form Expand Area */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white border border-slate-200 shadow-md p-6 rounded-2xl"
          >
            <div className="space-y-6">
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
                <Sparkles className="h-4.5 w-4.5 text-cyan-500" />
                <h4 className="font-display font-black text-slate-905 text-sm uppercase tracking-wider">Update Personal Profile and Presets</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                
                {/* Visual Avatar upload column */}
                <div className="space-y-5">
                  <span className="block text-[10px] font-black uppercase text-slate-405 tracking-wider font-mono">
                    Select Avatar / Profile Preset Image
                  </span>
                  
                  {/* Preset Quick buttons */}
                  <div className="space-y-2">
                    <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono">Preset Avatar Grid:</span>
                    <div className="grid grid-cols-6 gap-2">
                      {presetAvatars.map((av) => (
                        <button
                          key={av.id}
                          type="button"
                          onClick={() => {
                            setAvatarSeed(av.id);
                            setUploadError('');
                          }}
                          className={`p-3 rounded-xl text-lg flex items-center justify-center border transition-all cursor-pointer ${
                            avatarSeed === av.id
                              ? 'bg-cyan-50 border-cyan-550 text-[#008080] shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300'
                          }`}
                          title={av.label}
                        >
                          {av.icon}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Drag and drop sandbox zone */}
                  <div className="space-y-2" onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}>
                    <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono">Or Drop Custom Identifier Photo:</span>
                    
                    <div
                      onClick={triggerFileInput}
                      className={`relative border-2 border-dashed ${
                        dragActive ? 'border-cyan-500 bg-cyan-50/50' : 'border-slate-200 bg-slate-50'
                      } rounded-xl p-5 text-center cursor-pointer hover:border-slate-350 hover:bg-slate-100/50 transition-all`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileInputChange}
                      />
                      <UploadCloud className="h-6 w-6 text-cyan-509 mx-auto mb-2" />
                      <p className="text-[11px] text-slate-600 font-bold">Drag & drop profile picture, or <span className="text-cyan-600 underline">browse computer</span></p>
                      <p className="text-[9px] text-slate-400 mt-1 font-mono">JPG / PNG files supported (Max 2MB)</p>
                    </div>

                    {uploadError && (
                      <div className="p-2.5 border border-red-200 bg-red-50 text-red-650 rounded-lg text-[10px] flex items-center space-x-1.5 font-medium">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-500" />
                        <span>{uploadError}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Form fields details */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">Agent Display Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-lg px-3.5 py-2.5 text-xs text-slate-800 outline-none transition-all font-medium"
                      placeholder="Your Name"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">Secure Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-lg px-3.5 py-2.5 text-xs text-slate-800 outline-none transition-all font-mono"
                      placeholder="e.g. name@example.com"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">Target Career Goal Matrix</label>
                    <select
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-lg px-3.5 py-2.5 text-xs text-slate-800 outline-none transition-all font-medium"
                    >
                      {roles.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">Professional Narrative Profile</label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-lg p-3 text-xs text-slate-800 outline-none transition-all font-sans font-light"
                      placeholder="Describe target focus..."
                    />
                  </div>
                </div>

              </div>

              {/* Action buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 rounded-lg text-slate-600 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-5 py-2.5 bg-[#0D3B66] hover:bg-slate-800 text-white font-black rounded-lg text-[10px] uppercase tracking-widest cursor-pointer flex items-center space-x-2"
                >
                  <Save className="h-4 w-4 text-cyan-300" />
                  <span>Update Profile Coordinates</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════
          CURRICULUM PROGRESS — DB-DRIVEN, REACTIVE
          Two sections: Ongoing (0% < progress < 100%) and
          Completed (all tiers + phases at 100%).
          Data source: courses prop hydrated from Supabase on every
          quiz success via Dashboard.refreshCourseProgressFromDB().
          ══════════════════════════════════════════════════════════════ */}
      <div className="space-y-5 text-left">

        {/* Live sync indicator */}
        {lastDbSync && (
          <div className="flex items-center space-x-2 text-[9px] text-slate-400 font-mono">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              DB SYNCED:{' '}
              {new Date(lastDbSync).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </span>
          </div>
        )}

        {/* ── SECTION 1: ONGOING COURSES ─────────────────────────────── */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center space-x-2.5">
              <div className="h-8 w-8 bg-cyan-50 border border-cyan-100 rounded-xl flex items-center justify-center">
                <BookOpen className="h-4 w-4 text-cyan-500" />
              </div>
              <div>
                <h4 className="font-display font-black text-slate-900 text-sm uppercase tracking-wider leading-none">
                  Ongoing Courses
                </h4>
                <p className="text-[10px] text-slate-400 font-light mt-0.5">
                  Courses with progress greater than 0% but less than 100%
                </p>
              </div>
            </div>
            <span className="text-[9px] font-black font-mono text-cyan-700 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-full">
              {inProgressCourses.length} ACTIVE
            </span>
          </div>

          <div className="p-6">
            {inProgressCourses.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                <Clock className="h-8 w-8 text-slate-300 mx-auto mb-2 animate-pulse" />
                <p className="text-[11px] text-slate-500 font-black uppercase tracking-wider">
                  No courses in progress
                </p>
                <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                  Navigate to the <span className="font-bold text-cyan-600">Academy Courses</span> tab to begin solving exercises.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {inProgressCourses.map((course) => {
                  const allExs = getAllEx(course);
                  const completedCount = allExs.filter(e => e.completed).length;
                  const totalCount = allExs.length;
                  const progressPercent = Math.round((completedCount / totalCount) * 100);

                  // Find the next incomplete phase across tiers
                  let nextPhaseName = '';
                  let nextPhaseDesc = '';
                  for (const tier of course.tiers) {
                    const incompletePh = tier.phases.find(p => !p.exercise?.completed);
                    if (incompletePh) {
                      nextPhaseName = `[${tier.level}] ${incompletePh.name}`;
                      nextPhaseDesc = incompletePh.description;
                      break;
                    }
                  }

                  return (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 hover:border-cyan-300/50 transition-colors"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[8px] bg-cyan-100 text-cyan-700 font-bold uppercase tracking-widest px-2 py-0.5 rounded font-mono">
                            {course.domain}
                          </span>
                          <h5 className="font-display font-black uppercase text-xs text-slate-900 tracking-wide mt-1.5 leading-snug">
                            {course.title}
                          </h5>
                        </div>
                        <span className="font-mono text-sm font-black text-cyan-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shrink-0">
                          {progressPercent}%
                        </span>
                      </div>

                      {/* Overall progress bar */}
                      <div className="space-y-1">
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                          />
                        </div>
                        <div className="flex justify-between text-[8px] text-slate-400 font-mono font-bold">
                          <span>{completedCount} OF {totalCount} EXERCISES SOLVED</span>
                          <span>{totalCount - completedCount} REMAINING</span>
                        </div>
                      </div>

                      {/* Per-tier mini bars */}
                      <div className="flex gap-2">
                        {course.tiers.map(tier => {
                          const tierDone = tier.phases.filter(p => p.exercise?.completed).length;
                          const tierTotal = tier.phases.length;
                          const tierPct = Math.round((tierDone / tierTotal) * 100);
                          return (
                            <div key={tier.level} className="flex-1 space-y-0.5">
                              <div className="flex justify-between text-[7px] font-bold uppercase text-slate-400">
                                <span>{tier.level.slice(0, 3)}</span>
                                <span>{tierDone}/{tierTotal}</span>
                              </div>
                              <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    tier.level === 'Entry' ? 'bg-emerald-400' :
                                    tier.level === 'Intermediate' ? 'bg-cyan-400' : 'bg-amber-400'
                                  }`}
                                  style={{ width: `${tierPct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Next target phase */}
                      {nextPhaseName && (
                        <div className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-0.5">
                          <span className="text-[8px] text-slate-400 uppercase tracking-widest font-mono font-bold block">
                            NEXT TARGET:
                          </span>
                          <p className="font-bold text-[#0D3B66] text-[11px]">{nextPhaseName}</p>
                          <p className="text-[10px] text-slate-500 font-light leading-relaxed">{nextPhaseDesc}</p>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ── SECTION 2: COMPLETED COURSES ───────────────────────────── */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center space-x-2.5">
              <div className="h-8 w-8 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center">
                <Trophy className="h-4 w-4 text-amber-500" />
              </div>
              <div>
                <h4 className="font-display font-black text-slate-900 text-sm uppercase tracking-wider leading-none">
                  Completed Courses
                </h4>
                <p className="text-[10px] text-slate-400 font-light mt-0.5">
                  All proficiency tiers at 100% — certificates available
                </p>
              </div>
            </div>
            <span className="text-[9px] font-black font-mono text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
              {completedCourses.length} CERTIFIED
            </span>
          </div>

          <div className="p-6">
            {completedCourses.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                <Trophy className="h-8 w-8 text-amber-300/50 mx-auto mb-2" />
                <p className="text-[11px] text-slate-500 font-black uppercase tracking-wider">
                  No completed courses yet
                </p>
                <p className="text-[10px] text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                  Complete all 3 tiers (Entry + Intermediate + Advanced) in any course to earn a verifiable credential.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {completedCourses.map((course) => {
                  const allExs = getAllEx(course);
                  return (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-gradient-to-r from-amber-50/30 via-white to-emerald-50/20 border border-amber-200/60 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-amber-300 transition-colors"
                    >
                      <div className="flex items-center space-x-3.5 min-w-0">
                        <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 border border-amber-200 flex-none flex items-center justify-center shadow-xs">
                          <Trophy className="h-5 w-5 text-amber-500" />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-amber-700 block">
                            {course.domain} · {allExs.length}/{allExs.length} TASKS
                          </span>
                          <h5 className="font-display font-black text-slate-900 uppercase tracking-tight text-xs leading-none">
                            {course.title}
                          </h5>
                          <div className="flex items-center gap-1 mt-1">
                            {course.tiers.map(tier => (
                              <span
                                key={tier.level}
                                className={`text-[7px] font-black px-1.5 py-0.5 rounded border uppercase tracking-wider ${
                                  tier.level === 'Entry'
                                    ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                                    : tier.level === 'Intermediate'
                                    ? 'bg-cyan-100 border-cyan-200 text-cyan-700'
                                    : 'bg-amber-100 border-amber-200 text-amber-700'
                                }`}
                              >
                                ✓ {tier.level}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedCertCourse(course)}
                        className="shrink-0 px-3.5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-lg font-black text-[9px] uppercase tracking-wider cursor-pointer flex items-center space-x-1.5 transition-all shadow-sm active:scale-95"
                      >
                        <Award className="h-3.5 w-3.5" />
                        <span>Claim Certificate</span>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>
      {/* /curriculum section */}

      {/* Verifiable Certificate Modal */}
      <AnimatePresence>
        {selectedCertCourse && (
          <CertificateComponent
            userName={user.name}
            courseTitle={selectedCertCourse.title}
            courseDomain={selectedCertCourse.domain}
            courseId={selectedCertCourse.id}
            proficiencyLevel="Full Course"
            completedAt={new Date().toISOString()}
            onClose={() => {
              setSelectedCertCourse(null);
              if (onClearInitialCertCourse) onClearInitialCertCourse();
            }}
            onApplyForJobs={() => {
              setSelectedCertCourse(null);
              if (onClearInitialCertCourse) onClearInitialCertCourse();
              window.history.pushState({}, '', '/apply');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          />
        )}
      </AnimatePresence>

    </div>

  );
}
