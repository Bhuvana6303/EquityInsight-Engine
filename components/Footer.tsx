export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-slate-600/40 bg-[#232526]/90 py-8 text-slate-400 backdrop-blur-lg">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm md:flex-row">

        {/* Brand */}

        <div>

          <span className="bg-gradient-to-r from-white via-slate-200 to-teal-400 bg-clip-text font-semibold text-transparent">
            EquityInsight Engine
          </span>

          <span className="ml-2 text-slate-400">
            • AI Investment Research Agent
          </span>

        </div>

        {/* Tech Stack */}

        <div className="flex items-center gap-2 text-xs text-slate-400">

          <span>Next.js</span>

          <span>•</span>

          <span>React</span>

          <span>•</span>

          <span>TypeScript</span>

          <span>•</span>

          <span>Tailwind CSS</span>

          <span>•</span>

          <span className="font-semibold text-teal-400">
            Gemini AI
          </span>

        </div>

        {/* Copyright */}

        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} EquityInsight Engine
        </div>

      </div>

    </footer>
  );
}