import React, { useState, useMemo } from 'react';
import { FileText, Upload, Chrome, Play, AlertCircle, Clock, Hash, Building2, BookOpen } from 'lucide-react';
import { NOVA_CLOUD_AGREEMENT_TEXT } from '../data/novaCloudAgreement';

interface AnalysisInputProps {
  onAnalyzeText: (text: string, title?: string, company?: string) => void;
  onAnalyzeFile: (file: File) => void;
  onTryDemo: () => void;
  isLoading: boolean;
}

export const AnalysisInput: React.FC<AnalysisInputProps> = ({
  onAnalyzeText,
  onAnalyzeFile,
  onTryDemo,
  isLoading
}) => {
  const [activeMode, setActiveMode] = useState<'paste' | 'upload' | 'extension'>('paste');
  const [textInput, setTextInput] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  // Calculate stats dynamically
  const charCount = textInput.length;
  const wordCount = useMemo(() => {
    return textInput.trim() ? textInput.trim().split(/\s+/).length : 0;
  }, [textInput]);

  const approxReadTimeMinutes = Math.max(1, Math.round(wordCount / 200));

  const handlePasteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    onAnalyzeText(textInput, docTitle || undefined, companyName || undefined);
  };

  const handleFileChange = (file: File) => {
    setFileError(null);
    if (!file.name.endsWith('.pdf') && !file.name.endsWith('.txt') && file.type !== 'application/pdf' && file.type !== 'text/plain') {
      setFileError('Unsupported file type. Please upload a PDF or TXT file.');
      setSelectedFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setFileError('File size exceeds 10MB limit.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };

  const handleFileUploadSubmit = () => {
    if (!selectedFile) return;
    onAnalyzeFile(selectedFile);
  };

  return (
    <div id="input-section" className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 max-w-4xl mx-auto my-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span>Analyze an Agreement</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Provide Terms & Conditions or Privacy Policy text for Gemini AI analysis.
          </p>
        </div>

        {/* Demo Button Quick Access */}
        <button
          type="button"
          onClick={onTryDemo}
          disabled={isLoading}
          className="px-4 py-2 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/50 text-emerald-300 font-semibold text-xs rounded-xl flex items-center space-x-1.5 transition-all self-start sm:self-auto shadow-sm"
        >
          <Play className="w-3.5 h-3.5 fill-emerald-300" />
          <span>Try NovaCloud Demo</span>
        </button>
      </div>

      {/* Mode Choice Tabs */}
      <div className="flex border-b border-slate-800 mb-6 space-x-2">
        <button
          onClick={() => setActiveMode('paste')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-colors flex items-center space-x-2 ${
            activeMode === 'paste'
              ? 'bg-slate-800 text-cyan-400 border-t-2 border-cyan-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Paste Text</span>
        </button>

        <button
          onClick={() => setActiveMode('upload')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-colors flex items-center space-x-2 ${
            activeMode === 'upload'
              ? 'bg-slate-800 text-cyan-400 border-t-2 border-cyan-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document (PDF / TXT)</span>
        </button>

        <button
          onClick={() => setActiveMode('extension')}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-colors flex items-center space-x-2 ${
            activeMode === 'extension'
              ? 'bg-slate-800 text-cyan-400 border-t-2 border-cyan-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Chrome className="w-4 h-4 text-cyan-400" />
          <span>Analyze Current Page</span>
        </button>
      </div>

      {/* MODE A: PASTE TEXT */}
      {activeMode === 'paste' && (
        <form onSubmit={handlePasteSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center space-x-1">
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                <span>Document Title (Optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Terms of Service, Privacy Policy"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center space-x-1">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                <span>Website / Company (Optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Acme Corp, cloud service"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Agreement Text <span className="text-cyan-400">*</span>
              </label>

              {/* Stats Counters */}
              <div className="flex items-center space-x-4 text-[11px] text-slate-400">
                <span className="flex items-center space-x-1">
                  <Hash className="w-3 h-3 text-slate-500" />
                  <span>{charCount.toLocaleString()} chars</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>~{approxReadTimeMinutes} min read</span>
                </span>
              </div>
            </div>

            <textarea
              rows={9}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Paste Terms & Conditions, Privacy Policy, subscription terms, consent text, or another agreement here..."
              className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 leading-relaxed font-mono text-xs"
              required
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setTextInput(NOVA_CLOUD_AGREEMENT_TEXT)}
              className="text-xs text-cyan-400 hover:text-cyan-300 underline font-medium"
            >
              Load NovaCloud Fictional Text into box
            </button>

            <button
              type="submit"
              disabled={isLoading || !textInput.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <FileText className="w-4 h-4 text-cyan-300" />
              <span>{isLoading ? 'Analyzing...' : 'Analyze with TC-AI'}</span>
            </button>
          </div>
        </form>
      )}

      {/* MODE B: UPLOAD DOCUMENT */}
      {activeMode === 'upload' && (
        <div className="space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFileChange(e.dataTransfer.files[0]);
              }
            }}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${
              dragActive ? 'border-cyan-400 bg-cyan-950/20' : 'border-slate-700 bg-slate-950/50 hover:border-slate-600'
            }`}
          >
            <Upload className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-white mb-1">
              Drag & Drop your document here
            </h4>
            <p className="text-xs text-slate-400 mb-4">
              Supports <strong className="text-slate-200">PDF</strong> or <strong className="text-slate-200">TXT</strong> files up to 10MB
            </p>

            <input
              type="file"
              id="file-upload"
              accept=".pdf,.txt"
              onChange={(e) => e.target.files && e.target.files[0] && handleFileChange(e.target.files[0])}
              className="hidden"
            />
            
            <label
              htmlFor="file-upload"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl cursor-pointer inline-block border border-slate-700"
            >
              Browse Files
            </label>
          </div>

          {fileError && (
            <div className="p-3 bg-rose-950/50 border border-rose-800/50 text-rose-300 text-xs rounded-xl flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{fileError}</span>
            </div>
          )}

          {selectedFile && (
            <div className="p-4 bg-slate-800/60 border border-slate-700 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold text-white">{selectedFile.name}</p>
                  <p className="text-[11px] text-slate-400">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>

              <button
                onClick={handleFileUploadSubmit}
                disabled={isLoading}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                {isLoading ? 'Extracting & Analyzing...' : 'Analyze Uploaded Document'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE C: EXTENSION HELPER */}
      {activeMode === 'extension' && (
        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-800/50 flex items-center justify-center mx-auto text-cyan-400">
            <Chrome className="w-6 h-6" />
          </div>
          
          <h4 className="text-base font-bold text-white">
            TC-AI Chrome Extension (Manifest V3)
          </h4>

          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            Install the TC-AI Chrome Extension prototype to analyze Terms & Conditions directly on any webpage with a single click.
          </p>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-left max-w-md mx-auto space-y-2 text-xs text-slate-300">
            <p className="font-semibold text-white">How Chrome Extension works:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-400">
              <li>Open Chrome Extension menu in developer mode.</li>
              <li>Load unpacked directory from <code className="text-cyan-300 bg-slate-950 px-1 py-0.5 rounded">extension/</code>.</li>
              <li>Visit any agreement webpage and click <strong>"Analyze this page"</strong>.</li>
            </ol>
          </div>
        </div>
      )}

    </div>
  );
};
