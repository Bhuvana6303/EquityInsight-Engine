"use client";

import { useState, useEffect } from "react";
import ReportCard from "./ReportCard";
import Loading from "./Loading";

type Tab = "single" | "compare";

interface HistoryItem {
  id: string;
  type: Tab;
  title: string;
  data: any; // Single report or [report1, report2]
  timestamp: number;
}

const SUGGESTIONS = ["NVIDIA", "Tesla", "Apple", "Microsoft"];

export default function CompanyForm() {
  const [activeTab, setActiveTab] = useState<Tab>("single");
  const [company, setCompany] = useState("");
  const [company1, setCompany1] = useState("");
  const [company2, setCompany2] = useState("");
  
  const [singleReport, setSingleReport] = useState<any>(null);
  const [compareReports, setCompareReports] = useState<[any, any] | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
  try {
    const stored = localStorage.getItem("equityinsight_history");

    if (stored) {
      setHistory(JSON.parse(stored));
    }
  } catch (e) {
    console.error("Failed to load search history:", e);
  }
}, []);
    

  // Save history helper
  const saveHistory = (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem("equityinsight_history", JSON.stringify(newHistory));
    } catch (e) {
      console.error("Failed to save search history:", e);
    }
  };

  // Add search to history
  const addToHistory = (type: Tab, title: string, data: any) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      title,
      data,
      timestamp: Date.now(),
    };
    // Keep max 8 items, remove duplicates of the same title
    const filtered = history.filter((item) => item.title.toLowerCase() !== title.toLowerCase());
    saveHistory([newItem, ...filtered].slice(0, 8));
  };

  // Perform single company analysis
  const analyzeSingle = async (companyName: string) => {
    const name = companyName.trim();
    if (!name) return setError("Please enter a company name.");

    setLoading(true);
    setError(null);
    setSingleReport(null);
    setCompareReports(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: name }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || `Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setSingleReport(data);
      addToHistory("single", data.company, data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to analyze the company. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Perform dual company comparison
  const analyzeCompare = async () => {
    const name1 = company1.trim();
    const name2 = company2.trim();
    if (!name1 || !name2) {
      return setError("Please enter two company names to compare.");
    }

    setLoading(true);
    setError(null);
    setSingleReport(null);
    setCompareReports(null);

    try {
      const responses = await Promise.all([
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ company: name1 }),
        }),
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ company: name2 }),
        }),
      ]);

      // Check errors
      for (const res of responses) {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `Request failed with status ${res.status}`);
        }
      }

      const [data1, data2] = await Promise.all(responses.map((r) => r.json()));
      const compareResult: [any, any] = [data1, data2];
      
      setCompareReports(compareResult);
      addToHistory("compare", `${data1.company} vs ${data2.company}`, compareResult);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to conduct comparison. Please check inputs.");
    } finally {
      setLoading(false);
    }
  };

  // Load an item from history
  const loadHistoryItem = (item: HistoryItem) => {
    setError(null);
    setActiveTab(item.type);
    if (item.type === "single") {
      setSingleReport(item.data);
      setCompareReports(null);
      setCompany(item.title);
    } else {
      setCompareReports(item.data);
      setSingleReport(null);
      if (item.data[0] && item.data[1]) {
        setCompany1(item.data[0].company);
        setCompany2(item.data[1].company);
      }
    }
  };

  // Clear search history
  const clearHistory = () => {
    saveHistory([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: Sidebar Console */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Search Panel Card */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold tracking-tight text-white mb-4">
            Research Console
          </h2>

          {/* Mode Switcher Tabs */}
        <div className="mb-5 grid grid-cols-2 rounded-lg border border-white/10 p-1 transition-colors duration-300 hover:border-white/20">
            <button
              onClick={() => {
                setActiveTab("single");
                setError(null);
              }}
              className={`py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === "single"
                  ? "bg-teal-600 text-white shadow-lg shadow-black/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Single Research
            </button>
            <button
              onClick={() => {
                setActiveTab("compare");
                setError(null);
              }}
              className={`py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === "compare"
                  ? "bg-teal-600 text-white shadow-lg shadow-black/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Compare Companies
            </button>
          </div>

          {/* Inputs Section */}
          <div className="space-y-4">
            {activeTab === "single" ? (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Enter a company name (e.g. Apple)"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && analyzeSingle(company)}
                  className="w-full bg-[#2A2F36] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/40 transition-all placeholder-slate-400"
                  aria-label="Company name"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <span className="text-[10px] font-bold">A</span>
                  </div>
                  <input
                    type="text"
                    placeholder="First Company"
                    value={company1}
                    onChange={(e) => setCompany1(e.target.value)}
                    className="w-full bg-[#2A2F36] border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/40 transition-all placeholder-slate-400"
                    aria-label="First company name"
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <span className="text-[10px] font-bold">B</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Second Company"
                    value={company2}
                    onChange={(e) => setCompany2(e.target.value)}
                    className="w-full bg-[#2A2F36] border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/40 transition-all placeholder-slate-400"
                    aria-label="Second company name"
                  />
                </div>
              </div>
            )}

            {/* Run Button */}
            <button
              onClick={() => (activeTab === "single" ? analyzeSingle(company) : analyzeCompare())}
              disabled={
                loading ||
                (activeTab === "single" ? !company.trim() : !company1.trim() || !company2.trim())
              }
              className="w-full mt-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-black/20 text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Analyzing Company...
                </>
              ) : (
                <>
                  <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                  {activeTab === "single" ? "Analyze Company" : "Compare Companies"}
                </>
              )}
            </button>
          </div>

          {/* Quick-Select Suggestions */}
          {activeTab === "single" && (
            <div className="mt-5 pt-4 border-t border-slate-900/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Popular Companies
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((sug) => (
                  <button
                    key={sug}
                    onClick={() => {
                      setCompany(sug);
                      analyzeSingle(sug);
                    }}
                    disabled={loading}
                    className="text-xs bg-[#2A2F36] border border-white/10 text-slate-300 px-2.5 py-1 rounded-md hover:border-white/20 hover:bg-[#2A2F36]/80 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* History Panel Card */}
        {history.length > 0 && (
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Recent Analyses
              </h3>
              <button
                onClick={clearHistory}
                className="text-[10px] text-rose-400 hover:text-rose-300 font-semibold transition-colors cursor-pointer"
              >
                Clear History
              </button>
            </div>
            
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {history.map((item) => {
                const isSingle = item.type === "single";
                const score = isSingle ? item.data.score : null;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => loadHistoryItem(item)}
                    className="w-full text-left bg-[#2A2F36]/60 hover:border-white/10 border border-white/10 rounded-xl p-3 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                  >
                    <div className="truncate">
                      <span className="font-semibold text-xs text-slate-200 group-hover:text-teal-400 transition-colors block truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-slate-500 block mt-0.5">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isSingle && score !== null && (
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                          score >= 75 
                            ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400" 
                            : score >= 50 
                            ? "bg-amber-500/10 border-amber-500/25 text-amber-400" 
                            : "bg-rose-500/10 border-rose-500/25 text-rose-400"
                        }`}>
                          {score}
                        </span>
                      )}
                      
                      <span className="text-slate-600 group-hover:text-teal-400 transition-colors">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        
      </div>

      {/* RIGHT COLUMN: Results Display Panel */}
      <div className="lg:col-span-8">
        
        {loading && <Loading />}

        {error && (
          <div className="glass-card border-rose-500/20 bg-rose-950/5 p-6 text-center animate-fade-in">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-4">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-white mb-2">Analysis Failed</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto">{error}</p>
          </div>
        )}

        {!loading && !error && !singleReport && !compareReports && (
          <div className="glass-card p-10 text-center flex flex-col items-center justify-center min-h-[450px]">
            {/* Holographic style logo indicator */}
           <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/10 to-emerald-500/10 text-teal-400 border border-teal-500/20 shadow-inner mb-6 transition-all duration-300">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
               Start Your Investment Analysis
            </h3>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed mb-6">
                Enter a company name to generate an AI-powered investment report with business insights, financial analysis, risk assessment, and investment recommendations.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
              Real-time Analysis Ready
            </div>
          </div>
        )}

        {/* Single Report View */}
        {!loading && !error && singleReport && (
          <ReportCard report={singleReport} />
        )}

        {/* Side-by-side Compare View */}
        {!loading && !error && compareReports && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-sm uppercase tracking-wider text-teal-400">
                 Side-by-Side Company Comparison
              </h3>
              <span className="text-xs text-slate-500">
                Direct contrast analysis
              </span>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
              <ReportCard report={compareReports[0]} isComparison={true} />
              <ReportCard report={compareReports[1]} isComparison={true} />
            </div>
          </div>
        )}

      </div>

    </div>
  );
}