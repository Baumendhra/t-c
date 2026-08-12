// TC-AI Two-Stage Precision Detection Engine & Search Protection

const EXPLICIT_CONSENT_SENTENCES = [
  'i agree to',
  'i accept the',
  'by creating an account',
  'by signing up',
  'by registering',
  'by continuing',
  'by clicking create account',
  'by clicking register',
  'agree to the terms',
  'agree to terms',
  'accept the terms',
  'terms of sale',
  'subscription terms'
];

const SEARCH_ENGINE_PATTERNS = [
  'google.com/search',
  'bing.com/search',
  'duckduckgo.com',
  'search.yahoo.com',
  'search.brave.com',
  'amazon.com/s',
  'ebay.com/sch',
  'youtube.com/results',
  'baidu.com/s'
];

const NON_AGREEMENT_CHECKBOX_KEYWORDS = [
  'remember me',
  'keep me signed in',
  'keep me logged in',
  'marketing email',
  'promotional email',
  'newsletter',
  'special offers',
  'remember password',
  'save credentials',
  'subscribe to newsletter'
];

const AGREEMENT_CHECKBOX_KEYWORDS = [
  'terms',
  'conditions',
  'privacy',
  'agreement',
  'policy',
  'consent',
  'subscription terms',
  'terms of sale',
  'eula'
];

const ACTION_BUTTON_KEYWORDS = [
  'register',
  'sign up',
  'create account',
  'create an account',
  'start trial',
  'start free trial',
  'subscribe',
  'checkout',
  'place order',
  'complete purchase',
  'complete order',
  'accept & continue',
  'agree & continue'
];

/**
 * Checks if the current webpage is a search engine results page or search query
 */
function isSearchEnginePage() {
  const href = window.location.href.toLowerCase();
  const searchMatch = SEARCH_ENGINE_PATTERNS.some(pattern => href.includes(pattern));
  if (searchMatch) return true;

  // Check URL parameters for search queries
  const params = new URLSearchParams(window.location.search);
  if (params.has('q') || params.has('query') || params.has('k') || params.has('search_query')) {
    // Check if DOM contains search result card containers
    const searchCards = document.querySelectorAll('.g, .b_algo, .result, .search-result, #search, .search-results');
    if (searchCards.length > 0) return true;
  }

  return false;
}

/**
 * Checks if an element is inside a search snippet or search card container
 */
function isInsideSearchSnippet(el) {
  if (!el) return false;
  const closestSearchCard = el.closest('.g, .b_algo, .result, .search-result, #search, .search-results, footer, nav');
  return Boolean(closestSearchCard);
}

/**
 * Checks DOM proximity: Verifies agreement element and action element share the same form/card
 */
function checkDomProximity(agreementEl, actionEl) {
  if (!agreementEl || !actionEl) return false;
  
  // Same form check
  const form1 = agreementEl.closest('form, .signup-form, .register-form, .checkout-form, .modal, .dialog');
  const form2 = actionEl.closest('form, .signup-form, .register-form, .checkout-form, .modal, .dialog');
  if (form1 && form2 && form1 === form2) return true;

  // Ancestor container check (within 4 levels)
  let parent = agreementEl.parentElement;
  let depth = 0;
  while (parent && depth < 5) {
    if (parent.contains(actionEl)) return true;
    parent = parent.parentElement;
    depth++;
  }

  return false;
}

/**
 * Main Two-Stage Detection Evaluator
 */
