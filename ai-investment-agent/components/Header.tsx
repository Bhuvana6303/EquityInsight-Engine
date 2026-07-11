export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-10 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h1 className="text-5xl font-bold">
          📈 AI Investment Research Agent
        </h1>

        <p className="mt-5 text-xl text-blue-100">
          Analyze any company using Artificial Intelligence and receive
          an investment recommendation with strengths, risks,
          confidence score and AI reasoning.
        </p>

      </div>
    </header>
  );
}