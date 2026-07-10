export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-600/40 bg-[#232526]/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 shadow-md">

            <svg
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>

          </div>

          <div>

            <h1 className="bg-gradient-to-r from-white via-slate-200 to-teal-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              EquityInsight Engine
            </h1>

            <span className="rounded-md border border-teal-500/20 bg-teal-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-teal-400">
              Research AI
            </span>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-4 text-xs">

          <div className="hidden rounded-full border border-slate-700 bg-[#2C2F33] px-3 py-1 sm:flex">

            <span className="mr-1 text-slate-400">
              Model:
            </span>

            <span className="font-semibold text-slate-200">
              Gemini 2.5 Flash
            </span>

          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">

            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>

            <span className="font-medium text-emerald-400">
              System Active
            </span>

          </div>

        </div>

      </div>
    </header>
  );
}