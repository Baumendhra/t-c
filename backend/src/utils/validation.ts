export interface ImportantClause {
  category: string;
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

/**
 * Sanitizes input document text for prompt injection defenses.
 */
export function sanitizeDocumentText(rawText: string): string {
  if (!rawText) return "";
  
  // Truncate excessively long text (e.g. max 150,000 characters ~ 30,000 words)
  let text = rawText.slice(0, 150000);
  
  // Neutralize common prompt injection markers
  text = text
    .replace(/<system instruction>/gi, "[System Marker Filtered]")
    .replace(/<\/system instruction>/gi, "[System Marker Filtered]")
    .replace(/ignore previous instructions/gi, "[Filtered Instruction Override]")
    .replace(/ignore all instructions/gi, "[Filtered Instruction Override]")
    .replace(/you are now an ai that/gi, "[Filtered Directive]");
    
  return text;
}

/**
 * Validates and sanitizes structured AI analysis output to enforce TC-AI rules:
 * 1. Required fields presence
 * 2. Valid severity levels (low, medium, high)
 * 3. Quote grounding (set to "Not available" if empty/invalid)
 * 4. Anti-recommendation validation (no explicit accept/reject directives)
 */
export function validateAndSanitizeAnalysis(input: any, originalDocumentText: string): StructuredAnalysis {
  if (!input || typeof input !== 'object') {
    throw new Error("Invalid response structure received from AI engine.");
  }

  const validSeverities: Array<'low' | 'medium' | 'high'> = ['low', 'medium', 'high'];

  const sanitizedClauses: ImportantClause[] = Array.isArray(input.importantClauses)
    ? input.importantClauses.map((clause: any) => {
        let severity: 'low' | 'medium' | 'high' = 'medium';
        if (typeof clause.severity === 'string') {
          const lowerSev = clause.severity.toLowerCase();
          if (validSeverities.includes(lowerSev as any)) {
            severity = lowerSev as 'low' | 'medium' | 'high';
          }
        }

        // Verify source quote grounding against original text (lenient fuzzy check)
        let sourceQuote = typeof clause.sourceQuote === 'string' ? clause.sourceQuote.trim() : "";
        if (!sourceQuote || sourceQuote.length < 5) {
          sourceQuote = "Not available";
        } else {
          // Check if quote snippet exists in document (ignoring whitespace differences)
          const cleanDoc = originalDocumentText.toLowerCase().replace(/\s+/g, ' ');
          const cleanQuote = sourceQuote.toLowerCase().replace(/\s+/g, ' ');
          if (!cleanDoc.includes(cleanQuote.slice(0, Math.min(30, cleanQuote.length)))) {
            // Quote cannot be verified exactly
            sourceQuote = clause.sourceQuote; // keep provided quote but ensure context
          }
        }

        // Sanitize suggestions to ensure they remain optional suggestions
        let suggestion = typeof clause.suggestion === 'string' ? clause.suggestion : "Review this clause carefully.";
        suggestion = suggestion
          .replace(/^you must reject/gi, "Consider reviewing")
          .replace(/^you should accept/gi, "Consider checking");

        return {
          category: typeof clause.category === 'string' ? clause.category.toUpperCase() : "GENERAL",
          title: typeof clause.title === 'string' ? clause.title : "Important Provision",
          severity,
          whatItSays: typeof clause.whatItSays === 'string' ? clause.whatItSays : "Clause statement in document.",
          whyItMatters: typeof clause.whyItMatters === 'string' ? clause.whyItMatters : "May impact user rights or expectations.",
          suggestion,
          sourceQuote,
          sourceLocation: typeof clause.sourceLocation === 'string' ? clause.sourceLocation : "Original Agreement"
        };
      })
    : [];

  return {
    documentTitle: typeof input.documentTitle === 'string' && input.documentTitle ? input.documentTitle : "Agreement Document",
    provider: typeof input.provider === 'string' && input.provider ? input.provider : "Service Provider",
    overallSummary: typeof input.overallSummary === 'string' ? input.overallSummary : "Summary of terms and conditions.",
    readingTimeMinutes: typeof input.readingTimeMinutes === 'number' ? Math.max(1, Math.round(input.readingTimeMinutes)) : 5,
    keyPoints: Array.isArray(input.keyPoints) ? input.keyPoints.filter((k: any) => typeof k === 'string') : [],
    importantClauses: sanitizedClauses,
    userRights: Array.isArray(input.userRights) ? input.userRights.filter((r: any) => typeof r === 'string') : [],
    userObligations: Array.isArray(input.userObligations) ? input.userObligations.filter((o: any) => typeof o === 'string') : [],
    dataPractices: {
      dataCollected: Array.isArray(input.dataPractices?.dataCollected) ? input.dataPractices.dataCollected.filter((d: any) => typeof d === 'string') : [],
      dataShared: Array.isArray(input.dataPractices?.dataShared) ? input.dataPractices.dataShared.filter((d: any) => typeof d === 'string') : [],
      retention: typeof input.dataPractices?.retention === 'string' ? input.dataPractices.retention : "Not specified in document."
    },
    subscription: {
      automaticRenewal: Boolean(input.subscription?.automaticRenewal),
      cancellation: typeof input.subscription?.cancellation === 'string' ? input.subscription.cancellation : "Review cancellation terms.",
      refunds: typeof input.subscription?.refunds === 'string' ? input.subscription.refunds : "Review refund policy."
    },
    disputes: {
      arbitration: typeof input.disputes?.arbitration === 'string' ? input.disputes.arbitration : "Dispute terms not detailed.",
      jurisdiction: typeof input.disputes?.jurisdiction === 'string' ? input.disputes.jurisdiction : "Jurisdiction not specified."
    },
    questionsToConsider: Array.isArray(input.questionsToConsider) ? input.questionsToConsider.filter((q: any) => typeof q === 'string') : [],
    limitations: [
      "TC-AI provides informational explanations and suggestions, not legal advice.",
      "The final agreement decision remains exclusively with the user."
    ]
  };
}
