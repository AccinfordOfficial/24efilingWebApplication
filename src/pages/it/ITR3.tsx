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
    title: "For Business & Professionals",
    desc: "For individuals and HUFs having income from business or profession.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Comprehensive Reporting",
    desc: "Includes income from capital gains, business, profession, and unlisted shares.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Detailed Disclosures",
    desc: "Mandatory reporting of assets, liabilities, audit details and foreign income.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Check Eligibility",
    desc: "Individuals/HUFs with income from business/profession or director/shareholder in a company.",
  },
  {
    step: 2,
    title: "Gather Documents",
    desc: "Financial statements, audit reports, Form 26AS, bank statements, and investment proofs.",
  },
  {
    step: 3,
    title: "Login to Income Tax Portal",
    desc: "Access https://www.incometax.gov.in using your PAN and password.",
  },
  {
    step: 4,
    title: "Select ITR-3 Form",
    desc: "Enter comprehensive income details and declare audit information if applicable.",
  },
  {
    step: 5,
    title: "Review & Submit",
    desc: "Validate your data carefully and submit the return before due date.",
  },
  {
    step: 6,
    title: "E-Verfication",
    desc: "Complete e-verification to file your return successfully.",
  },
];

const faqs = [
  {
    q: "Who should file ITR-3?",
    a: "Individuals and HUFs with income from business or profession (non-presumptive), directors of companies, partners in firms.",
  },
  {
    q: "Is audit report mandatory for ITR-3 filers?",
    a: "If accounts are required to be audited under the Income Tax Act or any other law, audit details must be furnished.",
  },
  {
    q: "Can I revise a filed ITR-3?",
    a: "Yes, revisions can be done before the end of the relevant assessment year.",
  },
  {
    q: "What is the filing deadline for ITR-3?",
    a: "31st July of the assessment year for most, and 30th September for audited cases.",
  },
];

const testimonials = [
  {
    name: "Alok Verma",
    business: "Verma Enterprises",
    comment: "ITR-3 filing was comprehensive, their assistance made it simpler.",
    rating: 5,
  },
  {
    name: "Neha Kapoor",
    business: "Kapoor Traders",
    comment: "Handled complex business income filing with professional ease.",
    rating: 5,
  },
];

const documents = [
  "Income statements and balance sheets",
  "Audit reports (if applicable)",
  "Form 26AS and TDS certificates",
  "Bank statements and investment documents",
  "PAN and Aadhaar cards",
];

export default function ITR3() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.jpg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                ITR-3 Filing for Business & Professionals
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                Income Tax Return <span className="text-yellow-300">ITR-3</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                For individuals and HUFs with income from business or profession and other complex income sources.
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
                <span className="line-through text-blue-200">₹3,499</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs font-semibold text-white">
                  60% OFF
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 rounded-lg font-semibold shadow-md text-white hover:bg-green-700"
                >
                  <Phone size={20} /> Get Consultation
                </a>
                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 rounded-lg font-semibold shadow-md text-white hover:bg-white/30"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (400+ Reviews)
              </div>
            </div>

            <div className="w-full lg:w-96">
              <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-8 animate-fade-in relative">
                <h2 className="text-xl font-bold mb-6 text-center text-blue-900">Request Callback</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! We will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 focus:ring-2 focus:ring-blue-300"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:from-blue-700 hover:to-blue-600 transition-shadow shadow-lg"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-1 rounded-full font-bold shadow-lg border-4 border-white text-sm">
                  Expert Help
                </div>
                <div className="mt-5 text-center text-gray-500 text-xs">
                  100% Secure & Confidential
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-center text-3xl mb-10 font-bold drop-shadow">
              ITR-3 Filing Process
            </h2>
            <ol className="max-w-xl mx-auto pl-8 border-l-4 border-yellow-400 space-y-8 text-yellow-100">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-[-40px] top-1 w-9 h-9 rounded-full bg-yellow-400 text-blue-900 flex items-center justify-center font-bold shadow-lg text-lg">
                    {step}
                  </span>
                  <h3 className="text-lg font-bold mb-2">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-100 text-center text-3xl mb-10 font-bold drop-shadow">
              Documents Required
            </h2>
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

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-blue-900 text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 shadow-md overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                  className="w-full flex justify-between items-center px-6 py-4 font-semibold text-blue-800 hover:bg-blue-50 transition"
                >
                  {q}
                  <ChevronDown className={`transition-transform ${faqOpen === idx ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === idx && <div className="px-6 py-4">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-3xl font-bold mb-10 text-center drop-shadow">
              What Our Clients Say
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg cursor-pointer hover:bg-white/30 transition">
                  <div className="flex gap-2 mb-4">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 text-yellow-200">{name} - {business}</p>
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
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-fade-in {
          animation: fadeIn 600ms ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
