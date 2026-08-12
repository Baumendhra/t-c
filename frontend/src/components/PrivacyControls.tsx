import React from 'react';
import { Trash2, RefreshCw, ShieldCheck } from 'lucide-react';

interface PrivacyControlsProps {
  onClear: () => void;
}

export const PrivacyControls: React.FC<PrivacyControlsProps> = ({ onClear }) => {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 text-xs">
      <div className="flex items-center space-x-2.5 text-slate-300">
        <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
        <span>
          <strong>Privacy First:</strong> Your document is analyzed in-memory and is not stored permanently.
        </span>
      </div>

      <div className="flex items-center space-x-3">
        <button
          onClick={onClear}
          className="px-3 py-1.5 bg-slate-800 hover:bg-rose-950/80 hover:text-rose-300 border border-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete Analysis</span>
        </button>

        <button
          onClick={onClear}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear Document</span>
        </button>
      </div>
    </div>
  );
};
