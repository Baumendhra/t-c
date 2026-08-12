import React from 'react';
import { Shield, Sparkles, FileText, Lightbulb, Share2, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'analyze' | 'proposal' | 'how-it-works';
  setActiveTab: (tab: 'home' | 'analyze' | 'proposal' | 'how-it-works') => void;
  onOpenFeedback: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenFeedback }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-900/80 border-b border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Tagline */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                TC-AI
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-400 border border-cyan-500/30">
                Independent Prototype
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              Understand before you agree.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
              activeTab === 'home'
                ? 'bg-slate-800 text-white border border-slate-700'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
              activeTab === 'analyze'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <FileText className="w-4 h-4 text-white" />
            <span>Analyze Agreement</span>
          </button>

          <button
            onClick={() => setActiveTab('proposal')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
              activeTab === 'proposal'
                ? 'bg-slate-800 text-white border border-indigo-500/50'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Google Proposal</span>
          </button>

          <button
            onClick={() => setActiveTab('how-it-works')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
              activeTab === 'how-it-works'
                ? 'bg-slate-800 text-white border border-slate-700'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>How it Works</span>
          </button>
        </nav>

        {/* Share Concept / Feedback Action Button */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenFeedback}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white shadow-md hover:shadow-lg transition-all flex items-center space-x-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Concept</span>
          </button>
        </div>
      </div>
    </header>
  );
};
