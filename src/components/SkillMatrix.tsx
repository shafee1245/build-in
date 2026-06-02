import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, Cpu, LayoutGrid, AlertCircle, Sparkles } from 'lucide-react';
import { SkillCategory } from '../types';

interface SkillMatrixProps {
  categories: SkillCategory[];
}

export default function SkillMatrix({ categories }: SkillMatrixProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  // Gather matching items
  const filteredCategories = categories.map(cat => {
    const matchedSkills = cat.skills.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            s.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLevel = selectedLevel === 'all' || s.level === selectedLevel;
      return matchesSearch && matchesLevel;
    });

    return {
      ...cat,
      skills: matchedSkills
    };
  }).filter(cat => cat.skills.length > 0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="h-5 w-5 text-cyan-600" />;
      case 'Code': return <LayoutGrid className="h-5 w-5 text-cyan-600" />;
      case 'Lock': return <ShieldCheck className="h-5 w-5 text-cyan-600" />;
      default: return <Cpu className="h-5 w-5 text-cyan-600" />;
    }
  };

  const getLevelBadgeStyles = (level: string) => {
    switch (level) {
      case 'Must-Learn': 
        return 'bg-cyan-50 text-cyan-705 border-cyan-150';
      case 'Future-Ready': 
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'AI-Augmented': 
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default: 
        return 'bg-slate-50 text-slate-500 border-slate-205';
    }
  };

  const getImportanceBadgeStyles = (imp: string) => {
    switch (imp) {
      case 'Critical': return 'bg-red-50 text-red-700 border-red-100';
      case 'High': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Medium': return 'bg-slate-50 text-slate-600 border-slate-200';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  return (
    <div className="space-y-6 font-sans text-left">
      
      {/* Filters bar */}
      <div className="bg-white border border-slate-205 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl shadow-2xs">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            id="skills-search-input"
            type="text"
            placeholder="Search competencies, toolstacks, databases..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 pl-10 pr-4 py-2.5 rounded-lg border border-slate-250 text-xs text-slate-803 placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors font-medium shadow-3xs"
          />
        </div>

        {/* Level Filters */}
        <div className="flex items-center space-x-2 shrink-0">
          <Filter className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="text-[10px] font-black uppercase text-slate-450 mr-1 font-mono">Filter Tag:</span>
          <div className="flex bg-slate-100 p-1 border border-slate-200 rounded-lg text-[10px] scrollbar-none overflow-x-auto gap-0.5">
            {['all', 'Must-Learn', 'Future-Ready', 'AI-Augmented'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-bold uppercase tracking-wider shrink-0 ${
                  selectedLevel === lvl
                    ? 'bg-white text-[#0D3B66] font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {lvl === 'all' ? 'All Matrices' : lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="text-center py-12 border border-slate-200 bg-white rounded-2xl shadow-3xs">
          <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
          <p className="text-xs text-slate-500 font-mono uppercase font-black tracking-wider">No matching skills found.</p>
        </div>
      ) : (
        /* Skills Grid grouped by Categories */
        <div className="grid grid-cols-1 gap-6 text-left">
          {filteredCategories.map((cat) => (
            <div 
              key={cat.id} 
              className="bg-white border border-slate-200 p-6 relative overflow-hidden rounded-2xl shadow-sm"
            >
              {/* Background ambient sparkle glow */}
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-cyan-100/10 rounded-full blur-[50px] pointer-events-none" />

              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-5 pb-3.5 border-b border-slate-100">
                <div className="p-2 bg-cyan-50 border border-cyan-100 rounded-xl">
                  {getCategoryIcon(cat.icon)}
                </div>
                <div>
                  <h4 className="font-display font-black text-slate-900 text-sm uppercase tracking-tight">{cat.name}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-light leading-relaxed">{cat.description}</p>
                </div>
              </div>

              {/* Skills listed beneath */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {cat.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx} 
                    className="bg-slate-50 border border-slate-200 hover:border-cyan-500/35 hover:bg-white p-4.5 rounded-xl flex flex-col justify-between space-y-4 transition-all group shadow-3xs hover:shadow-xs"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded border ${getLevelBadgeStyles(skill.level)}`}>
                          {skill.level}
                        </span>
                        <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded border ${getImportanceBadgeStyles(skill.importance)}`}>
                          {skill.importance} Priority
                        </span>
                      </div>
                      
                      <h5 className="font-display font-black text-slate-900 group-hover:text-cyan-600 transition-colors text-xs tracking-wider uppercase">
                        {skill.name}
                      </h5>
                      <p className="text-xs text-slate-500 leading-relaxed font-light">
                        {skill.description}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[9px] font-mono text-slate-400 font-bold">
                      <span>VERIFIED METRIC</span>
                      <span className="flex items-center text-cyan-601 font-black">
                        <Sparkles className="h-2.5 w-2.5 mr-0.5" />
                        FUTURE COMPLIANT
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
