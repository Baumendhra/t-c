import React from 'react';
import { Sparkles, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { StructuredAnalysis } from '../types/analysis';

interface QuickSummaryCardProps {
  analysis: StructuredAnalysis;
}

export const QuickSummaryCard: React.FC<QuickSummaryCardProps> = ({ analysis }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl mb-8">
      
      {/* Top Meta info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-950 text-cyan-300 border border-cyan-800/40 text-[11px] font-semibold uppercase tracking-wider">
              Plain-Language Overview
            </span>
            <span className="text-xs text-slate-400">Analysis Date: {new Date().toLocaleDateString()}</span>
          </div>

          <h2 className="text-2xl font-extrabold text-white mt-2">
            {analysis.documentTitle || "Agreement Summary"}
          </h2>

          <div className="flex items-center space-x-4 mt-1 text-xs text-slate-400">
            <span className="flex items-center space-x-1">
              <Building2 className="w-3.5 h-3.5 text-slate-500" />
              <span>Provider: <strong className="text-slate-200 font-semibold">{analysis.provider}</strong></span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>Est. Read Time: <strong className="text-slate-200 font-semibold">{analysis.readingTimeMinutes} mins</strong></span>
            </span>
          </div>
        </div>
      </div>

      {/* Overview Paragraph */}
      <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 sm:p-5 mb-6">
        <p className="text-sm text-slate-200 leading-relaxed font-sans">
          {analysis.overallSummary}
        </p>
      </div>

      {/* In simple language key bullet points */}
      <div>
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>In simple language (Key takeaways)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {analysis.keyPoints.map((point, index) => (
            <div
              key={index}
              className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-xl flex items-start space-x-3 hover:border-slate-700 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-200 leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
