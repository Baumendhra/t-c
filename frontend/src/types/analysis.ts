export interface ImportantClause {
  category: 'DATA' | 'PRIVACY' | 'PAYMENT' | 'SUBSCRIPTION' | 'CANCELLATION' | 'CONTENT RIGHTS' | 'ARBITRATION' | 'ACCOUNT' | 'LIABILITY' | 'OTHER' | string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  whatItSays: string;
  whyItMatters: string;
  suggestion: string;
  sourceQuote: string;
  sourceLocation?: string;
}

export interface StructuredAnalysis {
  documentTitle: string;
  provider: string;
  overallSummary: string;
  readingTimeMinutes: number;
  keyPoints: string[];
  importantClauses: ImportantClause[];
  userRights: string[];
  userObligations: string[];
  dataPractices: {
    dataCollected: string[];
    dataShared: string[];
    retention: string;
  };
  subscription: {
    automaticRenewal: boolean;
    cancellation: string;
    refunds: string;
  };
  disputes: {
    arbitration: string;
    jurisdiction: string;
  };
  questionsToConsider: string[];
  limitations: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  sourceQuote?: string;
  suggestion?: string;
  timestamp: string;
}
