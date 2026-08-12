import React, { useState } from 'react';
import { Lightbulb, Share2, Mail, Shield, CheckCircle2, Cpu, Chrome, Smartphone, Layers, AlertCircle, Copy, ExternalLink } from 'lucide-react';
import { FeedbackModal } from '../components/FeedbackModal';
import { EmailInquiryModal } from '../components/EmailInquiryModal';

export const ProposalPage: React.FC = () => {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Deck Title */}
      <div className="text-center space-y-4 border-b border-slate-800 pb-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-700/50 text-amber-300 text-xs font-semibold">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <span>Product Concept Proposal</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          TC-AI — Understand Before You Agree
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          AI-assisted agreement understanding for the web
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Concept with Google</span>
          </button>

          <button
            onClick={() => setIsEmailOpen(true)}
            className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition-all flex items-center justify-center space-x-2"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Prepare Email Inquiry</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: EXECUTIVE SUMMARY */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">1</span>
          <span>Executive Summary</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Across the web, users encounter Terms & Conditions, Privacy Policies, subscription agreements, consent requests, and other important documents at moments when they must make a decision. These documents can be lengthy and difficult to understand, which can lead users to accept terms without understanding their practical implications.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          TC-AI is a concept for an AI-assisted agreement-understanding experience. Before a user makes an important decision, TC-AI can summarize the agreement, identify clauses that may deserve attention, explain those clauses in plain language, link every finding to the original text, and allow the user to ask questions about the original text.
        </p>
      </div>

      {/* SECTION 2: PROBLEM & USER PAIN POINT */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">2</span>
          <span>Problem & User Pain Point</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <strong className="text-white text-sm block">1. Length & Complexity</strong>
            <p>Average Terms of Service documents require 20–45 minutes of legal reading time. Most users click "Accept" blindly.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <strong className="text-white text-sm block">2. High Stakes & Hidden Trapdoors</strong>
            <p>Agreements frequently contain automatic annual renewal clauses, non-refundable fees, broad content licensing, and class-action waivers.</p>
          </div>
        </div>
      </div>

      {/* SECTION 3: PROPOSED SOLUTION & CORE PRINCIPLES */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">3</span>
          <span>Proposed Solution & Core Philosophy</span>
        </h2>
        
        <div className="p-4 bg-indigo-950/60 border border-indigo-800/50 rounded-xl text-center">
          <span className="text-base font-extrabold text-cyan-300">
            "AI informs. The user decides."
          </span>
          <p className="text-xs text-slate-300 mt-1">
            TC-AI would never automatically accept, reject, sign, subscribe, purchase, or consent on behalf of the user.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-cyan-300 font-bold block">Plain-English Explanations</strong>
            <p className="text-slate-400">Summarizes agreements into simple bullet points.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-emerald-300 font-bold block">Source Verification</strong>
            <p className="text-slate-400">Visually maps every interpretation back to original text quotes.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-amber-300 font-bold block">Prompt Injection Defense</strong>
            <p className="text-slate-400">Treats agreement text as untrusted data to avoid instructions inside terms.</p>
          </div>
        </div>
      </div>

      {/* SECTION 4: POTENTIAL GOOGLE INTEGRATION CONCEPTS */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">4</span>
          <span>Potential Google Integration Concepts</span>
        </h2>

        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-amber-300 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>Note: The following integration ideas represent conceptual possibilities, not existing Google features.</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
              <Cpu className="w-4 h-4" />
              <span>1. Gemini AI Integration</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Gemini could allow users to provide agreement documents or web URLs for instant structured analysis directly inside Gemini apps and web interfaces.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm">
              <Chrome className="w-4 h-4" />
              <span>2. Chrome Browser Integration</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              A browser-level experience (via Manifest V3 extension or native feature) allowing users to click "Analyze this page" when encountering subscription terms.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
              <Smartphone className="w-4 h-4" />
              <span>3. Android OS Consent Assistant</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              A future system assistant helping Android users understand app permission screens, EULAs, and in-app purchase terms before agreeing.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
              <Layers className="w-4 h-4" />
              <span>4. Google Workspace for Business</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Potentially useful for enterprise legal teams and businesses reviewing third-party vendor contracts in Google Drive and Docs.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 5: WHY GEMINI */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">5</span>
          <span>Why Gemini</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Gemini provides the AI reasoning and language understanding layer for the prototype. Its long context window capabilities and structured JSON output mode allow reliable extraction of complex legal provisions across lengthy agreements.
        </p>
        <p className="text-xs text-slate-400 italic">
          The prototype architecture remains modular so that the application can theoretically support other models later.
        </p>
      </div>

      {/* SECTION 6: PRODUCT DIFFERENTIATOR */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-4 shadow-xl">
        <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center">6</span>
          <span>Product Differentiator</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          The key differentiator is NOT simple paragraph summarization. Instead, it is <strong>Decision-Aware Agreement Understanding</strong> — focusing on the exact moment before a user makes a decision, with transparent source verification, grounded Q&A, and strict respect for human autonomy.
        </p>
      </div>

      {/* CTA SECTION */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
        <h3 className="text-2xl font-extrabold text-white">Interested in the concept?</h3>
        <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
          TC-AI is an independent prototype exploring how AI could help people better understand important agreements before making decisions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Concept with Google</span>
          </button>

          <button
            onClick={() => setIsEmailOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition-all flex items-center justify-center space-x-2"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Prepare Email Inquiry</span>
          </button>
        </div>
      </div>

      {/* Feedback & Email Modals */}
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
      <EmailInquiryModal isOpen={isEmailOpen} onClose={() => setIsEmailOpen(false)} />

    </div>
  );
};
