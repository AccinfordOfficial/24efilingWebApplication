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
    title: "For Trusts & Institutions",
    desc: "For trusts, political parties, scientific institutions, colleges, and other specified entities.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Mandatory E-Filing",
    desc: "ITR-7 must be filed electronically, ensuring transparency and compliance.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Various Income Sources",
    desc: "Covers income for charitable organizations, political parties, universities, and others.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Check Eligibility",
    desc: "Entities including trusts, political parties, universities, and scientific institutions.",
  },
  {
    step: 2,
    title: "Collect Documents",
    desc: "Maintain registration certificates, audit reports, donation receipts, and other financials.",
  },
  {
    step: 3,
    title: "Login to Income Tax Portal",
    desc: "Use the e-filing portal with correct credentials to start filing.",
  },
  {
    step: 4,
    title: "Select ITR-7 Form",
    desc: "Fill in details of income, exemptions claimed under various sections and audit information.",
  },
  {
    step: 5,
    title: "Upload & Submit",
    desc: "Validate entries and submit the form online.",
  },
  {
    step: 6,
    title: "E-Verify",
    desc: "Verify online or send signed ITR-V for completing the filing process.",
  },
];

const faqs = [
  {
    q: "Who should file ITR-7?",
    a: "Trusts, political parties, scientific research institutions, universities, and associations claiming specific exemptions.",
  },
  {
    q: "Is offline filing allowed for ITR-7?",
    a: "No, electronic filing is mandatory for ITR-7.",
  },
  {
    q: "What is the last date to file ITR-7?",
    a: "31st July for non-audit cases and 30th September for audit cases.",
  },
  {
    q: "Are audit reports required?",
    a: "Yes, audited entities must upload audit reports along with the return.",
  },
];

const testimonials = [
  {
    name: "Ramesh Gupta",
    business: "Charitable Trust",
    comment: "Filing ITR-7 was simplified with clear guidance and support.",
    rating: 5,
  },
  {
    name: "Sita Verma",
    business: "University Board",
    comment: "Professional assistance in meeting compliance for ITR-7.",
    rating: 5,
  },
];

const documents = [
  "Registration certificates",
  "Financial statements & audit reports",
  "Donation receipts",
  "PAN and Aadhaar cards",
];

export default function ITR7() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.jpg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                ITR-7 Filing
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                File Your Income Tax Return <span className="text-yellow-300">ITR-7</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                For charitable trusts, political parties, and other specified entities requiring detailed exemption reporting.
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
                <span className="text-3xl font-bold">₹1799</span>
                <span className="line-through text-blue-200">₹3999</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs text-white font-semibold">
                  55% OFF
                </span>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187044222"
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
                <Star size={18} /> 4.9 (250+ Reviews)
              </div>
            </div>
            <div className="w-full lg:w-96">
              <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-8 animate-fade-in relative">
                <h2 className="text-center text-xl font-bold mb-6 text-blue-900">Request Callback</h2>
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
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 hover:brightness-110 shadow-lg transition"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 rounded-full text-white px-5 py-1 font-bold shadow-lg border border-white text-sm">
                  Expert Help
                </div>
                <div className="mt-5 text-center text-gray-500 text-xs">100% Secure & Confidential</div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-100 text-center text-3xl font-bold mb-10 drop-shadow">
              ITR-7 Filing Process
            </h2>
            <ol className="max-w-xl mx-auto pl-8 border-l-4 border-yellow-400 space-y-8 text-yellow-100">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative">
                  <span className="absolute left-[-40px] top-0 w-9 h-9 flex items-center justify-center bg-yellow-400 rounded-full shadow-lg text-blue-900 font-bold">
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
            <h2 className="text-yellow-100 text-center text-3xl font-bold drop-shadow mb-10">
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

        {/* FAQs Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-yellow-100 text-3xl font-bold drop-shadow mb-10 text-center">Frequently Asked Questions</h2>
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
            <h2 className="text-yellow-100 text-3xl drop-shadow mb-10 text-center font-bold">What Our Clients Say</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg cursor-pointer shadow transition hover:bg-white/30">
                  <div className="flex mb-3 space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 text-yellow-300 font-semibold">{name} - {business}</p>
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
