import React, { useState } from 'react';
import ResumeInput from './components/ResumeInput';
import JobInput from './components/JobInput';
import ResultsPanel from './components/ResultsPanel';
import ResultsPanelResumeOnly from './components/ResultsPanelResumeOnly';
import Loader from './components/Loader';
import { analyzeResumeWithJob, analyzeResumeOnly } from './api/analyze';

function App() {
  const [mode, setMode] = useState('with-job'); // 'with-job' or 'resume-only'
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

    if (mode === 'with-job' && (!jobText || jobText.trim().length < 50)) {
      setError('Please provide a complete job description');
      return;
    }

    setError(null);
    setLoading(true);
    setResults(null);

    try {
      let analysisResults;
      
      if (mode === 'with-job') {
        analysisResults = await analyzeResumeWithJob(resumeText, resumeFile, jobText);
      } else {
        analysisResults = await analyzeResumeOnly(resumeText, resumeFile);
      }
      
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

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setResults(null);
    setError(null);
  };

  const canAnalyze = (resumeText || resumeFile) && !loading;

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
            ResumeInsight AI
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {mode === 'with-job' 
              ? 'Match your resume to job requirements and get hired faster'
              : 'Get expert AI-powered feedback to strengthen your resume'
            }
          </p>
        </header>

        {/* Mode Selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl shadow-lg p-2 inline-flex gap-2">
            <button
              onClick={() => handleModeChange('with-job')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${
                mode === 'with-job'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Match to Job
            </button>
            <button
              onClick={() => handleModeChange('resume-only')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${
                mode === 'resume-only'
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              General Feedback
            </button>
          </div>
        </div>

        {/* Input Section */}
        <div className={`grid ${mode === 'with-job' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl mx-auto'} gap-6 mb-8`}>
          <ResumeInput 
            resumeText={resumeText}
            setResumeText={setResumeText}
            resumeFile={resumeFile}
            setResumeFile={setResumeFile}
          />
          {mode === 'with-job' && (
            <JobInput 
              jobText={jobText}
              setJobText={setJobText}
            />
          )}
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
            {mode === 'with-job' ? 'Analyze Resume vs Job' : 'Analyze Resume'}
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="card">
            <Loader mode={mode} />
          </div>
        )}

        {/* Results Section */}
        {results && !loading && (
          <div id="results">
            {mode === 'with-job' ? (
              <ResultsPanel results={results} />
            ) : (
              <ResultsPanelResumeOnly results={results} />
            )}
          </div>
        )}


      </div>
    </div>
  );
}

export default App;
