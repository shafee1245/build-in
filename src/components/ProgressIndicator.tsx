import React from 'react';
import { motion } from 'motion/react';
import { Compass, Trophy, Star } from 'lucide-react';

interface ProgressIndicatorProps {
  percentageComplete: number;
  completedCount: number;
  totalCount: number;
  targetRoleName: string;
}

export default function ProgressIndicator({ 
  percentageComplete, 
  completedCount, 
  totalCount, 
  targetRoleName 
}: ProgressIndicatorProps) {
  // Safe math calculations for SVG radial progress circle
  const radius = 38;
  const strokeWidth = 6.5;
  const circumference = 2 * Math.PI * radius;
  // Calculate relative SVG offset based on percentage complete
  const strokeDashoffset = circumference - (percentageComplete / 100) * circumference;

  const isCompleted = percentageComplete === 100;

  return (
    <div className="bg-white border border-slate-200 shadow-md hover:shadow-lg p-6 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 transition-all">
      
      {/* Decorative ambient background glows with logo colors */}
      <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-cyan-500/5 rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[120px] h-[120px] bg-amber-500/5 rounded-full blur-[60px] pointer-events-none" />

      {/* Narrative Info Box */}
      <div className="space-y-4 flex-1 text-center md:text-left">
        <div>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[9px] font-black tracking-widest bg-cyan-50 text-cyan-700 border border-cyan-155 uppercase font-mono mb-2 shadow-xs">
            <Compass className="h-3 w-3 text-cyan-500 animate-spin-slow" />
            <span>Target Academy Progression</span>
          </span>
          <h4 className="font-display font-black text-slate-900 text-lg uppercase tracking-tight">
            Comprehensive Learning Target Output
          </h4>
          <p className="text-xs text-slate-500 mt-1 font-light max-w-xl leading-relaxed">
            Your customized learning trajectory for <span className="text-[#0D3B66] font-black underline decoration-cyan-400 decoration-2">{targetRoleName}</span>. Connect tasks, resolve validation challenges, and earn authenticated credentials.
          </p>
        </div>

        {/* Milestone stats readout with elegant bars */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-center md:justify-start gap-4 sm:gap-6 font-mono select-none">
          <div className="bg-slate-50 border border-slate-200/80 px-4 py-2.5 rounded-lg flex items-center space-x-3">
            <div>
              <span className="block text-[8px] text-slate-400 uppercase tracking-widest font-bold">Solved Exercises</span>
              <span className="font-display font-black text-slate-800 text-base">{completedCount} of {totalCount} Steps</span>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 px-4 py-2.5 rounded-lg flex items-center space-x-3">
            <div>
              <span className="block text-[8px] text-slate-400 uppercase tracking-widest font-bold">Overall System Ready</span>
              <span className="font-display font-black text-cyan-600 text-base">{percentageComplete}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Concentric Radial Progress Gauge Visualizer as requested */}
      <div className="relative h-32 w-32 shrink-0 flex items-center justify-center bg-slate-50/80 border border-slate-200/80 rounded-2xl shadow-inner select-none p-2 mt-4 md:mt-0">
        
        {/* SVG Concentric Radial Ring */}
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {/* Inner Light Track Grid */}
          <circle 
            cx="50" 
            cy="50" 
            r={radius} 
            fill="transparent" 
            stroke="#E2E8F0" 
            strokeWidth={strokeWidth} 
          />
          {/* Active Color Progress Path using Vibrant Cyan */}
          <motion.circle 
            cx="50" 
            cy="50" 
            r={radius} 
            fill="transparent" 
            stroke="#14B8C7" 
            strokeWidth={strokeWidth} 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>

        {/* Inner Content Label Badge with Warm Gold special achievement star */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {isCompleted ? (
            <motion.div 
              initial={{ scale: 0.5, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              className="flex flex-col items-center justify-center"
            >
              <Trophy className="h-6 w-6 text-amber-500 fill-amber-100 animate-bounce" />
              <span className="text-[7.5px] uppercase font-black text-amber-600 font-mono tracking-widest mt-1">unlocked</span>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <span className="font-display font-black text-slate-900 text-lg leading-none">{percentageComplete}%</span>
              <span className="text-[7px] text-slate-400 font-mono uppercase tracking-widest mt-1">competent</span>
            </div>
          )}
        </div>

        {/* Float micro badge star if progress is rising */}
        {percentageComplete > 0 && (
          <div className="absolute top-2 right-2 bg-white border border-slate-100 p-1 rounded-full shadow-xs">
            <Star className={`h-3 w-3 ${isCompleted ? 'text-amber-500 fill-amber-400' : 'text-cyan-500 fill-cyan-100'} animate-pulse`} />
          </div>
        )}

      </div>

    </div>
  );
}
