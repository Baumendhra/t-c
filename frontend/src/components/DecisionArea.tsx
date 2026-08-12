import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Eye, CheckCircle2 } from 'lucide-react';

interface DecisionAreaProps {
  onReviewMore?: () => void;
  onUnderstandPoints?: () => void;
}

export const DecisionArea: React.FC<DecisionAreaProps> = ({
  onReviewMore,
  onUnderstandPoints
}) => {
  const [decisionState, setDecisionState] = useState<'none' | 'reviewing' | 'understood'>('none');

  return (
    <div className="bg-slate-900 border-2 border-indigo-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl mb-8 relative overflow-hidden">
      
      {/* Background Accent Gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
        
        <div className="w-12 h-12 rounded-2xl bg-indigo-950 text-indigo-400 border border-indigo-700/50 flex items-center justify-center mx-auto shadow-md">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <div>
          <h3 className="text-2xl font-extrabold text-white">Your Decision</h3>
          <p className="text-sm font-medium text-cyan-300 mt-1">
            TC-AI does not make this decision for you.
          </p>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Our philosophy is strict: AI informs and explains, but final consent and agreement decisions remain 100% in your hands.
          </p>
        </div>

        {/* Action Choice Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          
          <button
            onClick={() => {
              setDecisionState('reviewing');
              if (onReviewMore) onReviewMore();
            }}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center space-x-2 ${
              decisionState === 'reviewing'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            <Eye className="w-4 h-4 text-cyan-400" />
            <span>I'll review more sections</span>
          </button>

          <button
            onClick={() => {
              setDecisionState('understood');
              if (onUnderstandPoints) onUnderstandPoints();
            }}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center space-x-2 ${
              decisionState === 'understood'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>I understand the important points</span>
          </button>

        </div>

        {decisionState === 'understood' && (
          <div className="p-3 bg-emerald-950/60 border border-emerald-800/60 rounded-xl text-xs text-emerald-300 flex items-center justify-center space-x-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Thank you for taking an informed decision! You are ready to review the original agreement.</span>
          </div>
        )}

        {decisionState === 'reviewing' && (
          <div className="p-3 bg-indigo-950/60 border border-indigo-800/60 rounded-xl text-xs text-indigo-300 flex items-center justify-center space-x-2 animate-fade-in">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span>Take all the time you need. You can use the Q&A section above to ask specific questions.</span>
          </div>
        )}

        <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-800">
          Notice: TC-AI will never automatically accept, sign, purchase, or consent on your behalf.
        </p>

      </div>
    </div>
  );
};
