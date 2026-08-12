# TC-AI — AI-Powered Terms & Conditions Decision Assistant

> **Understand before you agree.**

TC-AI is a polished product prototype and decision support platform that helps users analyze and understand complex Terms & Conditions, Privacy Policies, subscription terms, and consent screens before making agreement decisions.

TC-AI follows a strict core philosophy: **"Read → Understand → Explain → Highlight → Suggest → Let the USER decide"**. It **never** auto-accepts, rejects, signs, or decides on behalf of the user.

---

## 🚀 Key Features

1. **Structured Gemini Analysis**: Powered by Google Gemini (`@google/genai` official SDK) to generate structured plain-language summaries, key points, user obligations, data practices, subscription terms, and dispute rules.
2. **Transparent Source Verification ("Why am I seeing this?")**: Visually separates original clause snippets from AI interpretations to prevent hallucinated citations.
3. **Application Modes**:
   - **Mode A (Paste Text)**: Large text input with character count and estimated reading time calculator.
   - **Mode B (Upload Document)**: PDF and TXT document text extraction.
   - **Mode C (Chrome Extension)**: Manifest V3 extension prototype scanning webpage content and extracting agreement text.
4. **Fictional NovaCloud Demo**: Built-in realistic fictional agreement for instant interactive demonstration.
5. **Interactive Q&A Chat ("Ask TC-AI")**: Ask custom questions grounded strictly in the supplied document text.
6. **Strict Anti-Recommendation & Prompt Injection Security**: Sanitizes agreement inputs to neutralize prompt injection directives and frames all findings as suggestions rather than legal conclusions or auto-accept directives.
7. **Google Product Concept Proposal (`/proposal`)**: A dedicated product proposal deck with an official Google Feedback Assistant and clipboard copy tools.

---

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons
- **Backend API**: Node.js, Express, Multer, `pdf-parse`, Cors, Rate Limiting
- **AI Integration**: Official Google GenAI SDK (`@google/genai`), Google Gemini 2.5 Flash API
- **Chrome Extension**: Chrome Extension Manifest V3 (`extension/`)

---

## ⚙️ Environment & API Setup

1. Obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Set your Gemini API key in `.env`:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   PORT=5001
   ```
   *(Note: The `.env` file is excluded in `.gitignore` to prevent secret exposure).*

---

## 💻 Local Development Setup

### 1. Backend Server
```bash
cd backend
npm install
npm run dev
```
The Express backend server runs on `http://localhost:5001`.

### 2. Frontend Web Application
```bash
cd frontend
npm install
npm run dev
```
The React frontend development server runs on `http://localhost:3000`.

### 3. Chrome Extension Setup (Manifest V3)
1. Open Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode** in the top right.
3. Click **Load unpacked** and select the `extension/` directory inside `tc-ai`.
4. Open any webpage containing Terms & Conditions or Privacy Policies and click **"Analyze this page"**.

---

## 🧪 Running Tests

To run unit and integration tests (validation, prompt injection defense, and NovaCloud mock data):
```bash
cd backend
npm test
```

---

## 🔒 Security & Privacy

- **API Key Security**: The Gemini API key is isolated exclusively in the Node.js backend (`.env`). It is never shipped to client JS or Chrome extension source code.
- **Prompt Injection Defense**: Input text is sanitized to remove prompt injection directives (`<system instruction>`, override attempts).
- **Privacy First**: Agreements are analyzed in-memory and are not permanently logged or saved to server storage.

---

## ⚠️ Disclaimer

TC-AI provides AI-generated explanations and suggestions, not legal advice. Users must always review the official original agreement and consult a qualified legal professional for legal decisions.
