import React from 'react';
import { HelpCircle, CheckCircle2 } from 'lucide-react';

interface QuestionsToConsiderProps {
  questions: string[];
}

export const QuestionsToConsider: React.FC<QuestionsToConsiderProps> = ({ questions }) => {
  const defaultQuestions = [
    "Does this service automatically renew after trial or billing cycle?",
    "Can I cancel easily through online settings?",
    "What specific user data is shared with third parties?",
    "How long is my data retained after account termination?",
    "Can the company use content or images I upload?",
    "Are disputes subject to mandatory individual arbitration?"
  ];

  const displayQuestions = questions && questions.length > 0 ? questions : defaultQuestions;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl mb-8">
      <div className="flex items-center space-x-3 border-b border-slate-800 pb-4 mb-6">
        <div className="p-2.5 rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-800/40">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-white">
            Before you decide, you may want to consider:
          </h3>
          <p className="text-xs text-slate-400">
            Suggested thoughtful questions to help guide your evaluation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {displayQuestions.map((question, idx) => (
          <div
            key={idx}
            className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl flex items-start space-x-3"
          >
            <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-200 leading-relaxed">{question}</p>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 italic mt-4 text-center">
        These questions are suggestions for your reflection, not instructions or legal directives.
      </p>
    </div>
  );
};
