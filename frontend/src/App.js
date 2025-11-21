import React, { useState } from 'react';
import ResumeInput from './components/ResumeInput';
import JobInput from './components/JobInput';
import ResultsPanel from './components/ResultsPanel';
import Loader from './components/Loader';
import { analyzeResume } from './api/analyze';

function App() {
  const [resumeText, setResumeText] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [jobText, setJobText] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    // Validation
    if (!resumeText && !resumeFile) {
      setError('Please provide your resume (either paste text or upload a PDF)');
      return;
    }

    if (!jobText || jobText.trim().length < 50) {
      setError('Please provide a complete job description');
      return;
    }

    setError(null);
    setLoading(true);
    setResults(null);

    try {
      const analysisResults = await analyzeResume(resumeText, resumeFile, jobText);
      setResults(analysisResults);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } catch (err) {
      setError(err.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeText('');
    setResumeFile(null);
    setJobText('');
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canAnalyze = (resumeText || resumeFile) && jobText && !loading;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-3">
            AI Resume Analyzer
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Get instant feedback on your resume and discover what skills you need to land your dream job
          </p>
        </header>

        {/* Input Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <ResumeInput 
            resumeText={resumeText}
            setResumeText={setResumeText}
            resumeFile={resumeFile}
            setResumeFile={setResumeFile}
          />
          <JobInput 
            jobText={jobText}
            setJobText={setJobText}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg flex items-start gap-3 animate-fade-in">
            <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="font-semibold text-red-800">Error</h4>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze}
            className="btn-primary text-lg px-8 py-4 flex items-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Analyze Resume
          </button>

          {(resumeText || resumeFile || jobText || results) && (
            <button
              onClick={handleReset}
              className="btn-secondary text-lg px-8 py-4 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Start Over
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="card">
            <Loader />
          </div>
        )}

        {/* Results Section */}
        {results && !loading && (
          <div id="results">
            <ResultsPanel results={results} />
          </div>
        )}

        {/* Footer */}
        {!results && !loading && (
          <footer className="text-center mt-16 text-slate-500 animate-fade-in">
            <p className="text-sm">
              Powered by OpenAI GPT-4 • Your data is processed securely and not stored
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}

export default App;
