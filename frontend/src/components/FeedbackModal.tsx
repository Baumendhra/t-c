import React, { useState } from 'react';
import { X, Share2, Copy, ExternalLink, Check, Info, ShieldAlert } from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const conciseFeedbackText = `Subject: Feature Suggestion: TC-AI — AI-assisted Terms & Conditions understanding

Hi Google Product Team,

I'd like to share a feature concept called TC-AI (Understand before you agree).

PROBLEM: Users routinely accept complex Terms & Conditions, Privacy Policies, and subscription terms without understanding what they are agreeing to.

PROPOSED SOLUTION: An AI-assisted decision support feature integrated into Gemini, Chrome, or Android that analyzes agreements, summarizes key obligations, highlights important clauses, links findings to source text, and lets the user ask questions.

CORE PRINCIPLE: "AI informs. The user decides." TC-AI would never auto-accept, reject, sign, or decide on behalf of the user.

Potential Integration: Gemini, Chrome Manifest V3, and Android consent screens.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(conciseFeedbackText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenGoogleFeedback = () => {
    handleCopy();
    window.open('https://gemini.google.com', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">Share Concept with Google</h3>
              <p className="text-xs text-slate-400">Official Google Feedback Submission Assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informational Warning Box */}
        <div className="p-3.5 bg-blue-950/50 border border-blue-800/60 rounded-xl text-xs text-slate-300 flex items-start space-x-2.5">
          <Info className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-white font-semibold">How this works: </strong>
            This assistant prepares a concise feedback snippet and links to Google's official feedback channel. <strong className="text-cyan-300">TC-AI does NOT automatically submit anything.</strong> You retain complete control to review and submit manually.
          </div>
        </div>

        {/* Generated Feedback Box */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Generated Feedback Snippet (Ready for Google Feedback)
            </label>
            {copied && (
              <span className="text-xs font-semibold text-emerald-400 flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Copied to Clipboard!</span>
              </span>
            )}
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
            {conciseFeedbackText}
          </div>
        </div>

        {/* Expectation Warning Notice */}
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-slate-400">
          <strong className="text-slate-300">Please Note: </strong>
          Google's official feedback channels are used to collect user feedback and feature requests. A direct response, partnership, or implementation is not guaranteed.
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center space-x-2 border border-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Proposal Text'}</span>
          </button>

          <button
            onClick={handleOpenGoogleFeedback}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <span>Open Google Feedback</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
