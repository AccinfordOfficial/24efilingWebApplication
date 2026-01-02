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
    title: "For Companies",
    desc: "Applicable for companies other than those claiming exemption under section 11.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Detailed Reporting",
    desc: "Includes income from business, capital gains, and compliance with MAT provisions.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Mandatory Disclosures",
    desc: "Requires details of audit, depreciation, international transactions, etc.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Determine Eligibility",
    desc: "All companies except those claiming exemption under section 11 (charitable trusts) must file ITR-6.",
  },
  {
    step: 2,
    title: "Prepare Financial Statements",
    desc: "Maintain proper books of account, profit & loss and balance sheet.",
  },
  {
    step: 3,
    title: "Download and Fill ITR-6 Form",
    desc: "Use online utilities or excel utils from the income tax website.",
  },
  {
    step: 4,
    title: "Upload and Submit",
    desc: "Submit the filled ITR-6 on the Income Tax e-filing portal before the due date.",
  },
  {
    step: 5,
    title: "Verify Return",
    desc: "Complete e-verification or send signed ITR-V by post.",
  },
  {
    step: 6,
    title: "Monitor Status",
    desc: "Track your filing status and respond to any notices from the department.",
  },
];

const faqs = [
  {
    q: "Who should file ITR-6?",
    a: "All companies other than those claiming exemption under section 11 of the Income Tax Act.",
  },
  {
    q: "Is audit mandatory for ITR-6 filers?",
    a: "Yes, companies must have their books audited and submit audit reports.",
  },
  {
    q: "What are the filing deadlines?",
    a: "Generally, the deadline is 30th September for companies requiring audit.",
  },
  {
    q: "Can I revise my ITR?",
    a: "Yes, revising returns is allowed before the end of the relevant assessment year.",
  },
];

const testimonials = [
  {
    name: "Rahul Mehta",
    business: "Mehta Industries",
    comment: "Filing our ITR-6 was seamless with expert help and guidance.",
    rating: 5,
  },
  {
    name: "Priya Singh",
    business: "Singh & Co.",
    comment: "Professional service that simplified our company's tax return process.",
    rating: 5,
  },
];

const documents = [
  "Financial Statements",
  "Audit Report",
  "Form 26AS & TDS certificates",
  "Details of depreciation and international transactions",
  "Company PAN and TAN",
];

export default function ITR6() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-pattern.jpg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                ITR-6 Filing for Companies
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                File Your Income Tax Return <span className="text-yellow-300">ITR-6</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                ITR-6 is applicable for companies other than those claiming exemption under section 11.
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
                <span className="text-3xl font-bold">₹2499</span>
                <span className="line-through text-blue-200">₹5499</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs text-white font-semibold">
                  55% OFF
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
                <Star size={18} /> 4.8 (400+ Reviews)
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
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 hover:bg-blue-700 transition-shadow shadow-lg"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 rounded-full text-white px-5 py-1 font-bold shadow-lg border border-white text-sm">
                  Expert Guidance
                </div>
                <div className="mt-5 text-center text-gray-500">
                  100% Confidential & Secure
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-100 text-3xl font-bold mb-10 drop-shadow text-center">
              ITR-6 Filing Process
            </h2>
            <ol className="max-w-xl mx-auto pl-8 border-l-4 border-yellow-400 space-y-8 text-yellow-100">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative">
                  <span className="absolute left-[-40px] w-9 h-9 flex items-center justify-center bg-yellow-400 rounded-full shadow-lg text-blue-900 font-bold">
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
            <h2 className="text-yellow-100 text-3xl font-bold drop-shadow mb-10 text-center">
              Required Documents
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {documents.map((doc, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg cursor-pointer hover:bg-white/30 transition">
                  <FileText size={24} className="mb-3 text-yellow-400" />
                  <p>{doc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4">
          <h2 className="text-yellow-100 text-3xl font-bold drop-shadow mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                  className="w-full flex justify-between items-center p-4 font-semibold text-black hover:bg-gray-100 transition"
                >
                  {q}
                  <ChevronDown
                    className={`transition-transform${faqOpen === idx ? " rotate-180" : ""}`}
                  />
                </button>
                {faqOpen && faqOpen === idx && <div className="p-4">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-100 text-3xl drop-shadow mb-10 text-center font-bold">
              What Our Clients Say
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg cursor-pointer shadow transition hover:bg-white/30">
                  <div className="flex mb-3 space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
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
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-fade-in {
          animation: fadeIn 600ms ease forwards;
        }
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
