import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Sparkles, TrendingUp, AlertTriangle, ShieldCheck, GraduationCap, Clock, Check, Blocks, DollarSign, BrainCircuit } from 'lucide-react';
import { CareerRole } from '../types';

interface RoleDetailViewProps {
  role: CareerRole;
  onBack: () => void;
  onGenerateRoadmap: (roleId: string) => void;
}

export default function RoleDetailView({ role, onBack, onGenerateRoadmap }: RoleDetailViewProps) {
  
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'engineering': return 'Web Systems Engineering';
      case 'data-ai': return 'Artificial Intelligence & Data Science';
      case 'product-design': return 'Product Layout & Prompts';
      case 'security': return 'Defensive Infrastructure & SecOps';
      default: return 'Tech Integration';
    }
  };

  return (
    <div className="space-y-6 font-sans text-left">
      
      {/* Return to Dashboard Index Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-[#0D3B66] hover:text-[#14B8C7] transition-all bg-white px-4 py-2.5 rounded-lg border border-slate-200 shadow-3xs cursor-pointer active:scale-95"
        >
          <ArrowLeft className="h-4 w-4 text-[#0D3B66]" />
          <span>Back to Career Exploration</span>
        </button>

        <span className="text-[10px] font-bold uppercase font-mono tracking-widest text-slate-400">
          Intel reference ID: {role.id.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Title and Core Analytics */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Card Hero */}
          <div className="bg-white border border-slate-200/90 p-6 md:p-8 rounded-2xl relative overflow-hidden shadow-sm">
            {/* Ambient vector glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-100/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <div>
                <span className="text-[9px] bg-cyan-50 text-cyan-705 border border-cyan-155 font-black uppercase tracking-wider px-3 py-1 rounded-full font-mono">
                  {getCategoryLabel(role.category).toUpperCase()}
                </span>
              </div>
              
              <h3 className="font-display text-3xl md:text-4xl font-black text-[#0D3B66] uppercase tracking-tight leading-none pt-2 font-display">
                {role.name}
              </h3>
              
              <p className="text-sm text-slate-600 leading-relaxed font-light max-w-2xl mt-2">
                {role.description}
              </p>
            </div>

            {/* Financial markers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 mt-6 pt-6 font-mono text-left">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-[8px] font-black text-slate-400 block uppercase tracking-widest font-mono">Base Wage Median</span>
                <span className="font-display font-black text-slate-900 text-base md:text-lg flex items-center mt-1">
                  <DollarSign className="h-4.5 w-4.5 text-cyan-601 mr-0.5 shrink-0" />
                  {role.salaryRange.median}
                </span>
                <span className="text-[8.5px] text-slate-401 font-mono block mt-1 uppercase">range: {role.salaryRange.min} - {role.salaryRange.max}</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-[8px] font-black text-slate-400 block uppercase tracking-widest font-mono">Market Demand Index</span>
                <span className="font-display font-black text-emerald-700 text-sm md:text-base block mt-2 uppercase">
                  {role.demandLevel} Demand
                </span>
                <span className="text-[8.5px] text-slate-401 font-mono block mt-1 uppercase">Hiring Gaps Registered</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-[8px] font-black text-slate-400 block uppercase tracking-widest font-mono">Strategic Relevance</span>
                <span className="font-display font-black text-[#0D3B66] text-base md:text-lg flex items-center mt-1">
                  <TrendingUp className="h-4.5 w-4.5 text-cyan-605 mr-0.5 shrink-0" />
                  {role.futureRelevance}% Stable
                </span>
                <span className="text-[8.5px] text-slate-401 font-mono block mt-1 uppercase">Growth Matrix Certified</span>
              </div>
            </div>
          </div>

          {/* AI Impact Assessment Card */}
          <div className="bg-white border border-slate-200/90 p-6 rounded-2xl space-y-6 relative shadow-sm">
            <div className="absolute top-0 inset-x-8 h-[3px] bg-[#14B8C7] rounded-b-full" />
            
            <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
              <BrainCircuit className="h-5 w-5 text-cyan-600" />
              <h4 className="font-display font-black text-[#0D3B66] text-xs uppercase tracking-wider">AI Impact Diagnostic Assessment</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Automation Risk Meter */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-left">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2 font-mono">
                  <span className="text-red-700 font-black flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-0.5" />
                    Automation Susceptibility
                  </span>
                  <span className="text-slate-800 font-extrabold">{role.aiImpact.automationRisk}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-500 rounded-full" 
                    style={{ width: `${role.aiImpact.automationRisk}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-light leading-relaxed">
                  Percentage likelihood of basic coding scripts or layouts being synthesized autonomously.
                </p>
              </div>

              {/* Augmentation Potential Meter */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-left">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2 font-mono">
                  <span className="text-emerald-700 font-black flex items-center">
                    <ShieldCheck className="h-4 w-4 mr-0.5" />
                    Augmentation Capability
                  </span>
                  <span className="text-slate-800 font-extrabold">{role.aiImpact.augmentationPotential}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full" 
                    style={{ width: `${role.aiImpact.augmentationPotential}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-light leading-relaxed">
                  Expected increase in developer velocity when coordinating with custom workflows.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left">
              <span className="text-[9px] font-black text-[#0D3B66] block uppercase tracking-wider mb-1 font-mono">Augmentation Briefing Detail</span>
              <p className="text-xs text-slate-600 leading-relaxed font-light">{role.aiImpact.brief}</p>
            </div>

            {/* Affected lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider font-mono">Offloaded Tasks:</span>
                <div className="space-y-1.5">
                  {role.aiImpact.affectedTasks.map((t, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0 mt-1.5" />
                      <span className="font-light">{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider font-mono font-bold">Hybrid AI Competencies Required:</span>
                <div className="space-y-1.5">
                  {role.aiImpact.aiSkillsRequired.map((t, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 shrink-0 mt-1.5" />
                      <span className="font-light">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Skills, Tools and Action Portal */}
        <div className="space-y-6 text-left">
          
          {/* Action Portal Launch Shortcut */}
          <div className="bg-gradient-to-br from-[#0D3B66] to-slate-800 p-6 rounded-2xl text-center space-y-4 shadow-md relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-cyan-400" />
            <Sparkles className="h-8 w-8 text-cyan-300 mx-auto animate-pulse" />
            <div className="space-y-1">
              <h5 className="font-display font-black text-white text-xs uppercase tracking-wider">Construct Learning Plan</h5>
              <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed font-light">
                Generate a custom roadmap calibrated with your specific technical foundations to master {role.name}.
              </p>
            </div>
            <button
              id="role-detail-action-btn"
              onClick={() => onGenerateRoadmap(role.id)}
              className="w-full py-3 bg-white hover:bg-slate-50 text-[#0D3B66] hover:text-cyan-601 transition-colors font-black text-[10px] uppercase tracking-widest rounded-lg pointer-events-auto cursor-pointer shadow-xs active:scale-95"
            >
              LAUNCH ROADMAP ENGINE
            </button>
          </div>

          {/* Entry Level & Readiness Indexes */}
          <div className="bg-white border border-slate-205 p-5 rounded-2xl space-y-4 shadow-3xs">
            <h5 className="font-display font-black text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Prerequisites & Readiness</h5>
            
            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[8px] font-bold text-slate-400 uppercase block tracking-wider">difficulty level</span>
                <span className="font-bold text-slate-800 text-[11px] block mt-1 uppercase">{role.entryReadiness.difficulty}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[8px] font-bold text-slate-400 uppercase block tracking-wider">EST. TRANSITION</span>
                <span className="font-bold text-slate-800 text-[11px] block mt-1 uppercase">{role.entryReadiness.monthsNeeded} Months</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block font-mono">Core Requirements to Begin:</span>
              <div className="space-y-1.5">
                {role.entryReadiness.prerequisites.map((p, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-slate-600 bg-slate-50 px-2.5 py-2 rounded-lg border border-slate-200">
                    <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span className="font-light">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Essential Tool Stack */}
          <div className="bg-white border border-slate-205 p-5 rounded-2xl space-y-4 shadow-3xs">
            <h5 className="font-display font-black text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Industrial Toolstack</h5>
            <p className="text-[10px] text-slate-400 font-light leading-relaxed">
              The exact system libraries and environments mandated for practical labs.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {role.basicTools.map((tool, idx) => (
                <span 
                  key={idx} 
                  className="bg-slate-50 text-cyan-705 border border-slate-205 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Key Skill Matrices */}
          <div className="bg-white border border-slate-205 p-5 rounded-2xl space-y-4 shadow-3xs">
            <h5 className="font-display font-black text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 font-display">Target Competencies</h5>
            
            <div className="space-y-3.5">
              <div>
                <span className="text-[8px] font-black text-cyan-601 uppercase tracking-widest block font-mono">Immediate must-learn modules:</span>
                <div className="flex flex-wrap gap-1 mt-2">
                  {role.coreSkills.map((sk, idx) => (
                    <span key={idx} className="bg-cyan-50 text-cyan-705 border border-cyan-150 px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[8px] font-black text-purple-601 uppercase tracking-widest block font-mono">Next Horizon Skill targets:</span>
                <div className="flex flex-wrap gap-1 mt-2">
                  {role.futureSkills.map((sk, idx) => (
                    <span key={idx} className="bg-purple-50 text-purple-705 border border-purple-100 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
