import React, { useState } from 'react';

function ResultsPanelResumeOnly({ results }) {
  const [copiedSection, setCopiedSection] = useState(null);

  // Ensure arrays exist and are valid
  const resumeSkills = Array.isArray(results.resumeSkills) ? results.resumeSkills : [];
  const strengths = Array.isArray(results.strengths) ? results.strengths : [];
  const weaknesses = Array.isArray(results.weaknesses) ? results.weaknesses : [];
  const missingSkills = Array.isArray(results.missingSkills) ? results.missingSkills : [];
  const rewriteSuggestions = Array.isArray(results.rewriteSuggestions) ? results.rewriteSuggestions : [];

  const copyToClipboard = async (text, section) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const copyAllSuggestions = async () => {
    const allText = `
=== SKILLS EXTRACTED ===
${resumeSkills.join(', ')}

${missingSkills.length > 0 ? `=== MISSING SKILLS (Expected for Entry-Level) ===\n${missingSkills.join(', ')}\n\n` : ''}${rewriteSuggestions.length > 0 ? `=== REWRITE SUGGESTIONS ===\n${rewriteSuggestions.join('\n')}\n\n` : ''}=== RECOMMENDATIONS ===
${results.recommendations || 'No recommendations available'}

=== ATS-OPTIMIZED SUMMARY ===
${results.atsSummaryRewrite || 'No summary available'}
    `.trim();
    
    await copyToClipboard(allText, 'all');
  };

  const CopyButton = ({ onClick, section, label = 'Copy' }) => (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
    >
      {copiedSection === section ? (
        <>
          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-green-600">Copied!</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {label}
        </>
      )}
    </button>
  );

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header with Copy All button */}
      <div className="card bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Resume Analysis Complete! 📋</h2>
            <p className="text-purple-100">Expert feedback on your resume</p>
          </div>
          <button
            onClick={copyAllSuggestions}
            className="bg-white text-purple-600 font-semibold py-3 px-6 rounded-lg hover:bg-purple-50 transition-all duration-200 shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy All Feedback
          </button>
        </div>
      </div>

      {/* Resume Skills */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              🎯
            </span>
            Extracted Skills
          </h3>
          <span className="badge badge-blue">{resumeSkills.length} skills</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {resumeSkills.map((skill, index) => (
            <span key={index} className="badge badge-blue">
              {String(skill)}
            </span>
          ))}
        </div>
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="card border-2 border-green-200 bg-green-50">
          <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-green-200 rounded-lg flex items-center justify-center">
              ✅
            </span>
            Strengths
          </h3>
          <ul className="space-y-2">
            {strengths.map((strength, index) => (
              <li key={index} className="flex items-start gap-2 text-slate-700">
                <span className="text-green-600 mt-1">•</span>
                <span>{String(strength)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="card border-2 border-yellow-200 bg-yellow-50">
          <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-yellow-200 rounded-lg flex items-center justify-center">
              ⚡
            </span>
            Areas to Improve
          </h3>
          <ul className="space-y-2">
            {weaknesses.map((weakness, index) => (
              <li key={index} className="flex items-start gap-2 text-slate-700">
                <span className="text-yellow-600 mt-1">•</span>
                <span>{String(weakness)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Missing Skills */}
      {missingSkills.length > 0 && (
        <div className="card border-2 border-red-200 bg-red-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-red-800 flex items-center gap-2">
              <span className="w-8 h-8 bg-red-200 rounded-lg flex items-center justify-center">
                📚
              </span>
              Expected Skills for Entry-Level Roles
            </h3>
            <CopyButton 
              onClick={() => copyToClipboard(missingSkills.join(', '), 'missing')}
              section="missing"
            />
          </div>
          <p className="text-sm text-red-700 mb-3">
            These skills are commonly expected for internships or entry-level CS roles
          </p>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, index) => (
              <span key={index} className="badge badge-red">
                {String(skill)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Rewrite Suggestions */}
      {rewriteSuggestions.length > 0 && (
        <div className="card border-2 border-indigo-200 bg-indigo-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-indigo-800 flex items-center gap-2">
              <span className="w-8 h-8 bg-indigo-200 rounded-lg flex items-center justify-center">
                ✏️
              </span>
              Line-Level Rewrite Suggestions
            </h3>
            <CopyButton 
              onClick={() => copyToClipboard(rewriteSuggestions.join('\n\n'), 'rewrites')}
              section="rewrites"
            />
          </div>
          <div className="space-y-3">
            {rewriteSuggestions.map((suggestion, index) => (
              <div key={index} className="bg-white p-3 rounded-lg border border-indigo-200">
                <p className="text-sm text-slate-700">{String(suggestion)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="card border-2 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              💡
            </span>
            Actionable Recommendations
          </h3>
          <CopyButton 
            onClick={() => copyToClipboard(results.recommendations || '', 'recommendations')}
            section="recommendations"
          />
        </div>
        <div className="space-y-3">
          {(results.recommendations || 'No recommendations available').split(/(?=\d+\.)/g).filter(line => line.trim()).map((rec, index) => {
            const trimmed = rec.trim();
            const match = trimmed.match(/^(\d+)\.\s*(.*)/s);
            
            if (match) {
              const [, number, content] = match;
              return (
                <div key={index} className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <span className="flex-shrink-0 w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {number}
                  </span>
                  <p className="text-slate-700 leading-relaxed flex-1">
                    {content.trim()}
                  </p>
                </div>
              );
            }
            
            // Fallback for non-numbered items
            if (trimmed && !trimmed.match(/^No recommendations/)) {
              return (
                <div key={index} className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <span className="text-blue-600 mt-1 text-lg">•</span>
                  <p className="text-slate-700 leading-relaxed flex-1">
                    {trimmed}
                  </p>
                </div>
              );
            }
            
            return null;
          }).filter(Boolean)}
        </div>
      </div>

      {/* ATS Summary Rewrite */}
      <div className="card border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              ✨
            </span>
            ATS-Optimized Summary
          </h3>
          <CopyButton 
            onClick={() => copyToClipboard(results.atsSummaryRewrite || '', 'summary')}
            section="summary"
            label="Copy Summary"
          />
        </div>
        <p className="text-sm text-purple-700 mb-3 font-medium">
          Use this optimized summary to strengthen your resume
        </p>
        <div className="bg-white p-4 rounded-lg border-2 border-purple-200">
          <p className="text-slate-700 leading-relaxed">
            {String(results.atsSummaryRewrite || 'No summary available')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResultsPanelResumeOnly;
