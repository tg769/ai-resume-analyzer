import React from 'react';

function JobInput({ jobText, setJobText }) {
  return (
    <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Job Description
      </h2>
      
      <textarea
        className="textarea-field min-h-[300px] font-mono text-sm"
        placeholder="Paste the job description here...&#10;&#10;Include responsibilities, requirements, qualifications, and preferred skills."
        value={jobText}
        onChange={(e) => setJobText(e.target.value)}
      />
      
      <p className="text-sm text-slate-500 mt-2">
        {jobText.length} characters
      </p>
    </div>
  );
}

export default JobInput;
