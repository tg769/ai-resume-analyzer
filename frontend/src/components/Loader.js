import React from 'react';

function Loader({ mode = 'with-job' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-20 h-20">
        {/* Outer spinning ring */}
        <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
        
        {/* Inner pulsing circle */}
        <div className="absolute inset-2 bg-blue-100 rounded-full animate-pulse"></div>
        
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-lg font-semibold text-slate-700 animate-pulse">
          Analyzing Your Resume
        </h3>
        <p className="text-sm text-slate-500 mt-2">
          {mode === 'with-job' 
            ? 'Our AI is comparing your resume with the job requirements...'
            : 'Our AI is analyzing your resume and generating expert feedback...'
          }
        </p>
      </div>
      
      {/* Progress indicators */}
      <div className="mt-6 flex gap-2">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}

export default Loader;