function evaluateAgreementDecisionContext() {
  const agreementSignals = [];
  const decisionSignals = [];
  let agreementScore = 0;
  let decisionScore = 0;
  let detectedCheckbox = null;
  let primaryAgreementEl = null;
  let primaryActionEl = null;

  // 1. Search Engine Protection (Immediate Exit if search results page)
  const onSearchEngine = isSearchEnginePage();
  const pageContext = onSearchEngine ? 'SEARCH_RESULTS' : 'GENERAL';

  if (onSearchEngine) {
    logDetectionDebug({
      pageContext: 'SEARCH_RESULTS',
      agreementSignals: ['Search page detected'],
      decisionSignals: [],
      agreementDecisionContext: false,
      finalDecision: 'DO NOT SHOW',
      reason: 'Generic search result pages do not represent an actionable agreement decision.'
    });

    return {
      pageContext: 'SEARCH_RESULTS',
      shouldShow: false,
      agreementScore: 0,
      decisionScore: 0,
      detectedCheckbox: null,
      agreementLinks: []
    };
  }

  // 2. STAGE 1 — Agreement Evidence Analysis
  // Checkbox analysis
  const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"]'));
  for (const cb of checkboxes) {
    const parentText = (cb.parentElement ? cb.parentElement.innerText || cb.parentElement.textContent : '').toLowerCase();
    
    // Check if it's explicitly a non-agreement checkbox (remember me, newsletter)
    const isNonAgreement = NON_AGREEMENT_CHECKBOX_KEYWORDS.some(kw => parentText.includes(kw));
    if (isNonAgreement) continue;

    // Check if it has explicit consent / agreement keywords
    const isAgreement = AGREEMENT_CHECKBOX_KEYWORDS.some(kw => parentText.includes(kw));
    if (isAgreement) {
      agreementScore += 60;
      detectedCheckbox = cb;
      primaryAgreementEl = cb;
      agreementSignals.push(`Agreement checkbox explicitly associated with terms: "${parentText.slice(0, 40)}..."`);
      break;
    }
  }

  // Explicit consent sentences in DOM
  if (agreementScore < 60) {
    const textNodes = Array.from(document.querySelectorAll('p, label, span, div, small'));
    for (const node of textNodes) {
      // Skip footers, navs, and search snippets
      if (isInsideSearchSnippet(node)) continue;

      const txt = (node.innerText || '').toLowerCase();
      if (txt.length > 200) continue; // Ignore large blocks

      const hasExplicitConsent = EXPLICIT_CONSENT_SENTENCES.some(sentence => txt.includes(sentence));
      if (hasExplicitConsent) {
        agreementScore += 60;
        primaryAgreementEl = node;
        agreementSignals.push(`Explicit consent sentence found: "${txt.slice(0, 50)}..."`);
        break;
      }
    }
  }

  // Weak generic keyword fallback (+5 only)
  if (agreementScore === 0) {
    const pageText = document.body ? document.body.innerText.toLowerCase() : '';
    if (pageText.includes('terms of service') || pageText.includes('privacy policy')) {
      agreementScore += 5;
      agreementSignals.push('Generic terms keyword matched (Weak evidence +5)');
    }
  }

  // 3. STAGE 2 — Decision Context Analysis
  const forms = document.querySelectorAll('form, .signup-form, .register-form, .checkout-form, .modal');
  const hasAuthInputs = document.querySelector('input[type="email"], input[type="password"], input[name="username"]');

  if (forms.length > 0 || hasAuthInputs) {
    decisionScore += 20;
    decisionSignals.push('Registration / Signup / Checkout form context present (+20)');
  }

  // Action Button Proximity Matching
  const buttons = Array.from(document.querySelectorAll('button, input[type="submit"], a.btn, a.button'));
  for (const btn of buttons) {
    if (isInsideSearchSnippet(btn)) continue;

    const btnText = (btn.innerText || btn.value || '').toLowerCase();
    const isAction = ACTION_BUTTON_KEYWORDS.some(kw => btnText.includes(kw));
    
    if (isAction) {
      decisionScore += 20;
      primaryActionEl = btn;
      decisionSignals.push(`Action button matched: "${btnText.trim()}" (+20)`);
      break;
    }
  }

  // 4. DOM Proximity Verification
  let proximityValid = true;
  if (primaryAgreementEl && primaryActionEl) {
    proximityValid = checkDomProximity(primaryAgreementEl, primaryActionEl);
    if (!proximityValid) {
      decisionSignals.push('DOM proximity check failed: Agreement element and Action button are in unrelated sections.');
    }
  }

  // 5. Final Decision Logic
  // STAGE 1 (Agreement Score >= 50) AND STAGE 2 (Decision Score >= 20) AND Proximity Valid
  const shouldShow = agreementScore >= 50 && decisionScore >= 20 && proximityValid;
  const reason = shouldShow
    ? 'Strong agreement evidence and decision context present in same DOM container.'
    : agreementScore < 50
    ? 'Insufficient agreement evidence (generic keywords ignored).'
    : !proximityValid
    ? 'Agreement evidence and decision button are contextually unrelated in DOM.'
    : 'Insufficient decision context.';

  const logResult = {
    pageContext: forms.length > 0 ? 'REGISTRATION_OR_CHECKOUT' : pageContext,
    agreementSignals,
    decisionSignals,
    agreementDecisionContext: shouldShow,
    finalDecision: shouldShow ? 'SHOW' : 'DO NOT SHOW',
    reason
  };

  logDetectionDebug(logResult);

  // Extract agreement links
  const agreementLinks = [];
  const anchors = Array.from(document.querySelectorAll('a[href]'));
  for (const a of anchors) {
    if (isInsideSearchSnippet(a)) continue;
    const linkText = (a.innerText || '').toLowerCase();
    if (linkText.includes('terms') || linkText.includes('privacy')) {
      agreementLinks.push({ text: a.innerText.trim(), url: a.href });
    }
  }

  return {
    pageContext: logResult.pageContext,
    shouldShow,
    agreementScore,
    decisionScore,
    detectedCheckbox,
    agreementLinks,
    logResult
  };
}

/**
 * Debug console logger
 */
function logDetectionDebug(details) {
  if (typeof console !== 'undefined' && console.groupCollapsed) {
    console.groupCollapsed(`[TC-AI Detection] ${details.finalDecision} (${details.pageContext})`);
    console.log('Reason:', details.reason);
    console.log('Agreement Signals:', details.agreementSignals);
    console.log('Decision Signals:', details.decisionSignals);
    console.log('Context Valid:', details.agreementDecisionContext);
    console.groupEnd();
  }
}

function shouldShowProactiveAssistant() {
  const evalResult = evaluateAgreementDecisionContext();
  return evalResult.shouldShow;
}

if (typeof window !== 'undefined') {
  window.evaluateAgreementDecisionContext = evaluateAgreementDecisionContext;
  window.shouldShowProactiveAssistant = shouldShowProactiveAssistant;
  window.analyzePageAgreementContext = evaluateAgreementDecisionContext; // Compatibility alias
}
