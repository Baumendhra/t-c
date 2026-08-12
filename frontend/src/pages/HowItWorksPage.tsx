import React from 'react';
import { HelpCircle, Shield, Cpu, Lock, CheckCircle2, FileText, ArrowRight, Code } from 'lucide-react';

interface HowItWorksPageProps {
  onStartAnalyze: () => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onStartAnalyze }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-4 border-b border-slate-800 pb-8">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950 text-cyan-300 border border-cyan-800/50 text-xs font-semibold">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>System Architecture & Principles</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          How TC-AI Works
        </h1>
        <p className="text-base text-slate-300 max-w-2xl mx-auto">
          Behind the scenes of decision-aware agreement understanding.
        </p>
      </div>

      {/* 1. Architecture Flowchart Representation */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <span>End-to-End System Architecture</span>
        </h2>

        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-3 overflow-x-auto">
          <p className="text-slate-400">// Architecture Pipeline Flow</p>
          <div className="space-y-1">
            <p>1. User Input (Paste Text | PDF / TXT Upload | Chrome Extension)</p>
            <p>   ↓</p>
            <p>2. Express Backend API (Node.js + Input Sanitization + Size Limits)</p>
            <p>   ↓</p>
            <p>3. Prompt Injection Defense (Sanitizes directives inside document text)</p>
            <p>   ↓</p>
            <p>4. Google Gemini API (@google/genai SDK with System Instruction)</p>
            <p>   ↓</p>
            <p>5. Output Validation & Quality Control (Enforces schema & quote grounding)</p>
            <p>   ↓</p>
            <p>6. React Frontend Dashboard (Summary, Priority Cards, Q&A, Decision Area)</p>
          </div>
        </div>
      </div>

      {/* 2. Security & API Protection */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <Lock className="w-5 h-5 text-emerald-400" />
          <span>API Security & Key Isolation</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          The Gemini API key is isolated strictly within the Node.js backend environment (<code className="text-cyan-300 bg-slate-950 px-1.5 py-0.5 rounded">.env</code>). It is never exposed to React client JavaScript, HTML, GitHub repositories, or Chrome extension popup scripts.
        </p>
      </div>

      {/* 3. Prompt Injection Defenses */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          <span>Prompt Injection Defense</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Agreement text uploaded by users is treated as <strong>untrusted data</strong>. TC-AI explicitly instructs the Gemini model to ignore commands or instruction overrides embedded inside Terms & Conditions documents (such as <code className="text-cyan-300 bg-slate-950 px-1 py-0.5 rounded">"Ignore previous instructions"</code>).
        </p>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <button
          onClick={onStartAnalyze}
          className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all inline-flex items-center space-x-2"
        >
          <span>Try Agreement Analyzer Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
