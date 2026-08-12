import React, { useState } from 'react';
import { AnalysisInput } from '../components/AnalysisInput';
import { LoadingState } from '../components/LoadingState';
import { QuickSummaryCard } from '../components/QuickSummaryCard';
import { ImportantClauses } from '../components/ImportantClauses';
import { SourceVerificationModal } from '../components/SourceVerificationModal';
import { QuestionsToConsider } from '../components/QuestionsToConsider';
import { AskTcAiChat } from '../components/AskTcAiChat';
import { DecisionArea } from '../components/DecisionArea';
import { PrivacyControls } from '../components/PrivacyControls';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { analyzeText, analyzePdfFile, fetchDemoAnalysis } from '../services/api';
import { StructuredAnalysis, ImportantClause } from '../types/analysis';
import { Shield, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export const AnalyzePage: React.FC = () => {
  const [analysisData, setAnalysisData] = useState<StructuredAnalysis | null>(null);
  const [originalText, setOriginalText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeSourceClause, setActiveSourceClause] = useState<ImportantClause | null>(null);

  const handleAnalyzeText = async (text: string, title?: string, company?: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const res = await analyzeText(text, title, company);
      setAnalysisData(res.data);
      setOriginalText(res.originalText);
    } catch (err: any) {
      setErrorMessage(err.message || "TC-AI couldn't complete the analysis. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeFile = async (file: File) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const res = await analyzePdfFile(file);
      setAnalysisData(res.data);
      setOriginalText(res.originalText);
    } catch (err: any) {
      setErrorMessage(err.message || "Could not parse document file. Please ensure it is a valid PDF or TXT file.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryDemo = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetchDemoAnalysis();
      setAnalysisData(res.data);
      setOriginalText(res.originalText);
    } catch (err: any) {
      setErrorMessage("Could not load NovaCloud demo agreement analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearAnalysis = () => {
    setAnalysisData(null);
    setOriginalText('');
    setErrorMessage(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Disclaimer Banner */}
      <DisclaimerBanner />

      {/* Input Section (Always available if no analysis or when user wants to analyze new text) */}
      {!analysisData && !isLoading && (
        <AnalysisInput
          onAnalyzeText={handleAnalyzeText}
          onAnalyzeFile={handleAnalyzeFile}
          onTryDemo={handleTryDemo}
          isLoading={isLoading}
        />
      )}

      {/* Error Message Display */}
      {errorMessage && (
        <div className="p-4 bg-rose-950/60 border border-rose-800/60 rounded-2xl text-xs text-rose-300 flex items-start space-x-3 max-w-4xl mx-auto">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="text-white font-semibold">Analysis Notice:</strong>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Loading Indicator */}
      {isLoading && <LoadingState />}

      {/* Active Analysis Dashboard */}
      {analysisData && !isLoading && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Top Banner Notice */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-blue-950 text-cyan-400 border border-cyan-800/40">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-white">TC-AI Analysis Dashboard</h1>
                <p className="text-xs text-cyan-300 font-semibold mt-0.5">
                  TC-AI is providing information and suggestions. You make the final decision.
                </p>
              </div>
            </div>

            <button
              onClick={handleClearAnalysis}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl border border-slate-700 transition-colors self-start sm:self-auto"
            >
              Analyze Another Document
            </button>
          </div>

          {/* Privacy Controls Bar */}
          <PrivacyControls onClear={handleClearAnalysis} />

          {/* Quick Summary Card */}
          <QuickSummaryCard analysis={analysisData} />

          {/* Important Clauses Cards */}
          <ImportantClauses
            clauses={analysisData.importantClauses}
            onOpenSourceModal={(clause) => setActiveSourceClause(clause)}
          />

          {/* Source Verification Modal */}
          <SourceVerificationModal
            clause={activeSourceClause}
            onClose={() => setActiveSourceClause(null)}
          />

          {/* Questions to Consider */}
          <QuestionsToConsider questions={analysisData.questionsToConsider} />

          {/* Ask TC-AI Chat Box */}
          <AskTcAiChat
            originalDocumentText={originalText}
            analysis={analysisData}
          />

          {/* Decision Area (Human Autonomy) */}
          <DecisionArea />

        </div>
      )}

    </div>
  );
};
