import React from 'react';
import { X, FileText, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { ImportantClause } from '../types/analysis';

interface SourceVerificationModalProps {
  clause: ImportantClause | null;
  onClose: () => void;
}

export const SourceVerificationModal: React.FC<SourceVerificationModalProps> = ({
  clause,
  onClose
}) => {
  if (!clause) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-blue-950 text-cyan-400 border border-cyan-800/50">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">Source Verification</h3>
              <p className="text-xs text-slate-400">Why am I seeing this finding?</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clause Meta */}
        <div className="flex items-center justify-between bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-cyan-400 uppercase tracking-wider">{clause.category}</span>
            <span className="text-slate-500">•</span>
            <span className="font-semibold text-white">{clause.title}</span>
          </div>

          <span className="text-slate-400 font-mono text-[11px]">
            {clause.sourceLocation || 'Original Agreement'}
          </span>
        </div>

        {/* Section 1: Exact Original Clause (Visually Distinct) */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>1. Original clause from document (Fact)</span>
          </label>
          <div className="bg-slate-950 border-l-4 border-emerald-500 p-4 rounded-r-xl font-mono text-xs text-slate-200 leading-relaxed shadow-inner">
            "{clause.sourceQuote}"
          </div>
          <p className="text-[11px] text-slate-500 italic">
            This exact text was extracted directly from the supplied agreement.
          </p>
        </div>

        {/* Section 2: AI Interpretation (Visually Distinct) */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>2. TC-AI Plain-Language Interpretation</span>
          </label>
          
          <div className="bg-slate-850/80 border border-slate-800 p-4 rounded-xl space-y-3 text-xs">
            <div>
              <span className="font-semibold text-white block mb-0.5">What it explicitly says:</span>
              <p className="text-slate-300">{clause.whatItSays}</p>
            </div>

            <div>
              <span className="font-semibold text-cyan-300 block mb-0.5">Why it matters to you:</span>
              <p className="text-slate-300">{clause.whyItMatters}</p>
            </div>

            <div>
              <span className="font-semibold text-emerald-300 block mb-0.5">Suggestion to consider:</span>
              <p className="text-slate-300">{clause.suggestion}</p>
            </div>
          </div>
        </div>

        {/* Bottom Transparency Notice */}
        <div className="p-3 bg-blue-950/40 border border-blue-800/40 rounded-xl text-[11px] text-slate-300 flex items-start space-x-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Transparency Guarantee:</strong> TC-AI visually separates raw agreement facts from AI interpretations so you can independently verify every claim.
          </span>
        </div>

        {/* Footer Close */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl transition-colors"
          >
            Close Verification Window
          </button>
        </div>

      </div>
    </div>
  );
};
