import { useState } from "react";
import {
  User,
  Shield,
  CheckCircle,
  Star,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  FileText,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: <User size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "For Firms, LLPs & AOPs",
    desc: "Suitable for Partnership firms, LLPs, Association of Persons, Body of Individuals, and other entities.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Comprehensive Reporting",
    desc: "Includes detailed disclosures of business income, foreign assets, and audit information.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "No Annexures Required",
    desc: "No physical documents need to be attached with the return online.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Identify Eligibility",
    desc: "Applicable for firms, LLPs, AOPs, BOIs, and other specified entities excluding companies.",
  },
  {
    step: 2,
    title: "Collect Documents",
    desc: "Collect books of accounts, audit reports (if applicable), Form 26AS and other relevant records.",
  },
  {
    step: 3,
    title: "Login to Income Tax Portal",
    desc: "Access https://www.incometax.gov.in with valid credentials.",
  },
  {
    step: 4,
    title: "Select ITR-5 Form",
    desc: "Fill out business and other income details, audit info, and asset details carefully.",
  },
  {
    step: 5,
    title: "Validate and Submit",
    desc: "Review all entries, validate, and submit before due date to avoid penalties.",
  },
  {
    step: 6,
    title: "E-Verify Return",
    desc: "Complete verification via Aadhaar OTP, net banking, or submit ITR-V by mail.",
  },
];

const faqs = [
  {
    q: "Who should file ITR-5?",
    a: "Partnership firms, LLPs, AOPs, BOIs, etc., excluding companies.",
  },
  {
    q: "Is audit report required for ITR-5?",
    a: "If accounts are liable for audit under the Income Tax Act, audit details must be furnished.",
  },
  {
    q: "Are physical documents required to be attached?",
    a: "No, no physical annexures should be attached with the return online.",
  },
  {
    q: "What are the deadlines for filing ITR-5?",
    a: "31st July for non-audit cases and 31st October for audit cases.",
  },
];

const testimonials = [
  {
    name: "Ramesh Gupta",
    business: "Gupta & Sons LLP",
    comment: "ITR-5 filing made easy and efficient with expert guidance.",
    rating: 5,
  },
  {
    name: "Suman Das",
    business: "Das Enterprises",
    comment: "Professional assistance in reporting and verification process.",
    rating: 5,
  },
];

const documents = [
  "Books of Accounts",
  "Audit reports (if applicable)",
  "Form 26AS",
  "PAN and Aadhaar cards",
  "Bank Statements",
];

export default function ITR5() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-pattern.jpg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                ITR-5 Filing
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                File Your Income Tax Return <span className="text-yellow-300">ITR-5</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                Suitable for firms, LLPs, AOPs, BOIs and other entities excluding companies.
              </p>
              <ul className="mb-6 space-y-4">
                {benefits.map(({ icon, title, desc }, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    {icon}
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">₹1399</span>
                <span className="line-through text-blue-200">₹3499</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs font-semibold text-white">
                  60% OFF
                </span>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187222"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 px-6 py-2 rounded-lg font-semibold shadow-md text-white hover:bg-green-700"
                >
                  <Phone size={20} /> Get Consultation
                </a>
                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-lg font-semibold shadow-md text-white hover:bg-white/30"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (350+ Reviews)
              </div>
            </div>
            <div className="w-full lg:w-96">
              <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-8 animate-fade-in relative">
                <h2 className="text-center font-bold text-xl mb-6 text-blue-900">Request Callback</h2>
                <form
                  onSubmit={e => {
                    e.preventDefault();
                    alert("Thank you! We will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full rounded-xl border border-blue-100 px-4 py-3 focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full rounded-xl border border-blue-100 px-4 py-3 focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    required
                    className="w-full rounded-xl border border-blue-100 px-4 py-3 focus:ring-2 focus:ring-blue-300"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 hover:brightness-110 shadow-lg transition"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white rounded-full px-5 py-1 font-bold shadow-lg border border-white text-sm">
                  Expert Help
                </div>
                <div className="mt-5 text-center text-gray-500 text-xs">
                  100% Confidential & Secure
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-3xl font-bold mb-10 text-center drop-shadow">ITR-5 Filing Process</h2>
            <ol className="max-w-xl mx-auto border-l-4 border-yellow-400 pl-8 space-y-8 text-yellow-100">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative">
                  <span className="absolute left-[-40px] top-0 w-9 h-9 bg-yellow-400 rounded-full text-blue-900 font-bold flex items-center justify-center shadow-lg text-lg">
                    {step}
                  </span>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-100 text-3xl font-bold mb-10 text-center drop-shadow">Documents Required</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {documents.map((doc, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg cursor-pointer hover:bg-white/30 transition">
                  <FileText size={26} className="mb-3 text-yellow-400" />
                  <p>{doc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="container mx-auto px-4">
          <h2 className="text-white text-3xl font-bold mb-10 text-center drop-shadow">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                  className="w-full flex justify-between items-center p-4 font-semibold text-black hover:bg-gray-100 transition"
                >
                  {q}
                  <ChevronDown className={`${faqOpen === idx ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === idx && <div className="p-4 text-black">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-3xl font-bold mb-10 text-center drop-shadow">What Our Clients Say</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg cursor-pointer shadow transition hover:bg-white/30">
                  <div className="flex mb-3 space-x-1">
                    {Array(rating).fill(null).map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 text-yellow-200 font-semibold">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .animate-bounce-slow {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0);}
          50% { transform: translateY(-8px);}
        }
        .animate-fade-in {
          animation: fadeIn 600ms ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0;}
          to { opacity:1;}
        }
      `}</style>
    </>
  );
}
