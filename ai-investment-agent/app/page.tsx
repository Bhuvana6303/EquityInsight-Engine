import Header from "@/components/Header";
import CompanyForm from "@/components/CompanyForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">

      <Header />

      <section className="max-w-5xl mx-auto px-6 py-12">

        <CompanyForm />

      </section>

      <Footer />

    </main>
  );
}