"use client";

import { useState } from "react";
import ReportCard from "./ReportCard";
import Loading from "./Loading";

export default function CompanyForm() {
  const [company, setCompany] = useState("");
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeCompany = async () => {
    const name = company.trim();
    if (!name) return setError("Please enter a company name.");

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ company: name }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || `Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred.");
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

      <input
        type="text"
        placeholder="Enter Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="w-full border rounded-lg p-3"
        aria-label="Company name"
      />

      <button
        onClick={analyzeCompany}
        disabled={loading || !company.trim()}
        className="mt-5 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Analyzing…" : "Analyze"}
      </button>

      {loading && <Loading />}

      {error && <p className="mt-4 text-red-600">{error}</p>}

      {report && <ReportCard report={report} />}
    </div>
  );
}