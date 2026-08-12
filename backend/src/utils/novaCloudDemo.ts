export const NOVA_CLOUD_AGREEMENT_TEXT = `NOVACLOUD SERVICES AGREEMENT & TERMS OF SERVICE
Last Updated: January 15, 2026

Welcome to NovaCloud! Please read these Terms of Service ("Agreement") carefully before using the NovaCloud Cloud Storage, Synchronization, and Productivity Suite ("Services") operated by NovaCloud Technologies Inc. ("NovaCloud", "we", "us", or "our").

1. ACCEPTANCE AND MANDATORY ARBITRATION
By clicking "I Agree", registering an account, or accessing the Services, you agree to be bound by these terms. NOTICE: SECTION 12 CONTAINS A BINDING ARBITRATION CLAUSE AND CLASS ACTION WAIVER. IT AFFECTS YOUR LEGAL RIGHTS ABOUT HOW TO RESOLVE DISPUTES.

2. AUTOMATIC SUBSCRIPTION RENEWAL & BILLING
Your NovaCloud subscription starts with a 14-day promotional period. Unless cancelled at least 48 hours prior to the end of the trial, your account will automatically convert into an annual recurring plan billed at $119.88 per year. SUBSCRIPTIONS RENEW AUTOMATICALLY AT THE THEN-CURRENT RATE UNLESS CANCELLED THROUGH ACCOUNT SETTINGS AT LEAST 5 DAYS PRIOR TO THE RENEWAL DATE.

3. REFUND POLICY AND CANCELLATION RESTRICTIONS
All subscription payments, renewal fees, and add-on purchases are non-refundable. Partial month or mid-year cancellations will not receive pro-rated refunds. Upon cancellation, access continues until the end of the current paid billing cycle.

4. USER CONTENT LICENSE & INTELLECTUAL PROPERTY
You retain ownership of all documents, images, and data uploaded to NovaCloud ("User Content"). However, by uploading content, you grant NovaCloud a worldwide, non-exclusive, royalty-free, transferable, sublicensable license to host, store, index, scan, reproduce, adapt, and distribute your User Content solely for the purpose of operating, improving, training machine learning models, and delivering NovaCloud features.

5. DATA COLLECTION & THIRD-PARTY SHARING
NovaCloud collects device metrics, IP addresses, browser tokens, file metadata, and user interaction analytics. We may share anonymized, aggregated demographic data and metadata with third-party advertising, analytics, and infrastructure partners. Personal data may be transferred to affiliates across international boundaries for processing.

6. DATA RETENTION AND ACCOUNT TERMINATION
We reserve the right to suspend or terminate your account immediately without prior notice if we reasonably suspect a violation of these Terms or system abuse. In the event of account termination or non-payment, NovaCloud will retain your files for 30 days, after which all stored data will be permanently deleted from our servers without recovery capability.

7. LIMITATION OF LIABILITY
TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, NOVACLOUD SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUE, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES. IN NO EVENT SHALL NOVACLOUD'S AGGREGATE LIABILITY EXCEED THE GREATER OF ONE HUNDRED US DOLLARS ($100) OR THE AMOUNT YOU PAID NOVACLOUD IN THE PAST TWELVE MONTHS.

8. MODIFICATIONS TO TERMS
NovaCloud reserves the right to modify these Terms at any time. We will provide notification by posting updated terms on our web site. Continued use of the Service following effective date of modifications constitutes acceptance of the new terms.
`;

