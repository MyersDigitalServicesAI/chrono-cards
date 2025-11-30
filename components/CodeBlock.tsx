import React, { useState } from 'react';
import { CodeIcon } from './Icons';

interface CodeBlockProps {
  filename: string;
  language: string;
  code: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ filename, language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group my-8 rounded-xl overflow-hidden border border-chrono-700/50 bg-[#131018] shadow-2xl transition-all duration-300 hover:border-chrono-accent/30 hover:shadow-chrono-accent/5">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#1e1a26] border-b border-chrono-800">
        <div className="flex items-center space-x-3">
          <div className="p-1.5 rounded-md bg-chrono-800/50 text-chrono-accent">
            <CodeIcon />
          </div>
          <span className="text-xs md:text-sm font-mono text-chrono-300 group-hover:text-white transition-colors">
            {filename}
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-[10px] font-bold tracking-wider text-chrono-600 uppercase bg-chrono-900/50 px-2 py-1 rounded border border-chrono-800">
            {language}
          </span>
          <button 
            onClick={handleCopy}
            className="flex items-center space-x-1 text-xs text-chrono-400 hover:text-chrono-accent transition-colors focus:outline-none"
          >
            {copied ? (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Copied</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Code Content */}
      <div className="relative p-6 overflow-x-auto bg-[#131018]">
        {/* Subtle glow effect behind code */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-chrono-accent/5 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <pre className="relative text-sm font-mono text-gray-300 leading-relaxed whitespace-pre font-light">
          {code}
        </pre>
      </div>
    </div>
  );
};