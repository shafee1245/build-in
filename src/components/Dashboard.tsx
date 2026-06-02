import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Layout, Brain, Shield, Briefcase, Cpu, Code, 
  Search, Sliders, TrendingUp, DollarSign, LogOut, User, 
  Award, Sparkles, Filter, Database, AlertCircle, ArrowRight, CornerDownRight, Trophy, ChevronLeft
} from 'lucide-react';

import { CareerRole, SkillCategory, FutureJob, AITool, MarketInsight } from '../types';
import { mockCareerRoles, mockSkillCategories, mockFutureJobs, mockAITools, mockMarketInsights } from '../data/mockData';
import { mockCourses, Course, getAllExercises } from '../data/coursesData';

// import components
import RoleDetailView from './RoleDetailView';
import RoadmapWizard from './RoadmapWizard';
import SkillMatrix from './SkillMatrix';
import AIToolsList from './AIToolsList';
import ProgressIndicator from './ProgressIndicator';
import InteractiveCourses from './InteractiveCourses';
import UserProfile from './UserProfile';

import { 
  fetchUserProfileFromDb, 
  upsertUserProfileInDb, 
  fetchUserCourseProgress, 
  updateUserCourseProgress,
  DBUser
} from '../databaseActions';

interface DashboardProps {
  user: DBUser;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab ] = useState<'roles' | 'roadmap' | 'courses' | 'skills' | 'future-jobs' | 'ai-tools' | 'profile' | 'insights'>('roles');
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [roleSearchTerm, setRoleSearchTerm] = useState('');
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('all');

  // --- DATABASE & BACKEND SYSTEM SYNCHRONIZATION ---
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [dbLoading, setDbLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(() => ({
    email: user.email,
    name: user.name,
    avatarSeed: user.avatarSeed || '1',
    bio: user.bio || 'Productive systems engineer looking to deploy efficient full-stack logic streams and secure multi-cloud targets.',
    targetRole: user.targetRole || 'ai-ml-integration-engineer',
    learningWhat: user.learningWhat || user.learning_what || '',
    learningWhy: user.learningWhy || user.learning_why || '',
  }));

  const [roadmapCompletedSteps, setRoadmapCompletedSteps] = useState<number[]>(() => {
    const cachedSteps = localStorage.getItem(`buildin_roadmap_steps_${user.email}`);
    if (cachedSteps) {
      try {
        return JSON.parse(cachedSteps);
      } catch (e) {}
    }
    return [0];
  });
  const [roadmapRoleId, setRoadmapRoleId] = useState<string>(user.targetRole || 'ai-ml-integration-engineer');
  const [activeClaimCert, setActiveClaimCert] = useState<Course | null>(null);
  // Tracks last successful DB sync time — drives reactive UserProfile re-renders
  const [lastDbSync, setLastDbSync] = useState<string>(new Date().toISOString());

  // Load state from backend database on initialization
  useEffect(() => {
    const loadBackendState = async () => {
      try {
        setDbLoading(true);
        // 1. Fetch user profile from database
        const dbProfile = await fetchUserProfileFromDb(user.email);
        if (dbProfile) {
          setUserProfile({
            email: dbProfile.email,
            name: dbProfile.name,
            avatarSeed: dbProfile.avatarSeed || '1',
            bio: dbProfile.bio || 'Productive systems engineer looking to deploy efficient full-stack logic streams and secure multi-cloud targets.',
            targetRole: dbProfile.targetRole || 'ai-ml-integration-engineer',
            learningWhat: dbProfile.learningWhat || dbProfile.learning_what || '',
            learningWhy: dbProfile.learningWhy || dbProfile.learning_why || '',
          });
          if (dbProfile.targetRole) {
            setRoadmapRoleId(dbProfile.targetRole);
          }
        } else {
          // First time link: persist initial profile in Supabase DB
          const initialRecord = {
            email: user.email,
            name: user.name,
            avatarSeed: user.avatarSeed || '1',
            bio: user.bio || 'Productive systems engineer looking to deploy efficient full-stack logic streams and secure multi-cloud targets.',
            targetRole: user.targetRole || 'ai-ml-integration-engineer',
            learningWhat: user.learningWhat || user.learning_what || '',
            learningWhy: user.learningWhy || user.learning_why || '',
          };
          await upsertUserProfileInDb(initialRecord);
          setUserProfile(initialRecord);
        }

        // 2. Fetch course achievements progress from database
        const dbProgress = await fetchUserCourseProgress(user.email);
        if (dbProgress && dbProgress.length > 0) {
          setCourses(prev => prev.map(course => ({
            ...course,
            tiers: course.tiers.map(tier => ({
              ...tier,
              phases: tier.phases.map(phase => {
                const record = dbProgress.find((row) => {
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
      } catch (err) {
        console.error("Failed to synchronize database state with server backend:", err);
      } finally {
        setDbLoading(false);
      }
    };

    loadBackendState();
  }, [user.email]);

  useEffect(() => {
    localStorage.setItem(`buildin_roadmap_steps_${user.email}`, JSON.stringify(roadmapCompletedSteps));
  }, [roadmapCompletedSteps, user.email]);

  // --- PROGRESS CALCULATIONS ---
  const selectedRole = mockCareerRoles.find(r => r.id === roadmapRoleId) || mockCareerRoles[0];
  const totalSteps = selectedRole.roadmaps?.steps?.length || 1;
  const validCompletedSteps = roadmapCompletedSteps.filter(idx => idx < totalSteps);
  const percentageComplete = Math.round((validCompletedSteps.length / totalSteps) * 100);

  // --- HANDLERS TO SYNC SECURE DATABASE INSTANTLY ON USER SUBMIT ---
  const handleUpdateCourseProgress = async (courseId: string, exerciseId: string, completed: boolean, userAnswer: string) => {
    // 1. Instantly update local state — traverse tiers → phases → exercise
    setCourses((prevCourses) => prevCourses.map((c) => {
      if (c.id !== courseId) return c;
      return {
        ...c,
        tiers: c.tiers.map(tier => ({
          ...tier,
          phases: tier.phases.map(phase => {
            if (phase.exercise.id !== exerciseId) return phase;
            return { ...phase, exercise: { ...phase.exercise, completed, userAnswer } };
          })
        }))
      };
    }));

    // 2. Persist to Supabase DB progress table
    try {
      await updateUserCourseProgress(user.email, courseId, exerciseId, completed, userAnswer);
      // 3. Re-sync all progress from DB so UserProfile reflects latest state
      await refreshCourseProgressFromDB();
    } catch (err) {
      console.error("Failed to commit progress parameters to DB:", err);
    }
  };

  /**
   * Re-fetch all course progress from Supabase and hydrate local course state.
   * Called after every successful quiz submission to keep UserProfile in sync.
   */
  const refreshCourseProgressFromDB = async () => {
    try {
      const dbProgress = await fetchUserCourseProgress(user.email);
      if (dbProgress && dbProgress.length > 0) {
        setCourses(prev => prev.map(course => ({
          ...course,
          tiers: course.tiers.map(tier => ({
            ...tier,
            phases: tier.phases.map(phase => {
              const record = dbProgress.find((row) => {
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
                    userAnswer: record.user_answer || record.userAnswer || '',
                  },
                };
              }
              return phase;
            }),
          })),
        })));
      }
      setLastDbSync(new Date().toISOString());
    } catch (err) {
      console.error('[Dashboard] refreshCourseProgressFromDB failed:', err);
    }
  };

  const handleClaimCert = (course: Course) => {
    setActiveClaimCert(course);
    setActiveTab('profile');
  };

  const handleUpdateProfile = async (updates: { name: string; email: string; bio: string; targetRole: string; avatarSeed: string }) => {
    setUserProfile(prev => ({
      ...prev,
      ...updates
    }));
    if (updates.targetRole) {
      setRoadmapRoleId(updates.targetRole);
    }

    // Persist profile configurations to Supabase DB
    try {
      await upsertUserProfileInDb({
        ...userProfile,
        ...updates
      });
    } catch (err) {
      console.error("Failed to commit profile upgrades to DB:", err);
    }
  };

  const handleLaunchRoadmapFromRole = (roleId: string) => {
    setRoadmapRoleId(roleId);
    setSelectedRoleId(null);
    setActiveTab('roadmap');
  };

  // Helper getters
  const activeRole = mockCareerRoles.find(r => r.id === selectedRoleId);

  const filteredCareerRoles = mockCareerRoles.filter(role => {
    const matchesSearch = role.name.toLowerCase().includes(roleSearchTerm.toLowerCase()) ||
                          role.description.toLowerCase().includes(roleSearchTerm.toLowerCase());
    const matchesCat = selectedRoleCategory === 'all' || role.category === selectedRoleCategory;
    return matchesSearch && matchesCat;
  });

  const getRoleCategoryIcon = (category: string) => {
    switch (category) {
      case 'engineering': return <Code className="h-4.5 w-4.5 text-cyan-600" />;
      case 'data-ai': return <Brain className="h-4.5 w-4.5 text-cyan-600" />;
      case 'product-design': return <Sliders className="h-4.5 w-4.5 text-cyan-600" />;
      case 'security': return <Shield className="h-4.5 w-4.5 text-cyan-600" />;
      default: return <Briefcase className="h-4.5 w-4.5 text-cyan-600" />;
    }
  };

  const showProgressWidget = ['roles', 'roadmap', 'courses', 'profile'].includes(activeTab);

  const getAvatarEmoji = (seed: string) => {
    if (seed.startsWith('data:image')) return '📷';
    if (seed === '1') return '💻';
    if (seed === '2') return '🤖';
    if (seed === '3') return '🛡️';
    if (seed === '4') return '🎨';
    if (seed === '5') return '🧩';
    if (seed === '6') return '⚡';
    return '💻';
  };

  // Universal intuitive check back trigger properties
  const isInternalPage = activeTab !== 'roles' || selectedRoleId !== null;
  const handleUniversalBackReset = () => {
    if (selectedRoleId !== null) {
      setSelectedRoleId(null);
    } else {
      setActiveTab('roles');
    }
  };

  if (dbLoading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans select-none relative pb-12">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d3b6603_1px,transparent_1px),linear-gradient(to_bottom,#0d3b6603_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        
        {/* Skeleton Header */}
        <header className="relative z-10 w-full bg-white border-b border-slate-200/85">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2 animate-pulse">
              <div className="h-8.5 w-8.5 rounded-lg bg-slate-200" />
              <div className="h-6 w-24 bg-slate-200 rounded" />
            </div>
            <div className="h-9 w-24 bg-slate-200 rounded-lg animate-pulse" />
          </div>
        </header>

        {/* Skeleton Navigation */}
        <nav className="relative z-10 w-full bg-white border-b border-slate-200/70 p-3 shadow-2xs">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center gap-2 overflow-x-auto scrollbar-none animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-10 w-28 bg-slate-200 rounded-lg shrink-0" />
            ))}
          </div>
        </nav>

        {/* Skeleton Content Grid */}
        <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-6 text-left">
          {/* Progress Widget Skeleton */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse">
            <div className="space-y-2 w-full md:w-2/3">
              <div className="h-4 w-48 bg-slate-200 rounded" />
              <div className="h-2 w-full bg-slate-100 rounded-full" />
            </div>
            <div className="h-10 w-32 bg-slate-200 rounded-xl w-full md:w-auto" />
          </div>

          {/* Grid Content Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl space-y-4 animate-pulse h-64 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="h-8 w-8 bg-slate-200 rounded-xl" />
                    <div className="h-5 w-20 bg-slate-250 rounded-full" />
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <div className="h-4 w-3/4 bg-slate-200 rounded" />
                    <div className="h-3 w-5/6 bg-slate-150 rounded" />
                    <div className="h-3 w-2/3 bg-slate-150 rounded" />
                  </div>
                </div>
                <div className="h-8 w-full bg-slate-200 rounded-lg pt-2" />
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans select-none relative pb-12">
      
      {/* Decorative ambient vector grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d3b6603_1px,transparent_1px),linear-gradient(to_bottom,#0d3b6603_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Control Board Header bar with brand elements */}
      <header className="relative z-10 w-full bg-white border-b border-slate-200/85">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8.5 w-8.5 rounded-lg bg-[#0D3B66] flex items-center justify-center shadow shadow-[#0D3B66]/10">
              <Compass className="h-4.5 w-4.5 text-cyan-400 stroke-[2.5]" />
            </div>
            <span className="font-display text-lg font-black tracking-tight text-[#0D3B66] uppercase">
              BUILD<span className="text-cyan-500">IN</span>
            </span>
            <span className="text-[9px] uppercase font-mono font-black text-cyan-705 bg-cyan-50 border border-cyan-100 px-2 py-0.5 rounded-full">
              control-board
            </span>
          </div>

          {/* User badge dropdown trigger */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => {
                setSelectedRoleId(null);
                setActiveTab('profile');
              }}
              className="flex items-center space-x-2.5 text-left focus:outline-none hover:opacity-90 transition-all cursor-pointer group"
              title="View account credentials and stats"
            >
              <div className="hidden sm:flex flex-col items-end text-right leading-tight">
                <span className="text-xs font-black text-slate-900 group-hover:text-cyan-600 transition-colors uppercase tracking-tight">{userProfile.name}</span>
                <span className="text-[10px] font-mono text-slate-400">{userProfile.email}</span>
              </div>
              
              <div className="h-9 w-9 bg-slate-50 text-cyan-600 border border-slate-200 rounded-2xl flex items-center justify-center font-black text-xs uppercase shadow-xs overflow-hidden select-none">
                {userProfile.avatarSeed.startsWith('data:image') ? (
                  <img src={userProfile.avatarSeed} referrerPolicy="no-referrer" alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <span>{getAvatarEmoji(userProfile.avatarSeed)}</span>
                )}
              </div>
            </button>

            <button
              onClick={onLogout}
              className="p-2.5 bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-650 text-slate-500 rounded-lg transition-all cursor-pointer active:scale-95 shadow-sm"
              title="Log out of secure session"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Sub-Tab Bar */}
      <nav className="relative z-10 w-full bg-white border-b border-slate-200/70 p-3 shadow-2xs">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center overflow-x-auto gap-2 scrollbar-none">
          {[
            { id: 'roles', label: 'Career Matrices', icon: <Briefcase className="h-4 w-4 shrink-0" /> },
            { id: 'roadmap', label: 'Roadmap Builder', icon: <Compass className="h-4 w-4 shrink-0" /> },
            { id: 'courses', label: 'Academy Courses', icon: <Code className="h-4 w-4 shrink-0" /> },
            { id: 'skills', label: 'Skill Matrices', icon: <Cpu className="h-4 w-4 shrink-0" /> },
            { id: 'future-jobs', label: 'Emerging Roles', icon: <Sparkles className="h-4 w-4 shrink-0" /> },
            { id: 'ai-tools', label: 'AI Workspace Tools', icon: <Database className="h-4 w-4 shrink-0" /> },
            { id: 'profile', label: 'My Credentials', icon: <Trophy className="h-4 w-4 shrink-0" /> },
            { id: 'insights', label: 'Market Intelligence', icon: <TrendingUp className="h-4 w-4 shrink-0" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                // Reset role page drilling state on navigation
                if (tab.id !== 'roles' && tab.id !== 'roadmap') {
                  setSelectedRoleId(null);
                }
              }}
              className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0D3B66] border-[#0D3B66] text-white font-black shadow-sm'
                  : 'bg-slate-50 border-slate-200/80 text-slate-500 hover:text-slate-800 hover:border-slate-350'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Universal Page Back-Trace Button - Avoids navigation dead-ends */}
      {isInternalPage && (
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5">
          <motion.button
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleUniversalBackReset}
            className="flex items-center space-x-1 px-3 py-2 border border-slate-205 rounded-lg bg-white shadow-xs hover:border-cyan-500/40 text-slate-802 font-bold uppercase tracking-widest text-[9px] cursor-pointer hover:shadow-sm"
          >
            <ChevronLeft className="h-4 w-4 text-[#0D3B66]" />
            <span>Back to Hub</span>
          </motion.button>
        </div>
      )}

      {/* Main Dynamic Workspace Area */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5">
        
        {/* Dynamic Progress Indicator panel */}
        {showProgressWidget && (
          <div className="mb-6 animate-fade-in shrink-0 text-left">
            <ProgressIndicator 
              percentageComplete={percentageComplete}
              completedCount={validCompletedSteps.length}
              totalCount={totalSteps}
              targetRoleName={selectedRole.name}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedRoleId || '')}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            
            {/* TAB 1: Roles Exploration database and detail view */}
            {activeTab === 'roles' && (
              <>
                {activeRole ? (
                  <RoleDetailView 
                    role={activeRole} 
                    onBack={() => setSelectedRoleId(null)} 
                    onGenerateRoadmap={handleLaunchRoadmapFromRole}
                  />
                ) : (
                  <div className="space-y-6 text-left">
                    <div>
                      <h2 className="font-display text-2xl font-black text-slate-900 uppercase tracking-tight">Career Intelligence Database</h2>
                      <p className="text-xs text-slate-500 mt-1 font-light">
                        Explore core technical roles alongside predictive AI automation diagnostics and simulated base wages.
                      </p>
                    </div>

                    {/* Filters and search element */}
                    <div className="bg-white border border-slate-200/90 shadow-2xs p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between items-center">
                      {/* Search bar */}
                      <div className="relative flex-1 w-full">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="roles-search"
                          type="text"
                          placeholder="Search job titles, skills, descriptions..."
                          value={roleSearchTerm}
                          onChange={(e) => setRoleSearchTerm(e.target.value)}
                          className="w-full bg-slate-50 pl-10 pr-4 py-2.5 text-xs border border-slate-250 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors font-medium shadow-3xs"
                        />
                      </div>

                      {/* Categories list */}
                      <div className="flex bg-slate-100 p-1 border border-slate-200/80 rounded-lg text-[10px] w-full md:w-auto overflow-x-auto shrink-0 scrollbar-none gap-0.5">
                        {[
                          { id: 'all', label: 'All Domains' },
                          { id: 'engineering', label: 'Engineering' },
                          { id: 'data-ai', label: 'AI & Data' },
                          { id: 'product-design', label: 'Product & UX' },
                          { id: 'security', label: 'CyberSec' }
                        ].map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setSelectedRoleCategory(cat.id)}
                            className={`px-3 py-1.5 rounded-md transition-all font-bold uppercase tracking-wider cursor-pointer shrink-0 ${
                              selectedRoleCategory === cat.id
                                ? 'bg-white text-[#0D3B66] font-black shadow-xs'
                                : 'text-slate-500 hover:text-slate-800'
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Roles presentation grid */}
                    {filteredCareerRoles.length === 0 ? (
                      <div className="text-center py-16 border border-slate-200 rounded-2xl bg-white shadow-3xs">
                        <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                        <p className="text-xs text-slate-500 font-mono uppercase font-bold tracking-wider">No matching roles found.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCareerRoles.map((role) => (
                          <div
                            key={role.id}
                            className="bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-cyan-500/20 p-5 rounded-2xl flex flex-col justify-between transition-all group h-full space-y-4"
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="h-9 w-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center">
                                  {getRoleCategoryIcon(role.category)}
                                </span>
                                <span className="text-[9px] font-black uppercase tracking-wider px-2.5 py-1 bg-cyan-50 text-cyan-705 rounded-full border border-cyan-155">
                                  {role.demandLevel} Outlook
                                </span>
                              </div>

                              <div className="space-y-1.5">
                                <h4 className="font-display font-black text-slate-900 group-hover:text-cyan-600 transition-colors text-xs tracking-wider uppercase">
                                  {role.name}
                                </h4>
                                <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3 font-light">
                                  {role.description}
                                </p>
                              </div>

                              {/* Key salary / status indicators */}
                              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold pt-3 border-t border-slate-100 font-mono">
                                <div className="text-left">
                                  <span className="text-slate-400 block uppercase tracking-wider text-[8px]">ESTIMATED RATE</span>
                                  <span className="text-slate-800 font-black mt-0.5 block">{role.salaryRange.median}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-slate-400 block uppercase tracking-wider text-[8px]">AI RESILIENCE</span>
                                  <span className="text-cyan-605 font-black mt-0.5 block">{101 - role.aiImpact.automationRisk}% RESISTANT</span>
                                </div>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-slate-100 flex justify-end">
                              <button
                                onClick={() => setSelectedRoleId(role.id)}
                                className="text-[10px] font-black text-cyan-600 group-hover:text-cyan-700 transition-all flex items-center cursor-pointer uppercase tracking-widest"
                              >
                                <span>ANALYZE INTELLIGENCE</span>
                                <ArrowRight className="h-3.5 w-3.5 ml-1 transform group-hover:translate-x-0.5 transition-transform text-cyan-500" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* TAB 2: Dynamic Roadmap wizard diagnostic checklist tool */}
            {activeTab === 'roadmap' && (
              <div className="space-y-4 text-left animate-fade-in">
                <div>
                  <h2 className="font-display text-2xl font-black text-slate-905 uppercase tracking-tight">Interactive Roadmap Engine</h2>
                  <p className="text-xs text-slate-500 mt-1 font-light">
                    Sequence and target critical milestones diagnostic curriculum outputs for chosen high-growth technical paths.
                  </p>
                </div>
                <RoadmapWizard 
                  roles={mockCareerRoles} 
                  liftedCompletedSteps={roadmapCompletedSteps}
                  onLiftedCompletedStepsChange={setRoadmapCompletedSteps}
                  liftedRoleId={roadmapRoleId}
                  onLiftedRoleIdChange={setRoadmapRoleId}
                />
              </div>
            )}

            {/* TAB 3: Interactive Learning Courses Academy */}
            {activeTab === 'courses' && (
              <InteractiveCourses 
                courses={courses}
                onUpdateCourseProgress={handleUpdateCourseProgress}
                onClaimCert={handleClaimCert}
                activeUserName={user.name}
                activeUserEmail={user.email}
              />
            )}

            {/* TAB 4: Skill matrices diagnostics */}
            {activeTab === 'skills' && (
              <div className="space-y-4 text-left animate-fade-in">
                <div>
                  <h2 className="font-display text-2xl font-black text-slate-905 uppercase tracking-tight">Technology Competency Matrices</h2>
                  <p className="text-xs text-slate-505 mt-1 font-light">
                    Track vital skills index points mapping generative artificial optimization and engineering standards.
                  </p>
                </div>
                <SkillMatrix categories={mockSkillCategories} />
              </div>
            )}

            {/* TAB 5: Emerging Career Horizons */}
            {activeTab === 'future-jobs' && (
              <div className="space-y-6 text-left animate-fade-in">
                <div>
                  <h2 className="font-display text-2xl font-black text-slate-900 uppercase tracking-tight">Emerging Horizon Careers</h2>
                  <p className="text-xs text-slate-500 mt-1 font-light">
                    Next-generation roles materializing over the immediate 1-3 years in advanced automated workflows.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {mockFutureJobs.map((job) => (
                    <div 
                      key={job.id}
                      className="bg-white border border-slate-200/95 p-5 rounded-2xl flex flex-col justify-between group space-y-4 shadow-3xs hover:shadow-xs transition-shadow"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] bg-cyan-50 font-black uppercase tracking-wider text-cyan-705 border border-cyan-155 px-2.5 py-1 rounded-full font-mono">
                            {job.field}
                          </span>
                          <span className="text-xs font-mono text-cyan-601 font-black">
                            {job.demandGrowth}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-display font-black text-slate-900 group-hover:text-cyan-600 transition-colors text-xs tracking-wider uppercase pt-1">
                            {job.title}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
                            Horizon Target: {job.horizonYears} {job.horizonYears === 1 ? 'Year' : 'Years'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
                          {job.description}
                        </p>

                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                          <span className="text-[9px] uppercase font-bold text-[#0D3B66] block tracking-wider font-mono">Drivers of Demand</span>
                          <p className="text-slate-500 mt-1 leading-relaxed font-light">{job.relevanceReason}</p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 text-[10px] space-y-2">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider font-mono">Core Skills Target:</span>
                        <div className="flex flex-wrap gap-1">
                          {job.essentialSkills.map((sk, idx) => (
                            <span key={idx} className="bg-slate-50 font-sans text-slate-600 border border-slate-200 px-2 py-0.5 rounded text-[10px] font-light">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: AI workspace software lists */}
            {activeTab === 'ai-tools' && (
              <div className="space-y-4 text-left animate-fade-in">
                <div>
                  <h2 className="font-display text-2xl font-black text-slate-905 uppercase tracking-tight">AI Automation Tool Diagnostics</h2>
                  <p className="text-xs text-slate-505 mt-1 font-light">
                    Trace state configurations, inspect model systems, and optimize sandboxed logic runtimes.
                  </p>
                </div>
                <AIToolsList tools={mockAITools} />
              </div>
            )}

            {/* TAB 7: Profile stats and verifiable diplomas */}
            {activeTab === 'profile' && (
              <UserProfile 
                user={userProfile}
                roles={mockCareerRoles}
                courses={courses}
                onUpdateProfile={handleUpdateProfile}
                initialCertCourse={activeClaimCert}
                onClearInitialCertCourse={() => setActiveClaimCert(null)}
                lastDbSync={lastDbSync}
              />
            )}

            {/* TAB 8: Market Intelligence indicators */}
            {activeTab === 'insights' && (
              <div className="space-y-6 text-left animate-fade-in">
                <div>
                  <h2 className="font-display text-2xl font-black text-slate-905 uppercase tracking-tight">Market Intelligence Reports</h2>
                  <p className="text-xs text-slate-500 mt-1 font-light">
                    Track tech hiring gaps, real salary diagnostics, and labor matrix shifts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {mockMarketInsights.map((insight) => (
                    <div 
                      key={insight.key}
                      className="bg-white border border-slate-200/95 p-6 rounded-2xl relative overflow-hidden shadow-3xs"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-[0.02] text-cyan-500">
                        <TrendingUp className="h-24 w-24" />
                      </div>

                      <div className="space-y-3">
                        <span className="text-[9px] uppercase font-bold text-cyan-601 tracking-widest block font-mono">Trend Index</span>
                        <div className="flex items-baseline justify-between">
                          <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-905">
                            {insight.title}
                          </h4>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                            insight.trend === 'up' ? 'text-emerald-700 bg-emerald-50 border-emerald-100' : 'text-cyan-705 bg-cyan-50 border-cyan-150'
                          }`}>
                            {insight.trend === 'up' ? '▲ STRONGER' : '▶ STABLE'}
                          </span>
                        </div>

                        <div className="text-2xl md:text-3xl font-display font-black text-[#0D3B66] py-1">
                          {insight.value}
                        </div>

                        <p className="text-xs text-slate-500 leading-relaxed font-sans pt-2 border-t border-slate-100 font-light">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Synthesis guide panels */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-start space-x-4 max-w-4xl mx-auto shadow-sm">
                  <div className="p-2.5 bg-cyan-50 border border-cyan-155 rounded-xl text-cyan-505 mt-0.5 shadow-xs">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h5 className="font-display font-black uppercase text-[#0D3B66] text-xs tracking-wider">Academics Labor Diagnosis</h5>
                    <p className="text-xs text-slate-550 leading-relaxed font-light">
                      This index reflects global technical engineering shifts. Modern development workspaces strongly endorse multi-skilled roles configured to parse telemetry data, prompt backend microservices, or ground custom generative APIs securely today.
                    </p>
                    <div className="pt-1">
                      <button
                        onClick={() => setActiveTab('roadmap')}
                        className="text-[10px] font-black tracking-widest text-[#14B8C7] hover:text-[#0D3B66] flex items-center cursor-pointer uppercase transition-all duration-150"
                      >
                        <span>BEGIN ROADMAP DIAGNOSTIC</span>
                        <ArrowRight className="h-3.5 w-3.5 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
