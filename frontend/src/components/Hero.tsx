import React from 'react';
import { Shield, Sparkles, ArrowRight, CheckCircle2, Play } from 'lucide-react';

interface HeroProps {
  onStartAnalyze: () => void;
  onTryDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartAnalyze, onTryDemo }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 bg-slate-900 border-b border-slate-800">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/10 to-cyan-500/10 blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Tagline Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-800/50 text-cyan-300 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Decision-Aware Agreement Understanding</span>
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Before you click <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">"I Agree"</span>, understand what you're agreeing to.
        </h1>

        {/* Supporting text */}
        <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          TC-AI uses Gemini AI to explain important clauses in complex Terms & Conditions, Privacy Policies, and subscription terms. It informs and suggests — <strong className="text-white font-semibold">you make the final decision.</strong>
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStartAnalyze}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 group"
          >
            <Shield className="w-5 h-5 text-cyan-300 group-hover:scale-110 transition-transform" />
            <span>Analyze an Agreement</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onTryDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-bold text-base transition-all flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span>Try NovaCloud Demo</span>
          </button>
        </div>

        {/* Core Principles Pill Indicators */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-xl flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white">Simple Language</h4>
              <p className="text-[11px] text-slate-400">Plain-English summaries</p>
            </div>
          </div>

          <div className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-xl flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white">Source Verification</h4>
              <p className="text-[11px] text-slate-400">Linked to exact original text</p>
            </div>
          </div>

          <div className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-xl flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white">Ask Questions</h4>
              <p className="text-[11px] text-slate-400">Grounded interactive Q&A</p>
            </div>
          </div>

          <div className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-xl flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white">Zero Auto-Consent</h4>
              <p className="text-[11px] text-slate-400">User retains total decision</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