export const NOVA_CLOUD_ANALYSIS_MOCK = {
  documentTitle: "NovaCloud Services Agreement & Terms of Service",
  provider: "NovaCloud Technologies Inc.",
  overallSummary: "This is a cloud storage and productivity service agreement. Key provisions include automatic annual renewal after a 14-day trial, strict non-refundable billing, a broad license granting NovaCloud rights to scan uploaded content for machine learning model training, third-party metadata sharing, mandatory arbitration with class action waiver, and account data deletion 30 days post-termination.",
  readingTimeMinutes: 6,
  keyPoints: [
    "Subscription automatically converts to a $119.88/year plan after a 14-day trial unless cancelled 48 hours prior.",
    "All subscription payments and renewals are strictly non-refundable.",
    "NovaCloud receives a worldwide license to scan and use uploaded user content to train machine learning models.",
    "Disputes must be settled via binding individual arbitration instead of court, waiving class action rights.",
    "Files are permanently deleted 30 days after account termination or non-payment."
  ],
  importantClauses: [
    {
      category: "SUBSCRIPTION",
      title: "Automatic Annual Renewal after Trial",
      severity: "high",
      whatItSays: "The 14-day promotional period automatically converts to an annual recurring plan billed at $119.88/year unless cancelled at least 48 hours before trial ends. Subsequent renewals require 5 days cancellation notice.",
      whyItMatters: "If you forget to cancel 48 hours before the 14-day trial ends, you will be automatically charged $119.88 for a full year.",
      suggestion: "Set a calendar reminder for Day 12 of your trial to evaluate if you want to stay subscribed.",
      sourceQuote: "Unless cancelled at least 48 hours prior to the end of the trial, your account will automatically convert into an annual recurring plan billed at $119.88 per year.",
      sourceLocation: "Section 2: Automatic Subscription Renewal & Billing"
    },
    {
      category: "CONTENT RIGHTS",
      title: "Broad License to User Content & Machine Learning Training",
      severity: "high",
      whatItSays: "By uploading files, you grant NovaCloud a worldwide, transferable, sublicensable license to scan, index, reproduce, and use your files to train machine learning models.",
      whyItMatters: "Your private documents and uploaded images could be analyzed and processed by internal AI and machine learning engines.",
      suggestion: "Consider reviewing what sensitive or confidential documents you upload to NovaCloud.",
      sourceQuote: "...grant NovaCloud a worldwide, non-exclusive, royalty-free... license to host, store, index, scan, reproduce, adapt, and distribute your User Content solely for the purpose of operating, improving, training machine learning models...",
      sourceLocation: "Section 4: User Content License & Intellectual Property"
    },
    {
      category: "CANCELLATION",
      title: "Strict No-Refund Policy",
      severity: "medium",
      whatItSays: "All subscription payments, renewals, and add-on purchases are non-refundable. Partial-year cancellations do not receive pro-rated refunds.",
      whyItMatters: "Once billed, you cannot request a partial refund if you stop using the service halfway through the year.",
      suggestion: "Verify subscription terms before completing payment since funds cannot be refunded.",
      sourceQuote: "All subscription payments, renewal fees, and add-on purchases are non-refundable. Partial month or mid-year cancellations will not receive pro-rated refunds.",
      sourceLocation: "Section 3: Refund Policy and Cancellation Restrictions"
    },
    {
      category: "ARBITRATION",
      title: "Mandatory Binding Arbitration & Class Action Waiver",
      severity: "high",
      whatItSays: "Disputes must be settled by individual binding arbitration. Users waive the right to participate in class action lawsuits or jury trials.",
      whyItMatters: "You give up your right to sue in public court or join collective legal actions against NovaCloud.",
      suggestion: "Review your options regarding dispute resolution rights.",
      sourceQuote: "SECTION 12 CONTAINS A BINDING ARBITRATION CLAUSE AND CLASS ACTION WAIVER. IT AFFECTS YOUR LEGAL RIGHTS ABOUT HOW TO RESOLVE DISPUTES.",
      sourceLocation: "Section 1: Acceptance and Mandatory Arbitration"
    },
    {
      category: "ACCOUNT",
      title: "Data Deletion 30 Days After Termination",
      severity: "medium",
      whatItSays: "If an account is terminated or lapses due to non-payment, stored files will be permanently deleted after 30 days without recovery options.",
      whyItMatters: "You have a limited 30-day window to export your data if your account lapses or is suspended.",
      suggestion: "Maintain secondary local backups of critical files outside the NovaCloud platform.",
      sourceQuote: "In the event of account termination or non-payment, NovaCloud will retain your files for 30 days, after which all stored data will be permanently deleted from our servers...",
      sourceLocation: "Section 6: Data Retention and Account Termination"
    }
  ],
  userRights: [
    "Retain ownership of original content uploaded to the service.",
    "Access stored files until the end of the paid billing cycle upon cancellation.",
    "30-day grace period to retrieve files post-account termination."
  ],
  userObligations: [
    "Cancel trial at least 48 hours prior to avoid $119.88 annual charge.",
    "Cancel subscription at least 5 days prior to annual renewal date.",
    "Provide accurate registration details and maintain account security."
  ],
  dataPractices: {
    dataCollected: [
      "Device metrics, IP addresses, and browser tokens",
      "File metadata and system interaction analytics",
      "User profile details"
    ],
    dataShared: [
      "Anonymized aggregated demographic data and metadata with third-party ad/analytics partners",
      "International data transfers to corporate affiliates"
    ],
    retention: "Active during account lifecycle; 30-day retention window post-termination before permanent unrecoverable deletion."
  },
  subscription: {
    automaticRenewal: true,
    cancellation: "Through account settings at least 48h before trial ends or 5 days before annual renewal.",
    refunds: "No refunds under any circumstances; mid-year cancellations remain active until billing period ends."
  },
  disputes: {
    arbitration: "Mandatory individual binding arbitration",
    jurisdiction: "Specified in formal terms (waiver of class action & jury trial rights)"
  },
  questionsToConsider: [
    "Am I willing to have my uploaded documents scanned to train machine learning models?",
    "Will I remember to evaluate this service before the 14-day trial auto-renews at $119.88?",
    "Do I have external backups in case my account lapses and data is deleted after 30 days?",
    "Am I comfortable waiving rights to jury trials or class action claims?"
  ],
  limitations: [
    "This analysis is based solely on the supplied NovaCloud document text.",
    "TC-AI provides informational explanations and suggestions, not legal advice."
  ]
};
