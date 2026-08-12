import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, CheckCircle2 } from 'lucide-react';

export const LoadingState: React.FC = () => {
  const steps = [
    "Reading the agreement...",
    "Identifying important clauses...",
    "Checking the analysis against original text...",
    "Preparing your summary..."
  ];

  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1400);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 max-w-xl mx-auto my-12 text-center shadow-2xl relative overflow-hidden">
      
      {/* Subtle Glow backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 space-y-6">
        
        {/* Animated Shield Icon */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 p-0.5 shadow-xl shadow-blue-500/20 mx-auto animate-pulse">
          <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
            <Shield className="w-8 h-8 text-cyan-400" />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white flex items-center justify-center space-x-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span>TC-AI Engine Analyzing...</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Gemini is grounding factual claims against the original document text.
          </p>
        </div>

        {/* Step Progress Checklist */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 text-left space-y-3 max-w-md mx-auto">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div key={idx} className="flex items-center space-x-3 text-xs">
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                ) : isCurrent ? (
                  <div className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin flex-shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-700 flex-shrink-0" />
                )}

                <span
                  className={
                    isCompleted
                      ? 'text-slate-300 font-medium'
                      : isCurrent
                      ? 'text-cyan-300 font-semibold'
                      : 'text-slate-500'
                  }
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-500 italic">
          TC-AI informs and suggests. Final agreement decisions remain with you.
        </p>

      </div>
    </div>
  );
};
