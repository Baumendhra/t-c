import React, { useState } from 'react';
import { X, Mail, Copy, Check, Info } from 'lucide-react';

interface EmailInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmailInquiryModal: React.FC<EmailInquiryModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const emailDraftText = `Subject: Product Concept Proposal: TC-AI — AI-Assisted Agreement Understanding

Dear Product Team,

I am writing to share a product concept and working prototype called TC-AI (Understand before you agree).

TC-AI is designed to address a fundamental user challenge on the web: users frequently consent to Terms & Conditions, Privacy Policies, and subscription terms without understanding the practical implications.

KEY HIGHLIGHTS:
1. Decision-Aware AI: Summarizes agreements, highlights important clauses, and ground claims in original source quotes.
2. Core Principle: "AI informs. The user decides." TC-AI never auto-accepts or performs consent actions on behalf of the user.
3. Modular Gemini Architecture: Powered by Google Gemini API with Manifest V3 Chrome Extension support.

The complete prototype proposal and technical architecture are available for review.

Sincerely,
TC-AI Concept Creator`;

  const handleCopy = () => {
    navigator.clipboard.writeText(emailDraftText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-700/50">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">Prepare a Professional Inquiry</h3>
              <p className="text-xs text-slate-400">Email Draft Template for Product Outreach</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3.5 bg-indigo-950/40 border border-indigo-800/40 rounded-xl text-xs text-slate-300 flex items-start space-x-2.5">
          <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Manual Dispatch Only:</strong> TC-AI does not automatically send emails or harvest contact details. You can copy this professional draft to send via your email client when appropriate.
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
            Draft Email Content
          </label>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
            {emailDraftText}
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <span className="text-[11px] text-slate-500">No automated emails dispatched.</span>
          <button
            onClick={handleCopy}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Draft Copied!' : 'Copy Email Draft'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
