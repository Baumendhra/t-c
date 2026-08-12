// TC-AI Content Script — Proactive Controller & Precision Assistant

(function () {
  let uiManager = null;
  let currentState = 'NO_AGREEMENT';
  let tcAiDetectedOnPage = false;
  let observer = null;
  let debounceTimer = null;

  function initTcAiProactiveController() {
    if (!window.TcAiShadowUi) return;

    if (!uiManager) {
      uiManager = new window.TcAiShadowUi();
      uiManager.init();
    }

    // Check settings in chrome storage
    chrome.storage.local.get(['tc_ai_settings'], (result) => {
      const settings = result.tc_ai_settings || { proactiveEnabled: true, neverSites: [] };
      
      const currentHost = window.location.hostname;
      if (!settings.proactiveEnabled || (settings.neverSites && settings.neverSites.includes(currentHost))) {
        return;
      }

      // Check session dismissal
      const sessionDismissed = sessionStorage.getItem(`tc_ai_dismissed_${window.location.pathname}`);
      if (sessionDismissed === 'true') {
        return;
      }

      evaluatePageForAgreement();
    });
  }

  function evaluatePageForAgreement() {
    if (tcAiDetectedOnPage && currentState === 'RESULTS_READY') return;

    if (!window.evaluateAgreementDecisionContext) return;
    const evalResult = window.evaluateAgreementDecisionContext();

    // HARD PRECISION RULE: Trigger ONLY if shouldShow is true
    if (evalResult.shouldShow) {
      currentState = 'AGREEMENT_DETECTED';
      tcAiDetectedOnPage = true;

      // Show proactive Shadow DOM notification
      uiManager.showNotification({
        onReview: () => triggerAgreementAnalysis(evalResult),
        onDismiss: () => {
          currentState = 'USER_DISMISSED';
          sessionStorage.setItem(`tc_ai_dismissed_${window.location.pathname}`, 'true');
        },
        onNeverShow: () => {
          currentState = 'USER_DISMISSED';
          chrome.storage.local.get(['tc_ai_settings'], (res) => {
            const settings = res.tc_ai_settings || { proactiveEnabled: true, neverSites: [] };
            settings.neverSites = settings.neverSites || [];
            if (!settings.neverSites.includes(window.location.hostname)) {
              settings.neverSites.push(window.location.hostname);
            }
            chrome.storage.local.set({ tc_ai_settings: settings });
          });
        }
      });

      // Show visual indicator near checkbox if detected
      if (evalResult.detectedCheckbox) {
        uiManager.showCheckboxIndicator(evalResult.detectedCheckbox, () => {
          triggerAgreementAnalysis(evalResult);
        });
      }
    } else {
      // Suppress notification cleanly if false positive or search result page
      currentState = 'NO_AGREEMENT';
      uiManager.dismissNotification();
    }
  }

  function triggerAgreementAnalysis(detectionResult) {
    currentState = 'ANALYZING';
    uiManager.showLoadingPanel();

    let extractedText = document.body ? document.body.innerText.trim() : '';

    // If agreement links exist and text is sparse, attempt to fetch linked terms page text
    if (extractedText.length < 300 && detectionResult.agreementLinks && detectionResult.agreementLinks.length > 0) {
      const targetUrl = detectionResult.agreementLinks[0].url;
      fetch(targetUrl)
        .then(res => res.text())
        .then(html => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(html, 'text/html');
          const pageBody = doc.body ? doc.body.innerText.trim() : '';
          performBackendAnalysis(pageBody.length > 200 ? pageBody : extractedText);
        })
        .catch(() => performBackendAnalysis(extractedText));
    } else {
      performBackendAnalysis(extractedText);
    }
  }

  function performBackendAnalysis(text) {
    chrome.runtime.sendMessage(
      {
        action: 'ANALYZE_API',
        text,
        title: document.title,
        company: window.location.hostname
      },
      (response) => {
        if (response && response.success && response.data && response.data.data) {
          currentState = 'RESULTS_READY';
          uiManager.showResultsPanel(response.data.data, () => {
            window.open('http://localhost:3000#analyze', '_blank');
          });
        } else {
          currentState = 'ERROR';
          alert('TC-AI analysis failed. Please check backend status at http://localhost:5001.');
          uiManager.closePanel();
        }
      }
    );
  }

  // MutationObserver for dynamic signups (React/Vue/Angular)
  function setupMutationObserver() {
    if (observer) return;

    observer = new MutationObserver(() => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (!tcAiDetectedOnPage && currentState !== 'USER_DISMISSED') {
          evaluatePageForAgreement();
        }
      }, 500);
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  // SPA Router interception (pushState, replaceState, popstate)
  function setupSpaRouteListeners() {
    const fireRouteChange = () => {
      tcAiDetectedOnPage = false;
      currentState = 'NO_AGREEMENT';
      if (uiManager) uiManager.dismissNotification();
      setTimeout(initTcAiProactiveController, 400);
    };

    const origPushState = history.pushState;
    history.pushState = function () {
      origPushState.apply(this, arguments);
      fireRouteChange();
    };

    const origReplaceState = history.replaceState;
    history.replaceState = function () {
      origReplaceState.apply(this, arguments);
      fireRouteChange();
    };

    window.addEventListener('popstate', fireRouteChange);
  }

  // Messaging listener for toolbar popup manual triggers
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'DETECT_AGREEMENT') {
      const detection = window.evaluateAgreementDecisionContext ? window.evaluateAgreementDecisionContext() : { shouldShow: false };
      sendResponse(detection);
    } else if (request.action === 'TRIGGER_PROACTIVE') {
      const detection = window.evaluateAgreementDecisionContext ? window.evaluateAgreementDecisionContext() : { shouldShow: false };
      triggerAgreementAnalysis(detection);
      sendResponse({ status: 'started' });
    }
    return true;
  });

  // Start on load
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initTcAiProactiveController();
    setupMutationObserver();
    setupSpaRouteListeners();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      initTcAiProactiveController();
      setupMutationObserver();
      setupSpaRouteListeners();
    });
  }
})();
