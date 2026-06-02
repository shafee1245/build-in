import React, { useState } from 'react';
import { Search, ExternalLink, Zap, Braces, Sparkles, Sliders, PlayCircle } from 'lucide-react';
import { AITool } from '../types';

interface AIToolsListProps {
  tools: AITool[];
}

export default function AIToolsList({ tools }: AIToolsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tool.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || tool.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'code':
        return { label: 'Code Dev', bg: 'bg-emerald-50 text-emerald-705 border-emerald-155' };
      case 'image':
        return { label: 'Generative Design', bg: 'bg-indigo-50 text-indigo-705 border-indigo-155' };
      case 'text':
        return { label: 'Cognitive Copy', bg: 'bg-purple-50 text-purple-705 border-purple-155' };
      case 'automation':
        return { label: 'Data & Ops Orchestration', bg: 'bg-cyan-50 text-cyan-705 border-cyan-155' };
      default:
        return { label: 'General', bg: 'bg-slate-50 text-slate-505 border-slate-205' };
    }
  };

  return (
    <div className="space-y-6 font-sans text-left">
      
      {/* Search and Category Toggle Tabs */}
      <div className="bg-white border border-slate-205 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl shadow-2xs">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            id="ai-tools-search-input"
            type="text"
            placeholder="Search AI tooling frameworks, sandboxes, systems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 pl-10 pr-4 py-2.5 rounded-lg border border-slate-250 text-xs text-slate-803 placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors font-medium shadow-3xs"
          />
        </div>

        {/* Categories toggles */}
        <div className="flex bg-slate-100 p-1 border border-slate-200 rounded-lg text-[10px] overflow-x-auto scrollbar-none gap-0.5 shrink-0">
          {[
            { id: 'all', name: 'All Tools' },
            { id: 'code', name: 'Code Assist' },
            { id: 'image', name: 'Generative UI / Design' },
            { id: 'automation', name: 'Agent Ops' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer shrink-0 font-bold uppercase tracking-wider ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#0D3B66] font-black shadow-xs'
                  : 'text-slate-505 hover:text-slate-801'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <div className="text-center py-12 border border-slate-200 bg-white rounded-2xl shadow-3xs">
          <Sliders className="h-8 w-8 text-slate-300 mx-auto mb-2 animate-pulse" />
          <p className="text-xs text-slate-500 font-mono uppercase font-black tracking-wider">No matching AI tools found.</p>
        </div>
      ) : (
        /* Tools Bento Grid List */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in text-left">
          {filteredTools.map((tool) => {
            const theme = getCategoryTheme(tool.category);
            return (
              <div
                key={tool.id}
                className="bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-cyan-500/20 p-5 rounded-2xl flex flex-col justify-between group h-full space-y-4"
              >
                <div className="space-y-3">
                  
                  {/* Category and efficiency gain badges */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${theme.bg}`}>
                      {theme.label}
                    </span>
                    
                    <span className="flex items-center text-cyan-601 text-[10px] font-bold uppercase tracking-wider bg-cyan-50 border border-cyan-150 px-2.5 py-1 rounded-full">
                      <Zap className="h-3.5 w-3.5 mr-0.5 text-cyan-505 shrink-0" />
                      {tool.efficiencyGain}
                    </span>
                  </div>

                  {/* Title and Tagline */}
                  <div>
                    <h4 className="font-display font-black text-[#0D3B66] group-hover:text-cyan-600 transition-colors text-xs tracking-wider uppercase">
                      {tool.name}
                    </h4>
                    <p className="text-[10px] font-mono font-bold text-slate-402 uppercase tracking-wider mt-0.5">
                      {tool.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
                    {tool.description}
                  </p>

                  {/* Core use case card */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                    <span className="text-[9px] uppercase font-bold text-slate-401 tracking-wider block font-mono">Typical Deployment Scenario</span>
                    <p className="text-slate-500 mt-1 font-light leading-relaxed">{tool.useCase}</p>
                  </div>
                </div>

                {/* Target profile categories and action buttons */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px]">
                  <div className="flex flex-wrap gap-1">
                    {tool.targetProfessionals.map((job, idx) => (
                      <span key={idx} className="bg-slate-50 text-slate-500 px-2.5 py-1 rounded-full text-[9px] font-mono border border-slate-200">
                        {job}
                      </span>
                    ))}
                  </div>

                  <button className="flex items-center space-x-1.5 text-cyan-601 hover:text-cyan-500 transition-colors self-end sm:self-auto cursor-pointer font-black uppercase tracking-wider text-[10px] font-mono">
                    <PlayCircle className="h-4.5 w-4.5 text-cyan-500" />
                    <span>LAUNCH PLAYGROUND</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
