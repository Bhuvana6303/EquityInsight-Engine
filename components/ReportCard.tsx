"use client";

import { useState, useEffect } from "react";

type Props = {
  report: {
    company: string;
    website?: string;
    industry?: string;
    businessModel?: string;
    overview: string;
    strengths: string[];
    risks: string[];
    score: number;
    confidence: number;
    recommendation: "INVEST" | "PASS" | string;
    reason: string;
  };
  isComparison?: boolean;
};

export default function ReportCard({
  report,
  isComparison = false,
}: Props) {
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [report.company]);

  const getInitials = (name: string) => {
    return name
      .split(/[\s.-]+/)
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const domain = report.website?.trim().toLowerCase();
  const logoUrl = domain
    ? `https://logo.clearbit.com/${domain}`
    : null;

  const isInvest =
    report.recommendation?.toUpperCase() === "INVEST";

  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  const scoreOffset =
    circumference -
    (report.score / 100) * circumference;

  const confidenceOffset =
    circumference -
    (report.confidence / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score >= 75)
      return "stroke-emerald-500 text-emerald-400";

    if (score >= 50)
      return "stroke-amber-500 text-amber-400";

    return "stroke-rose-500 text-rose-400";
  };

  return (
    <div
      className={`glass-card p-6 md:p-8 ${
        isComparison
          ? "w-full"
          : "max-w-4xl mx-auto"
      }`}
    >
      {/* Header */}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-800 pb-6">

        <div className="flex items-center gap-4">

          {!logoError && logoUrl ? (

            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-white p-2 shadow-inner">

              <img
                src={logoUrl}
                alt={`${report.company} logo`}
                className="max-h-full max-w-full object-contain"
                onError={() => setLogoError(true)}
              />

            </div>

          ) : (

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-600 to-emerald-500 text-xl font-bold text-white shadow-sm border border-teal-400/20">

              {getInitials(report.company)}

            </div>

          )}

          <div>

            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              {report.company}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-2">

              {report.industry && (

                <span className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-300">

                  {report.industry}

                </span>

              )}

              {domain && (

                <a
                  href={`https://${domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 transition-colors"
                >

                  {domain}

                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />

                  </svg>

                </a>

              )}

            </div>

          </div>

        </div>

        <div className="self-start sm:self-center">

          <div
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
              isInvest
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-rose-500/30 bg-rose-500/10 text-rose-400"
            }`}
          >
            {report.recommendation}
          </div>

        </div>

      </div>
            {/* Overview */}

      <div className="mt-8 space-y-6">

        <div>

          <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-teal-400">
            Company Overview
          </h3>

          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            {report.overview}
          </p>

        </div>

        {report.businessModel && (

          <div>

            <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-teal-400">
              Business Model
            </h3>

            <p className="text-sm leading-relaxed text-slate-300">
              {report.businessModel}
            </p>

          </div>

        )}

      </div>

      {/* Metrics */}

      <div className="my-8 grid grid-cols-1 gap-6 sm:grid-cols-2">

        {/* Investment Score */}

        <div className="flex items-center gap-5 rounded-xl border border-slate-800 bg-slate-900/50 p-5">

          <div className="relative h-24 w-24 shrink-0">

            <svg className="h-full w-full -rotate-90">

              <circle
                cx="48"
                cy="48"
                r={radius}
                className="fill-transparent stroke-slate-800 stroke-[8]"
              />

              <circle
                cx="48"
                cy="48"
                r={radius}
                className={`fill-transparent stroke-[8] transition-all duration-1000 ${getScoreColor(
                  report.score
                )}`}
                strokeDasharray={circumference}
                strokeDashoffset={scoreOffset}
              />

            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <span className="text-xl font-extrabold text-white">
                {report.score}
              </span>

              <span className="text-[10px] font-bold uppercase text-slate-500">
                Score
              </span>

            </div>

          </div>

          <div>

            <h4 className="text-sm font-bold text-slate-200">
              Investment Score
            </h4>

            <p className="mt-1 text-xs text-slate-400">
              AI-generated score based on business quality,
              growth potential and financial stability.
            </p>

          </div>

        </div>

        {/* Confidence */}

        <div className="flex items-center gap-5 rounded-xl border border-slate-800 bg-slate-900/50 p-5">

          <div className="relative h-24 w-24 shrink-0">

            <svg className="h-full w-full -rotate-90">

              <circle
                cx="48"
                cy="48"
                r={radius}
                className="fill-transparent stroke-slate-800 stroke-[8]"
              />

              <circle
                cx="48"
                cy="48"
                r={radius}
                className="fill-transparent stroke-teal-500 stroke-[8] transition-all duration-1000"
                strokeDasharray={circumference}
                strokeDashoffset={confidenceOffset}
              />

            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <span className="text-xl font-extrabold text-white">
                {report.confidence}%
              </span>

              <span className="text-[10px] font-bold uppercase text-slate-500">
                Confidence
              </span>

            </div>

          </div>

          <div>

            <h4 className="text-sm font-bold text-slate-200">
              Analysis Confidence
            </h4>

            <p className="mt-1 text-xs text-slate-400">
              Confidence level based on available information
              and AI reasoning.
            </p>

          </div>

        </div>

      </div>
            {/* Strengths & Risks */}

      <div className="my-8 grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Strengths */}

        <div className="rounded-xl border border-emerald-500/15 bg-emerald-950/5 p-6">

          <div className="mb-4 flex items-center gap-2 border-b border-emerald-500/10 pb-3">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">

              ✓

            </div>

            <h3 className="font-bold text-emerald-400">
              Key Strengths
            </h3>

          </div>

          <ul className="space-y-3">

            {report.strengths.map((item, index) => (

              <li
                key={index}
                className="flex items-start gap-3 text-sm text-slate-300"
              >

                <span className="mt-1 text-emerald-400">•</span>

                <span>{item}</span>

              </li>

            ))}

          </ul>

        </div>

        {/* Risks */}

        <div className="rounded-xl border border-rose-500/15 bg-rose-950/5 p-6">

          <div className="mb-4 flex items-center gap-2 border-b border-rose-500/10 pb-3">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">

              !

            </div>

            <h3 className="font-bold text-rose-400">
              Risk Factors
            </h3>

          </div>

          <ul className="space-y-3">

            {report.risks.map((item, index) => (

              <li
                key={index}
                className="flex items-start gap-3 text-sm text-slate-300"
              >

                <span className="mt-1 text-rose-400">•</span>

                <span>{item}</span>

              </li>

            ))}

          </ul>

        </div>

      </div>

      {/* Analyst Memorandum */}

      <div className="rounded-xl border border-teal-500/10 bg-teal-950/5 p-6">

        <div className="mb-3 flex items-center gap-2 border-b border-slate-800 pb-3">

          <svg
            className="h-5 w-5 text-teal-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />

          </svg>

          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-300">

            Analyst Memorandum

          </h3>

        </div>

        <p className="leading-relaxed text-slate-300 italic">

          "{report.reason}"

        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-500">

          <span>

            Recommendation:
            <span className="ml-2 font-semibold text-white">

              {report.recommendation}

            </span>

          </span>

          <span>

            {new Date().toLocaleDateString()}

          </span>

        </div>

      </div>

    </div>
  );
}