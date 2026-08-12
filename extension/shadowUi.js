// TC-AI Shadow DOM In-Page UI Component

class TcAiShadowUi {
  constructor() {
    this.hostElement = null;
    this.shadowRoot = null;
    this.activeNotification = null;
    this.activePanel = null;
    this.activeCheckboxBadge = null;
  }

  init() {
    if (document.getElementById('tc-ai-shadow-host')) {
      return;
    }

    this.hostElement = document.createElement('div');
    this.hostElement.id = 'tc-ai-shadow-host';
    this.hostElement.style.cssText = 'position: absolute; top: 0; left: 0; width: 0; height: 0; z-index: 2147483647; pointer-events: none;';
    
    document.body.appendChild(this.hostElement);
    this.shadowRoot = this.hostElement.attachShadow({ mode: 'open' });
    this.injectStyles();
  }

  injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      }

      .tc-ai-notification {
        position: fixed;
        bottom: 24px;
        right: 24px;
        width: 340px;
        background: #0f172a;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 16px;
        padding: 18px;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5);
        z-index: 2147483647;
        pointer-events: auto;
        animation: tcAiSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }

      @keyframes tcAiSlideUp {
        from { transform: translateY(30px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }

      .tc-ai-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
      }

      .tc-ai-logo {
        background: #1e293b;
        border: 1px solid #38bdf8;
        padding: 6px 8px;
        border-radius: 8px;
        font-size: 16px;
      }

      .tc-ai-title {
        font-size: 15px;
        font-weight: 700;
        color: #38bdf8;
      }

      .tc-ai-subtitle {
        font-size: 12px;
        color: #e2e8f0;
        font-weight: 600;
        margin-bottom: 4px;
      }

      .tc-ai-desc {
        font-size: 12px;
        color: #94a3b8;
        line-height: 1.4;
        margin-bottom: 14px;
      }

      .tc-ai-btn-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .tc-ai-btn {
        width: 100%;
        padding: 9px 14px;
        border-radius: 10px;
        border: none;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s;
        text-align: center;
      }

      .tc-ai-btn-primary {
        background: linear-gradient(135deg, #2563eb, #4f46e5);
        color: white;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
      }

      .tc-ai-btn-primary:hover {
        background: linear-gradient(135deg, #1d4ed8, #4338ca);
      }

      .tc-ai-btn-secondary {
        background: #1e293b;
        color: #cbd5e1;
        border: 1px solid #334155;
      }

      .tc-ai-btn-secondary:hover {
        background: #334155;
        color: white;
      }

      .tc-ai-link-btn {
        background: none;
        border: none;
        color: #64748b;
        font-size: 11px;
        cursor: pointer;
        text-decoration: underline;
        margin-top: 4px;
      }

      .tc-ai-link-btn:hover {
        color: #94a3b8;
      }

      .tc-ai-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: #0284c7;
        color: white;
        font-size: 10px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 12px;
        cursor: pointer;
        margin-left: 8px;
        pointer-events: auto;
      }

      /* In-Page Floating Analysis Panel */
      .tc-ai-panel {
        position: fixed;
        bottom: 24px;
        right: 24px;
        width: 420px;
        max-height: 85vh;
        background: #0f172a;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 20px;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        z-index: 2147483647;
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: tcAiSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .tc-ai-panel-header {
        padding: 16px 20px;
        background: #1e293b;
        border-b: 1px solid #334155;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .tc-ai-panel-close {
        background: #334155;
        border: none;
        color: #94a3b8;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        cursor: pointer;
        font-weight: bold;
      }

      .tc-ai-panel-close:hover {
        color: white;
        background: #475569;
      }

      .tc-ai-panel-body {
        padding: 20px;
        overflow-y: auto;
        flex: 1;
      }

      .tc-ai-clause-card {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
        padding: 14px;
        margin-bottom: 12px;
      }

      .tc-ai-sev-high {
        background: rgba(245, 158, 11, 0.15);
        color: #fcd34d;
        border: 1px solid rgba(245, 158, 11, 0.4);
        padding: 2px 6px;
        border-radius: 6px;
        font-size: 10px;
        font-weight: 700;
      }

      .tc-ai-sev-medium {
        background: rgba(56, 189, 248, 0.15);
        color: #7dd3fc;
        border: 1px solid rgba(56, 189, 248, 0.4);
        padding: 2px 6px;
        border-radius: 6px;
        font-size: 10px;
        font-weight: 700;
      }

      .tc-ai-decision-box {
        background: #1e293b;
        border: 1px solid #4f46e5;
        border-radius: 14px;
        padding: 14px;
        margin-top: 16px;
        text-align: center;
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  showNotification({ onReview, onDismiss, onNeverShow }) {
    this.dismissNotification();

    const notif = document.createElement('div');
    notif.className = 'tc-ai-notification';
    notif.innerHTML = `
      <div class="tc-ai-header">
        <div class="tc-ai-logo">🧠</div>
        <div>
          <h4 class="tc-ai-title">TC-AI</h4>
          <p style="font-size:10px; color:#94a3b8;">Decision Support Assistant</p>
        </div>
      </div>
      <p class="tc-ai-subtitle">Before you agree...</p>
      <p class="tc-ai-desc">We found Terms & Conditions on this page. TC-AI can highlight important points before you continue.</p>
      <div class="tc-ai-btn-group">
        <button id="btnReview" class="tc-ai-btn tc-ai-btn-primary">Review with TC-AI</button>
        <button id="btnDismiss" class="tc-ai-btn tc-ai-btn-secondary">Not now</button>
        <button id="btnNever" class="tc-ai-link-btn">Don't show again on this site</button>
      </div>
    `;

    notif.querySelector('#btnReview').onclick = () => {
      this.dismissNotification();
      onReview();
    };

    notif.querySelector('#btnDismiss').onclick = () => {
      this.dismissNotification();
      onDismiss();
    };

    notif.querySelector('#btnNever').onclick = () => {
      this.dismissNotification();
      onNeverShow();
    };

    this.shadowRoot.appendChild(notif);
    this.activeNotification = notif;
  }

  dismissNotification() {
    if (this.activeNotification) {
      this.activeNotification.remove();
      this.activeNotification = null;
    }
  }

  showCheckboxIndicator(checkboxEl, onClick) {
    if (!checkboxEl || checkboxEl.parentElement.querySelector('.tc-ai-badge')) return;

    const badge = document.createElement('span');
    badge.className = 'tc-ai-badge';
    badge.innerHTML = 'ⓘ TC-AI available';
    badge.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    };

    checkboxEl.parentElement.appendChild(badge);
  }

  showLoadingPanel() {
    this.closePanel();

    const panel = document.createElement('div');
    panel.className = 'tc-ai-panel';
    panel.innerHTML = `
      <div class="tc-ai-panel-header">
        <span style="font-weight:700; color:#38bdf8; font-size:14px;">TC-AI Engine</span>
        <button class="tc-ai-panel-close" id="btnClose">×</button>
      </div>
      <div class="tc-ai-panel-body" style="text-align:center; padding:30px;">
        <div style="width:24px; height:24px; border:2px solid #38bdf8; border-top-color:transparent; border-radius:50%; margin:0 auto 12px; animation: spin 1s linear infinite;"></div>
        <p style="font-size:13px; font-weight:600; color:white; margin-bottom:6px;">Understanding this agreement...</p>
        <p style="font-size:11px; color:#94a3b8;">✓ Reading agreement content<br>✓ Extracting key clauses with Gemini AI</p>
      </div>
    `;

    panel.querySelector('#btnClose').onclick = () => this.closePanel();
    this.shadowRoot.appendChild(panel);
    this.activePanel = panel;
  }

  showResultsPanel(analysis, onOpenWebApp) {
    this.closePanel();

    const panel = document.createElement('div');
    panel.className = 'tc-ai-panel';
    
    const clausesHtml = (analysis.importantClauses || []).map(c => `
      <div class="tc-ai-clause-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span style="font-size:11px; font-weight:700; color:white;">${c.title}</span>
          <span class="${c.severity === 'high' ? 'tc-ai-sev-high' : 'tc-ai-sev-medium'}">${c.severity === 'high' ? 'Priority Review' : 'Medium Priority'}</span>
        </div>
        <p style="font-size:11px; color:#cbd5e1; margin-bottom:4px;">${c.whatItSays}</p>
        <p style="font-size:10px; color:#94a3b8; font-style:italic;">"${c.sourceQuote.slice(0, 80)}..."</p>
      </div>
    `).join('');

    panel.innerHTML = `
      <div class="tc-ai-panel-header">
        <span style="font-weight:700; color:#38bdf8; font-size:14px;">TC-AI Agreement Analysis</span>
        <button class="tc-ai-panel-close" id="btnClose">×</button>
      </div>
      <div class="tc-ai-panel-body">
        <p style="font-size:12px; color:#e2e8f0; margin-bottom:12px; leading-height:1.4;">${analysis.overallSummary}</p>
        
        <h5 style="font-size:11px; font-weight:700; color:#94a3b8; text-transform:uppercase; margin-bottom:8px;">Important Provisions</h5>
        ${clausesHtml || '<p style="font-size:11px; color:#94a3b8;">No high-priority provisions flagged.</p>'}

        <div class="tc-ai-decision-box">
          <h5 style="font-size:12px; font-weight:700; color:white; margin-bottom:4px;">Your Decision</h5>
          <p style="font-size:10px; color:#94a3b8; margin-bottom:10px;">TC-AI provides suggestions. You make the final decision.</p>
          <button id="btnOpenFull" class="tc-ai-btn tc-ai-btn-primary">View Full Dashboard in TC-AI</button>
        </div>
      </div>
    `;

    panel.querySelector('#btnClose').onclick = () => this.closePanel();
    panel.querySelector('#btnOpenFull').onclick = () => onOpenWebApp();
    
    this.shadowRoot.appendChild(panel);
    this.activePanel = panel;
  }

  closePanel() {
    if (this.activePanel) {
      this.activePanel.remove();
      this.activePanel = null;
    }
  }
}

if (typeof window !== 'undefined') {
  window.TcAiShadowUi = TcAiShadowUi;
}
