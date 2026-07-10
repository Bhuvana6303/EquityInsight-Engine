"use client";

import { useEffect, useState } from "react";

const STEPS = [
  "Connecting to Gemini Intelligence Network...",
  "Retrieving company overview & market domain...",
  "Analyzing business model & revenue generation...",
  "Evaluating operational strengths & growth catalysts...",
  "Assessing structural risks & competitive threats...",
  "Computing investment scores & confidence indicators...",
  "Drafting final analyst memorandum...",
];

export default function Loading() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress increment timer
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) return prev;
        const remaining = 100 - prev;
        // Slow down as we approach 100%
        const increment = Math.max(1, Math.random() * (remaining * 0.1));
        return Math.min(99, prev + increment);
      });
    }, 200);

    // Step transition timer
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 glass-card mt-6">
      
      {/* Sleek Pulse Spinner */}
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500/20 opacity-75"></span>
        <div className="h-10 w-10 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
        <div className="absolute h-5 w-5 rounded-full bg-indigo-950 flex items-center justify-center">
          <div className="h-2.5 w-2.5 rounded-full bg-indigo-400 animate-pulse"></div>
        </div>
      </div>

      <h3 className="mt-8 text-xl font-bold tracking-tight text-white text-center">
        Conducting AI Investment Analysis...
      </h3>
      
      {/* Outer Progress Bar container */}
      <div className="mt-6 w-full max-w-md bg-slate-900 border border-slate-800 rounded-full h-2.5 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-emerald-500 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-8 w-full max-w-sm space-y-3">
        {STEPS.map((step, idx) => {
          const isPast = idx < currentStepIndex;
          const isActive = idx === currentStepIndex;
          
          return (
            <div 
              key={idx} 
              className={`flex items-center gap-3 transition-all duration-500 text-xs ${
                isActive 
                  ? "text-indigo-400 font-semibold scale-102 translate-x-1" 
                  : isPast 
                  ? "text-slate-500" 
                  : "text-slate-700"
              }`}
            >
              {isPast ? (
                <svg className="h-4.5 w-4.5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : isActive ? (
                <span className="relative flex h-2 w-2 mx-1.25 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
              ) : (
                <div className="h-2 w-2 mx-1.25 rounded-full bg-slate-800 border border-slate-700 shrink-0" />
              )}
              
              <span className="truncate">{step}</span>
            </div>
          );
        })}
      </div>

    </div>
  );
}