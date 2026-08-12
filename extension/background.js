// TC-AI Background Service Worker (Manifest V3)

chrome.runtime.onInstalled.addListener(() => {
  console.log('TC-AI Chrome Extension Installed');
});

// Listener for background actions if needed
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'ANALYZE_API') {
    fetch('http://localhost:5001/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: request.text,
        title: request.title,
        company: request.company
      })
    })
      .then(res => res.json())
      .then(data => sendResponse({ success: true, data }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true; // Keep response channel open for async fetch
  }
});
