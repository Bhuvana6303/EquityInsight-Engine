import Header from "@/components/Header";
import CompanyForm from "@/components/CompanyForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">

      <Header />

      <main className="mx-auto w-full max-w-[1600px] flex-grow px-4 py-8 md:px-6 md:py-12">

        {/* Dashboard Title */}
        <div className="mb-8 border-b border-slate-700 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Investment Research Dashboard
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Analyze companies with AI-powered insights to evaluate business
            fundamentals, risks, and investment potential.
          </p>
        </div>

        <CompanyForm />

      </main>

      <Footer />

    </div>
  );
}