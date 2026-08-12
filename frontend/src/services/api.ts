import { StructuredAnalysis } from '../types/analysis';

const API_BASE = '/api';

export async function analyzeText(text: string, title?: string, company?: string): Promise<{ success: boolean; data: StructuredAnalysis; originalText: string }> {
  const response = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, title, company })
  });

  const resJson = await response.json();
  if (!response.ok || resJson.error) {
    throw new Error(resJson.message || "TC-AI couldn't complete the analysis. Please check your connection and try again.");
  }
  return resJson;
}

export async function analyzePdfFile(file: File): Promise<{ success: boolean; data: StructuredAnalysis; originalText: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/analyze-pdf`, {
    method: 'POST',
    body: formData
  });

  const resJson = await response.json();
  if (!response.ok || resJson.error) {
    throw new Error(resJson.message || "TC-AI couldn't parse the document file. Please ensure it is a valid PDF or TXT file.");
  }
  return resJson;
}

export async function fetchDemoAnalysis(): Promise<{ success: boolean; data: StructuredAnalysis; originalText: string }> {
  const response = await fetch(`${API_BASE}/demo`);
  const resJson = await response.json();
  if (!response.ok || resJson.error) {
    throw new Error("Could not load demo analysis.");
  }
  return resJson;
}

export async function askQuestion(text: string, question: string, previousAnalysis?: StructuredAnalysis): Promise<{ answer: string; sourceQuote?: string; suggestion?: string }> {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, question, previousAnalysis })
  });

  const resJson = await response.json();
  if (!response.ok || resJson.error) {
    throw new Error(resJson.message || "Could not process question.");
  }
  return resJson.data;
}

export async function checkBackendHealth(): Promise<{ status: string; geminiConfigured: boolean; model: string }> {
  try {
    const res = await fetch(`${API_BASE}/health`);
    return await res.json();
  } catch (e) {
    return { status: 'offline', geminiConfigured: false, model: 'unknown' };
  }
}
