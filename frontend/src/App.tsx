import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AnalyzePage } from './pages/AnalyzePage';
import { ProposalPage } from './pages/ProposalPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { FeedbackModal } from './components/FeedbackModal';

export function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'analyze' | 'proposal' | 'how-it-works'>('home');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const handleTryDemoFromHome = () => {
    setActiveTab('analyze');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomePage
            onStartAnalyze={() => setActiveTab('analyze')}
            onTryDemo={handleTryDemoFromHome}
            onNavigateProposal={() => setActiveTab('proposal')}
          />
        )}

        {activeTab === 'analyze' && <AnalyzePage />}

        {activeTab === 'proposal' && <ProposalPage />}

        {activeTab === 'how-it-works' && (
          <HowItWorksPage onStartAnalyze={() => setActiveTab('analyze')} />
        )}
      </main>

      {/* Global Feedback Modal */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}

export default App;
