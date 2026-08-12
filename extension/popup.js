// TC-AI Popup Logic & Settings Manager

document.addEventListener('DOMContentLoaded', () => {
  const pageTitleEl = document.getElementById('pageTitle');
  const detectionBanner = document.getElementById('detectionBanner');
  const btnAnalyzePage = document.getElementById('btnAnalyzePage');
  const btnOpenWebApp = document.getElementById('btnOpenWebApp');
  const toggleProactive = document.getElementById('toggleProactive');
  const toggleConsent = document.getElementById('toggleConsent');
  const loadingState = document.getElementById('loadingState');

  let currentTab = null;

  // Load settings from storage
  chrome.storage.local.get(['tc_ai_settings'], (res) => {
    const settings = res.tc_ai_settings || { proactiveEnabled: true, requireConsent: true };
    toggleProactive.checked = settings.proactiveEnabled;
    toggleConsent.checked = settings.requireConsent;
  });

  // Save settings on toggle
  toggleProactive.addEventListener('change', () => {
    saveSettings();
  });

  toggleConsent.addEventListener('change', () => {
    saveSettings();
  });

  function saveSettings() {
    chrome.storage.local.get(['tc_ai_settings'], (res) => {
      const settings = res.tc_ai_settings || {};
      settings.proactiveEnabled = toggleProactive.checked;
      settings.requireConsent = toggleConsent.checked;
      chrome.storage.local.set({ tc_ai_settings: settings });
    });
  }

  // Get active tab & send signal check message
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs && tabs.length > 0) {
      currentTab = tabs[0];
      pageTitleEl.textContent = currentTab.title || 'Current Webpage';

      chrome.tabs.sendMessage(currentTab.id, { action: 'DETECT_AGREEMENT' }, (response) => {
        if (chrome.runtime.lastError) return;
        if (response && response.hasAgreementContext) {
          detectionBanner.classList.remove('hidden');
        }
      });
    }
  });

  // Manual Trigger: "Analyze Current Page"
  btnAnalyzePage.addEventListener('click', () => {
    if (!currentTab) return;
    loadingState.classList.remove('hidden');

    chrome.tabs.sendMessage(currentTab.id, { action: 'TRIGGER_PROACTIVE' }, (response) => {
      loadingState.classList.add('hidden');
      window.close(); // Close popup so user sees in-page analysis panel
    });
  });

  // Open Web App
  btnOpenWebApp.addEventListener('click', () => {
    window.open('http://localhost:3000', '_blank');
  });
});
