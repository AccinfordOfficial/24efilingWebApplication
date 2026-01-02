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
import ServiceInquiryForm from "@/components/ServiceInquiryForm";

const benefits = [
  {
    icon: <User size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Simple & Easy",
    desc: "Designed for resident individuals with salary and simple income sources.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Inclusive Income Types",
    desc: "Covers salary, one house property, bank interest, family pension, and small capital gains up to ₹1.25 Lakh.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Quick Filing",
    desc: "Straightforward filing process with pre-filled data and minimal disclosures.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Login to Income Tax Portal",
    desc: "Use your PAN and password on the official e-filing website.",
  },
  {
    step: 2,
    title: "Select Assessment Year",
    desc: "Choose the AY 2025-26 for filing your return for FY 2024-25.",
  },
  {
    step: 3,
    title: "Choose ITR-1 (Sahaj) Form",
    desc: "Form suitable for individuals with specified income types and limits.",
  },
  {
    step: 4,
    title: "Fill Personal and Income Details",
    desc: "Verify prefilled details, enter additional incomes, and deductions.",
  },
  {
    step: 5,
    title: "Validate and Submit",
    desc: "Check for errors before submitting your return online.",
  },
  {
    step: 6,
    title: "E-Verify Return",
    desc: "Complete verification via Aadhaar OTP, net banking, or physical submission.",
  },
];

const faqs = [
  {
    q: "Who can file the ITR-1 form?",
    a: "Resident individuals with total income up to ₹50 lakh with salaried income or specified sources including one house property, bank interest, family pension, and long-term capital gains up to ₹1.25 lakh.",
  },
  {
    q: "What is the due date for filing ITR-1?",
    a: "Generally on or before 31st July of the assessment year (may vary for extensions).",
  },
  {
    q: "Can I revise my filed ITR-1?",
    a: "Yes, you can file a revised return before the end of the assessment year.",
  },
  {
    q: "Is e-verification mandatory?",
    a: "Yes, ITR-1 must be verified within 30 days of filing to be valid.",
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    business: "Kumar Traders",
    comment: "ITR-1 filing was seamless and quick with expert assistance.",
    rating: 5,
  },
  {
    name: "Sneha Joshi",
    business: "Joshi Enterprises",
    comment: "Professional and easy filing experience for my salaried income tax return.",
    rating: 5,
  },
];

const documents = [
  "Form 16 issued by employer",
  "Bank statements for interest income",
  "Investment proofs for deductions",
  "PAN and Aadhaar cards",
];

export default function ITR1() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                ITR-1 (Sahaj) Filing
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                File Your Income Tax Return <span className="text-yellow-300">ITR-1</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                Simple and fast online income tax return filing for individuals with salaried income and basic income sources.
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
                <span className="text-3xl font-bold">₹699</span>
                <span className="line-through text-blue-200">₹1,999</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs font-semibold text-white">
                  65% OFF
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
                <Star size={18} /> 4.9 (500+ Reviews)
              </div>
            </div>

            <div className="w-full lg:w-[400px] flex-shrink-0">
              <ServiceInquiryForm serviceName="ITR-1 Filing" price="₹699" />
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-blue text-center text-3xl font-bold mb-10 drop-shadow-lg">
              ITR-1 Filing Process
            </h2>
            <ol className="max-w-3xl mx-auto pl-8 border-l-4 border-blue-400 space-y-10 text-white">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-[-32px] top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow-lg text-lg">
                    {step}
                  </span>
                  <div className="font-semibold text-lg mb-1">{title}</div>
                  <div>{desc}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-center text-3xl font-bold mb-10 drop-shadow-lg">
              Documents Required
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {documents.map((doc, idx) => (
                <div key={idx} className="cursor-pointer bg-white/20 rounded-lg p-6 border border-blue-300 shadow-lg hover:bg-white/30">
                  <FileText size={26} className="mb-2 text-yellow-400" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-14">
          <h2 className="text-blue-900 text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-blue-100 shadow-md overflow-hidden">
                <button
                  aria-expanded={faqOpen === idx}
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  className="w-full flex justify-between items-center px-6 py-4 font-semibold text-blue-800 hover:bg-blue-50 transition"
                >
                  {q}
                  <ChevronDown className={`${faqOpen === idx ? "rotate-180 transition" : "transition"}`} />
                </button>
                {faqOpen === idx && <div className="px-6 py-4 text-blue-700">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-3xl font-bold mb-10 text-center drop-shadow-lg">What Our Clients Say</h2>
            <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded-lg shadow-lg hover:bg-white/30 cursor-pointer transition">
                  <div className="flex gap-2 mb-4">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="text-blue-100 mt-2">{name} - {business}</p>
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
          animation: fadeIn 0.6s ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0;}
          to { opacity:1;}
        }
      `}</style>
    </>
  );
}
