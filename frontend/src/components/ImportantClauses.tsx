import React, { useState } from 'react';
import { Shield, AlertTriangle, Info, HelpCircle, ArrowRight, BookOpen, Filter } from 'lucide-react';
import { ImportantClause } from '../types/analysis';

interface ImportantClausesProps {
  clauses: ImportantClause[];
  onOpenSourceModal: (clause: ImportantClause) => void;
}

export const ImportantClauses: React.FC<ImportantClausesProps> = ({
  clauses,
  onOpenSourceModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = [
    'ALL',
    ...Array.from(new Set(clauses.map(c => c.category.toUpperCase())))
  ];

  const filteredClauses = selectedCategory === 'ALL'
    ? clauses
    : clauses.filter(c => c.category.toUpperCase() === selectedCategory);

  const getSeverityBadge = (severity: 'low' | 'medium' | 'high') => {
    switch (severity) {
      case 'high':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-950/80 text-amber-300 border border-amber-800/60 flex items-center space-x-1">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span>High Priority to Review</span>
          </span>
        );
      case 'medium':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-950/80 text-cyan-300 border border-cyan-800/60 flex items-center space-x-1">
            <Info className="w-3 h-3 text-cyan-400" />
            <span>Medium Priority to Review</span>
          </span>
        );
      case 'low':
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700 flex items-center space-x-1">
            <Shield className="w-3 h-3 text-slate-400" />
            <span>Low Priority to Review</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl mb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <h3 className="text-xl font-extrabold text-white flex items-center space-x-2">
            <Shield className="w-5 h-5 text-cyan-400" />
            <span>Important Clauses Identified</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Key provisions highlighted for your review. Grounded strictly in the document text.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 max-w-full">
          <Filter className="w-4 h-4 text-slate-500 mr-1 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Clause Cards Grid */}
      <div className="space-y-6">
        {filteredClauses.map((clause, idx) => (
          <div
            key={idx}
            className="bg-slate-950/70 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 transition-all shadow-md space-y-4"
          >
            {/* Top Row: Category + Title + Severity */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-cyan-400 text-[10px] font-bold uppercase tracking-wider border border-slate-700">
                  {clause.category}
                </span>
                <h4 className="text-base font-bold text-white">
                  {clause.title}
                </h4>
              </div>

              <div>{getSeverityBadge(clause.severity)}</div>
            </div>

            {/* Content Breakdown: What it says vs Why it matters vs Suggestion */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              
              {/* Box 1: What it says */}
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  1. What the agreement says
                </span>
                <p className="text-slate-200 leading-relaxed">
                  {clause.whatItSays}
                </p>
              </div>

              {/* Box 2: Why it matters */}
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                  2. Why it matters to you
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {clause.whyItMatters}
                </p>
              </div>

              {/* Box 3: Suggestion */}
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                  3. Suggestion to consider
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {clause.suggestion}
                </p>
              </div>

            </div>

            {/* Bottom Original Quote & Why am I seeing this action */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/50 p-3.5 rounded-xl border border-slate-800/60">
              <div className="flex items-center space-x-2 text-slate-400 text-xs overflow-hidden">
                <BookOpen className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span className="truncate italic font-mono text-[11px] text-slate-300">
                  "{clause.sourceQuote.slice(0, 100)}{clause.sourceQuote.length > 100 ? '...' : ''}"
                </span>
              </div>

              <button
                onClick={() => onOpenSourceModal(clause)}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white font-semibold text-xs rounded-lg transition-colors flex items-center space-x-1.5 flex-shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Why am I seeing this?</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
