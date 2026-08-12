import React from 'react';
import { Hero } from '../components/Hero';
import { Shield, Sparkles, AlertCircle, FileText, CheckCircle2, Lock, ArrowRight, HelpCircle } from 'lucide-react';

interface HomePageProps {
  onStartAnalyze: () => void;
  onTryDemo: () => void;
  onNavigateProposal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartAnalyze,
  onTryDemo,
  onNavigateProposal
}) => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <Hero onStartAnalyze={onStartAnalyze} onTryDemo={onTryDemo} />

      {/* SECTION 1: THE PROBLEM VS THE SOLUTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Problem Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
            <div className="p-3 bg-rose-950/60 border border-rose-800/40 text-rose-400 rounded-xl w-fit">
              <AlertCircle className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-extrabold text-white">The Problem</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Every day, millions of people click "I Agree", "Subscribe", or "Accept Terms" without reading or understanding dense legal documents.
            </p>
            
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>Documents are tens of pages long with legal jargon.</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>Hidden automatic subscription renewals and billing traps.</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>Broad content licensing and mandatory arbitration clauses.</span>
              </li>
            </ul>
          </div>

          {/* Solution Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
            <div className="p-3 bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 rounded-xl w-fit">
              <Sparkles className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-extrabold text-white">The TC-AI Solution</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              TC-AI leverages Google Gemini to translate complex agreements into simple language summaries, highlight key obligations, and verify source text.
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Plain-language summaries in 3-7 concise points.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Source verification mapping interpretations to exact text.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Interactive grounded Q&A box for custom questions.</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* SECTION 2: THE CORE PRINCIPLE */}
      <section className="bg-slate-950 border-y border-slate-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/50 text-xs font-semibold">
            <Shield className="w-4 h-4 text-indigo-400" />
            <span>Product Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            "AI informs. Humans decide."
          </h2>

          <p className="text-base text-slate-300 leading-relaxed">
            TC-AI is built on a non-negotiable principle: <strong>It never decides for you.</strong> The tool highlights key clauses, explains practical impacts, and suggests questions to consider — while preserving 100% of the final decision with you.
          </p>

          <div className="pt-4 flex justify-center">
            <button
              onClick={onNavigateProposal}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-all flex items-center space-x-2"
            >
              <span>Read the Google Product Concept Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS (5 STEPS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How TC-AI Works</h2>
          <p className="text-xs text-slate-400 mt-2">
            Five simple steps to agreement understanding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { num: '1', title: 'Find Agreement', desc: 'Paste text, upload PDF, or scan webpage with Chrome extension.' },
            { num: '2', title: 'Analyze', desc: 'Gemini structures terms, data practices, and subscription rules.' },
            { num: '3', title: 'Review Clauses', desc: 'Read plain-language breakdowns labeled by review priority.' },
            { num: '4', title: 'Ask Questions', desc: 'Ask specific questions grounded strictly in agreement facts.' },
            { num: '5', title: 'Your Decision', desc: 'Review the facts and make your own informed decision.' }
          ].map((step, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative">
              <span className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                {step.num}
              </span>
              <h4 className="text-sm font-bold text-white pt-1">{step.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: WHY THIS MATTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
          
          <div className="max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/40 text-xs font-semibold uppercase tracking-wider">
              Why Agreement Understanding Matters
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Agreements carry long-term financial, privacy, and legal implications.
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              Standard agreements frequently include provisions that impact your daily usage, including:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200 pt-2">
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                • <strong>Automatic Renewals:</strong> Converting free trials into annual recurring credit card charges.
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                • <strong>Data Sharing:</strong> Brokering file metadata and interaction metrics to advertising partners.
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                • <strong>Content Licensing:</strong> Granting rights to train machine learning models on user files.
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                • <strong>Arbitration:</strong> Waiving rights to join class action lawsuits or public court trials.
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onStartAnalyze}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
              >
                Analyze an Agreement Now
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
