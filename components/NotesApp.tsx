import React, { useState, useCallback } from 'react';
import { summarizeText, elaborateText, translateText } from '../services/geminiService';

const NotesApp: React.FC = () => {
  const [note, setNote] = useState<string>('');
  const [aiResult, setAiResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [targetLang, setTargetLang] = useState<string>('Spanish');

  const languages = ['Spanish', 'French', 'German', 'Japanese', 'Mandarin Chinese'];

  const handleSummarize = useCallback(async () => {
    if (!note.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setAiResult('');
    try {
      const summary = await summarizeText(note);
      setAiResult(summary);
    } catch (e) {
      setError('Failed to get summary. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [note, isLoading]);
  
  const handleElaborate = useCallback(async () => {
    if (!note.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setAiResult('');
    try {
      const elaboration = await elaborateText(note);
      setAiResult(elaboration);
    } catch (e) {
      setError('Failed to elaborate. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [note, isLoading]);

  const handleTranslate = useCallback(async () => {
    if (!note.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setAiResult('');
    try {
      const translation = await translateText(note, targetLang);
      setAiResult(translation);
    } catch (e) {
      setError(`Failed to translate to ${targetLang}. Please try again.`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [note, isLoading, targetLang]);


  return (
    <div className="h-full flex flex-col space-y-4">
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes here..."
        className="w-full flex-grow p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none text-gray-800 bg-white"
        aria-label="Note input"
      />
      <div className="flex items-center flex-wrap gap-3">
        <button
          onClick={handleSummarize}
          disabled={isLoading || !note.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md font-semibold text-sm hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Thinking...' : 'Summarize'}
        </button>
        <button
          onClick={handleElaborate}
          disabled={isLoading || !note.trim()}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md font-semibold text-sm hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Thinking...' : 'Elaborate'}
        </button>
        <div className="flex items-center space-x-2">
            <button
              onClick={handleTranslate}
              disabled={isLoading || !note.trim()}
              className="px-4 py-2 bg-green-600 text-white rounded-md font-semibold text-sm hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Thinking...' : 'Translate'}
            </button>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              disabled={isLoading}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-sm disabled:bg-gray-100"
              aria-label="Target language for translation"
            >
                {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
            </select>
        </div>
      </div>
      {(isLoading || aiResult || error) && (
        <div className="p-3 bg-gray-200 rounded-md border border-gray-300 min-h-[80px]" aria-live="polite">
          {isLoading && (
            <div className="flex items-center space-x-2 text-gray-500">
              <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating AI response...</span>
            </div>
          )}
          {error && <p className="text-red-600">{error}</p>}
          {aiResult && <p className="text-gray-800">{aiResult}</p>}
        </div>
      )}
    </div>
  );
};

export default NotesApp;