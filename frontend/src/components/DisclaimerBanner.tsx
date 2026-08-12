import React from 'react';
import { AlertCircle } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-8 flex items-start space-x-3 text-xs text-slate-400">
      <AlertCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
      <div className="leading-relaxed">
        <strong className="text-white font-semibold">Important Legal Notice: </strong>
        TC-AI provides AI-generated explanations and suggestions, not legal advice. Always review the official original agreement and seek professional advice for critical legal or financial decisions.
      </div>
    </div>
  );
};
