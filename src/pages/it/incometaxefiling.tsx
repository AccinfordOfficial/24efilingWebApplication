import { useState } from "react";
import {
  User,
  Clock,
  FileText,
  Shield,
  CheckCircle,
  Star,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Comprehensive Compliance",
    desc: "Stay compliant with annual business tax filing and avoid penalties and audits."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Accurate Tax Reporting",
    desc: "Ensure accurate reporting of your business income, expenses, and tax liability."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Timely Filing",
    desc: "Meet deadlines with efficient preparation and expert assistance."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Professional Support",
    desc: "Get expert help for documentation, calculations, and filing."
  },
];

const processSteps = [
  {
    step: 1,
    title: "Gather Financial Documents",
    desc: "Compile income statements, expense reports, balance sheets, and tax payment receipts."
  },
  {
    step: 2,
    title: "Determine Applicable Tax Forms",
    desc: "Select correct ITR forms based on your business type (e.g., ITR-3 for individuals with business income, ITR-6 for companies)."
  },
  {
    step: 3,
    title: "Calculate Tax Liability",
    desc: "Compute tax dues considering exemptions, deductions, and advance tax paid."
  },
  {
    step: 4,
    title: "Prepare Tax Returns",
    desc: "Fill the relevant forms accurately and cross-verify all entries."
  },
  {
    step: 5,
    title: "Upload and Submit Returns",
    desc: "Submit your returns online via the official income tax portal."
  },
  {
    step: 6,
    title: "Verify Your Return",
    desc: "Complete the e-verification process to validate your filing."
  },
];

const faqs = [
  {
    q: "Which businesses are required to file tax returns?",
    a: "All registered businesses, including proprietorships, partnerships, LLPs, and companies, must file returns annually."
  },
  {
    q: "What is the deadline for business tax filing?",
    a: "Typically October 31 for companies and September 30 for individuals/businesses without audit requirements."
  },
  {
    q: "What if I miss the filing deadline?",
    a: "Late filing attracts penalties and interest. It is advisable to file at the earliest to reduce liabilities."
  },
  {
    q: "Can I revise a filed business tax return?",
    a: "Yes, returns can be revised within the prescribed period following the tax department guidelines."
  },
];

const testimonials = [
  {
    name: "Anil Shah",
    business: "Shah Industries",
    comment: "Professional assistance made tax filing simple and hassle-free.",
    rating: 5,
  },
  {
    name: "Neha Gupta",
    business: "Gupta Traders",
    comment: "Expert guidance helped us meet deadlines and avoid penalties.",
    rating: 5,
  },
];

const documents = [
  "Financial Statements (P&L, Balance Sheet)",
  "Bank Statements",
  "Tax Payment Challans",
  "Purchase and Sales Records",
  "Audit Reports (if applicable)",
];

export default function BusinessTaxFiling() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center"></div>
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                Business Tax Filing 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow">
                Business <span className="text-yellow-300">Tax Filing</span>
              </h1>
              <p className="mb-6 drop-shadow">
                Ensure your business is compliant with tax filing requirements. Get expert guidance on documentation, calculations, and submission.
              </p>
              <ul className="mb-6 space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    {b.icon}
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6 flex items-center gap-4">
                <span className="text-3xl">₹4999</span>
                <span className="line-through ml-3 text-blue-200">₹9999</span>
                <span className="ml-3 bg-green-500 text-white rounded px-3 py-1 text-xs font-semibold">50% OFF</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href="https://wa.me/918187044222" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 rounded-lg text-white font-semibold shadow-lg hover:bg-green-700">
                  <Phone size={20} /> Get Consultation
                </a>
                <a href="mailto:info@domain.com" className="inline-flex items-center gap-2 px-6 py-2 bg-white/25 rounded-lg text-white font-semibold shadow-lg hover:bg-white/40">
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-1 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (250+ Reviews)
              </div>
            </div>

            <div className="w-full lg:w-96">
              <div className="relative bg-white rounded-3xl border border-blue-100 shadow-xl p-8 animate-fade-in">
                <h2 className="text-center text-xl mb-6 text-blue-900 font-bold">Request a Callback</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! We will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input type="text" name="name" placeholder="Your Name" required className="w-full px-4 py-3 rounded border border-blue-100 focus:outline-none focus:ring focus:ring-blue-300" />
                  <input type="email" name="email" placeholder="Email" required className="w-full px-4 py-3 rounded border border-blue-100 focus:outline-none focus:ring focus:ring-blue-300" />
                  <input type="tel" name="phone" placeholder="Mobile Number" required className="w-full px-4 py-3 rounded border border-blue-100 focus:outline-none focus:ring focus:ring-blue-300" />
                  <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-500 py-3 rounded text-white font-bold flex justify-center items-center gap-2 hover:from-blue-700 hover:to-blue-600 transition">
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl mb-10 drop-shadow">Business Tax Filing Process</h2>
            <ol className="max-w-3xl mx-auto border-l-4 border-blue-400 pl-8 space-y-10">
              {processSteps.map((step) => (
                <li key={step.step} className="relative pl-10">
                  <span className="absolute -left-8 top-0 h-8 w-8 flex items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900">{step.step}</span>
                  <h3 className="text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-blue-200">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl mb-10 drop-shadow">Documents Required</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {documents.map((doc, idx) => (
                <div key={idx} className="bg-white/25 rounded p-6 flex items-center gap-4 cursor-pointer hover:bg-white/40 transition">
                  <FileText size={26} className="text-yellow-400" />
                  <span className="text-white">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4">
          <h2 className="text-center text-3xl mb-10">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border rounded shadow overflow-hidden">
                <button
                  className="w-full text-left px-6 py-4 flex justify-between items-center font-semibold bg-white hover:bg-gray-50 transition"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {faq.q}
                  <ChevronDown className={faqOpen === idx ? "rotate-180 transition" : "transition"} />
                </button>
                {faqOpen === idx && <div className="px-6 py-4">{faq.a}</div>}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl mb-10 drop-shadow">Client Testimonials</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/25 rounded p-6 shadow cursor-pointer hover:bg-white/40 transition">
                  <div className="mb-2 flex gap-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
