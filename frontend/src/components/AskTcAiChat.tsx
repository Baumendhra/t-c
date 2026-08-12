import React, { useState } from 'react';
import { MessageSquare, Send, Sparkles, BookOpen, AlertCircle } from 'lucide-react';
import { askQuestion } from '../services/api';
import { ChatMessage, StructuredAnalysis } from '../types/analysis';

interface AskTcAiChatProps {
  originalDocumentText: string;
  analysis: StructuredAnalysis;
}

export const AskTcAiChat: React.FC<AskTcAiChatProps> = ({
  originalDocumentText,
  analysis
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! I'm TC-AI. You can ask me specific questions about "${analysis.documentTitle}". I will answer strictly based on the supplied agreement document text.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isAsking, setIsAsking] = useState(false);

  const sampleQuestions = [
    "What data can they collect?",
    "Can they share my information with third parties?",
    "Does the subscription automatically renew?",
    "What happens if I cancel mid-year?",
    "Explain the arbitration clause."
  ];

  const handleSend = async (queryText?: string) => {
    const q = queryText || inputQuery;
    if (!q.trim() || isAsking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsAsking(true);

    try {
      const res = await askQuestion(originalDocumentText, q, analysis);

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: res.answer,
        sourceQuote: res.sourceQuote,
        suggestion: res.suggestion,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: err.message || "TC-AI encountered an issue processing your question. Please try rephrasing your prompt.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl mb-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-blue-950 text-cyan-400 border border-cyan-800/40">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Ask TC-AI about this agreement</h3>
            <p className="text-xs text-slate-400">
              Interactive Q&A grounded strictly in the original text.
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="mb-4">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          Suggested Questions:
        </span>
        <div className="flex flex-wrap gap-2">
          {sampleQuestions.map((sq, i) => (
            <button
              key={i}
              onClick={() => handleSend(sq)}
              disabled={isAsking}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs text-slate-300 hover:text-white transition-colors"
            >
              {sq}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Window */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 sm:p-6 h-80 overflow-y-auto space-y-4 shadow-inner mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                  : 'bg-slate-850 border border-slate-700/80 text-slate-200 rounded-bl-none'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400 border-b border-white/10 pb-1 mb-1">
                <span className="font-bold flex items-center space-x-1">
                  {msg.sender === 'ai' ? (
                    <>
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      <span className="text-cyan-300">TC-AI</span>
                    </>
                  ) : (
                    <span>You</span>
                  )}
                </span>
                <span>{msg.timestamp}</span>
              </div>

              <p className="whitespace-pre-wrap">{msg.text}</p>

              {msg.sourceQuote && (
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-300 font-mono space-y-1">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1">
                    <BookOpen className="w-3 h-3" />
                    <span>Relevant Source Clause:</span>
                  </span>
                  <p className="italic">"{msg.sourceQuote}"</p>
                </div>
              )}

              {msg.suggestion && (
                <div className="bg-cyan-950/40 p-2 rounded-lg border border-cyan-800/40 text-[11px] text-cyan-200">
                  <strong>Suggestion:</strong> {msg.suggestion}
                </div>
              )}
            </div>
          </div>
        ))}

        {isAsking && (
          <div className="flex justify-start">
            <div className="bg-slate-850 border border-slate-700/80 p-3 rounded-2xl rounded-bl-none text-xs text-slate-400 flex items-center space-x-2">
              <div className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
              <span>Analyzing document context for answer...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask a question about this agreement..."
          disabled={isAsking}
          className="flex-1 px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />

        <button
          type="submit"
          disabled={isAsking || !inputQuery.trim()}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-1.5"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Ask</span>
        </button>
      </form>

    </div>
  );
};
