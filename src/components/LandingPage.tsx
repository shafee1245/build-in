import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Compass, Cpu, Layers, Shield, ArrowRight, Award } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  // Staggered animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 16 } }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 overflow-hidden flex flex-col justify-between font-sans">
      
      {/* Decorative ambient background glows using Cyan-500 / Amber-500 with soft opacity */}
      <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[110px] pointer-events-none" />

      {/* Subtle modern vector grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d3b6605_1px,transparent_1px),linear-gradient(to_bottom,#0d3b6605_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Header/Brand Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="h-9 w-9 rounded bg-[#0D3B66] flex items-center justify-center shadow-md shadow-cyan-500/10">
            <Compass className="h-5 w-5 text-cyan-400 stroke-[2.5]" />
          </div>
          <span className="font-display text-xl font-black tracking-tight text-[#0D3B66] uppercase">
            BUILD<span className="text-cyan-500">IN</span>
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="font-mono text-[10px] font-bold text-slate-600 bg-white border border-slate-200/80 rounded px-2.5 py-1 shadow-sm">
            Beta v1.1 • System Ready
          </span>
        </div>
      </header>

      {/* Main Hero Split Content - Column Layout */}
      <main className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Column: Bold Titles & Statistics */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 flex flex-col justify-center text-left space-y-6"
          >
            {/* System Tagline */}
            <motion.div variants={itemVariants}>
              <span className="px-3 py-1.5 text-[10px] font-black tracking-widest text-[#0D3B66] border border-cyan-500/30 rounded uppercase bg-cyan-50/70 inline-flex items-center space-x-1.5">
                <Sparkles className="h-3 w-3 text-cyan-500" />
                <span>Future-ready career intelligence</span>
              </span>
            </motion.div>

            {/* Giant Bold Title */}
            <motion.h1 
              variants={itemVariants}
              className="text-[64px] sm:text-[85px] md:text-[95px] font-black leading-[0.85] tracking-tight text-slate-900 uppercase font-display"
            >
              Build<br/>
              <span className="text-[#0D3B66]">In</span>
              <span className="text-cyan-500 inline-block align-middle ml-2 animate-pulse">.</span>
            </motion.h1>

            {/* Tagline Paragraph */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-slate-600 max-w-lg leading-relaxed font-light"
            >
              The world's first <span className="text-slate-900 font-semibold underline decoration-cyan-500 decoration-2">Career Intelligence Engine</span> designed for the age of AI. Map your skills, forecasted impact, and outpace the technology curve.
            </motion.p>

            {/* Action Buttons Linkage */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="enter-system-btn"
                onClick={onEnter}
                className="group px-8 py-4.5 bg-[#0D3B66] hover:bg-slate-800 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-500/15 flex items-center gap-3 transition-all cursor-pointer pointer-events-auto"
              >
                <span>ENTER PORTAL</span>
                <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform text-cyan-400" />
              </button>
            </motion.div>

            {/* Stat Counter Rows matching design specification */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 border-t border-slate-200 pt-8 mt-8 max-w-md"
            >
              <div>
                <div className="text-3xl font-black text-slate-900 font-display">450+</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-450 font-bold mt-1">Indexed Roles</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 font-display">12k</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-450 font-bold mt-1">Market Signals</div>
              </div>
              <div>
                <div className="text-3xl font-black text-[#0D3B66] font-display flex items-center space-x-1">
                  <span>99.8%</span>
                  <Award className="h-4 w-4 text-amber-500 shrink-0" />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-slate-450 font-bold mt-1">Precision Audit</div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Dynamic Light Mode Showcase Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 80 }}
            className="lg:col-span-5 hidden lg:flex flex-col justify-center items-center"
          >
            <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-xl p-6 relative">
              {/* Fake UI dots */}
              <div className="flex justify-between items-center mb-6">
                <div className="h-3 w-16 bg-cyan-500/10 rounded-full flex items-center px-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-500"></div>
                  <span className="text-[7px] font-mono text-cyan-600 ml-1 font-bold lowercase">active</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-100"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-100"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-100"></div>
                </div>
              </div>

              {/* Active Discovery mockup contents */}
              <div className="space-y-5 text-left">
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Active Discovery Mode</span>
                  <div className="text-xs font-black text-slate-900 mt-0.5 uppercase tracking-wide">AI/ML Integration Specialist</div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-100">
                    <span className="text-[9px] uppercase font-bold text-[#0D3B66] block tracking-wider">AI Resilience</span>
                    <span className="text-sm font-black text-[#0D3B66] block mt-0.5">85% HIGH</span>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                    <span className="text-[9px] uppercase font-bold text-amber-600 block tracking-wider">Market Demand</span>
                    <span className="text-sm font-black text-amber-600 block mt-0.5">HIGH GAIN</span>
                  </div>
                </div>

                {/* Progress bar mock */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[9px] font-bold text-slate-505 uppercase">
                    <span>Active Progression</span>
                    <span className="text-cyan-600">33% Completed</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-cyan-500 rounded-full"></div>
                  </div>
                </div>

                {/* Next Priority competency list */}
                <div className="space-y-2">
                  <span className="text-[9px] uppercase font-bold text-slate-450 block tracking-wider">Targeted Competencies</span>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 bg-slate-100 text-[10px] rounded text-slate-600 font-mono">Vector Storage</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-[10px] rounded text-slate-600 font-mono">API Grounding</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-[10px] rounded text-slate-600 font-mono">React Hooks</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={onEnter}
                    className="w-full py-3 bg-[#0D3B66] hover:bg-slate-800 text-white text-[10px] font-black uppercase tracking-wider rounded-lg transition-all pointer-events-auto cursor-pointer shadow"
                  >
                    Generate Roadmap Account
                  </button>
                </div>
              </div>
            </div>

            {/* Embedded Quote Block */}
            <div className="mt-8 text-center max-w-xs">
              <p className="text-slate-500 text-xs italic font-serif leading-relaxed">
                "The most valuable investment is intelligence on the shifting landscape of human capability."
              </p>
              <p className="text-cyan-600 text-[9px] uppercase tracking-widest font-bold mt-2">— SYSTEM CORE</p>
            </div>
          </motion.div>

        </div>
      </main>

      {/* Footer Details */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 border-t border-slate-200/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4 bg-transparent">
        <div>
          &copy; {new Date().getFullYear()} BUILD-IN PROJECT &bull; ARCHITECTED FOR FUTURE WORK.
        </div>
        <div className="flex space-x-4">
          <span className="hover:text-cyan-600 cursor-pointer transition-colors">TERMS</span>
          <span>&middot;</span>
          <span className="hover:text-cyan-600 cursor-pointer transition-colors">PRIVACY PROTOCOL</span>
          <span>&middot;</span>
          <span className="hover:text-cyan-605 cursor-pointer transition-colors">SECURE SYSTEMS</span>
        </div>
      </footer>

    </div>
  );
}
