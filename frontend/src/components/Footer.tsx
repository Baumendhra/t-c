import React from 'react';
import { Shield, Lock, Cpu, Info } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'analyze' | 'proposal' | 'how-it-works') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Col 1 */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span className="text-white font-bold text-lg">TC-AI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Understand before you agree. AI-assisted decision support for Terms & Conditions and Privacy Policies.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-cyan-400 bg-cyan-950/50 border border-cyan-800/40 px-2.5 py-1 rounded-md w-fit">
              <Cpu className="w-3.5 h-3.5" />
              <span>Analysis powered by Gemini API</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Product Architecture</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('analyze')} className="hover:text-white transition-colors">
                  Agreement Analyzer
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('proposal')} className="hover:text-white transition-colors">
                  Google Product Concept Proposal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('how-it-works')} className="hover:text-white transition-colors">
                  Chrome Extension (Manifest V3)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Core Safety Principles</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center space-x-1.5 text-slate-300">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Auto-Consent Actions</span>
              </li>
              <li className="flex items-center space-x-1.5 text-slate-300">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Human Decision Autonomy</span>
              </li>
              <li className="flex items-center space-x-1.5 text-slate-300">
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>Transparent Source Grounding</span>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Disclaimer & Privacy</h4>
            <p className="text-[11px] leading-relaxed text-slate-400">
              TC-AI provides AI-generated explanations and suggestions, not legal advice. Always review the original agreement text and consult a qualified professional for legal questions.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TC-AI Prototype. Independent product concept.</p>
          <p className="mt-2 sm:mt-0">AI informs. You decide.</p>
        </div>
      </div>
    </footer>
  );
};
