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
    title: "Restore GST Registration",
    desc: "Reinstate your cancelled GSTIN by filing for revocation within stipulated timelines.",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Compliance Regularization",
    desc: "Ensure all due taxes and returns are filed before revocation to avoid legal hurdles.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Timely Processing",
    desc: "Application processed generally within 30-90 days with possibility of extensions.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Professional Guidance",
    desc: "Expert assistance to prepare documents and respond to notices effectively.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Check Eligibility",
    desc: "Verify that revocation is allowed under current GST rules and timelines.",
  },
  {
    step: 2,
    title: "Application Preparation",
    desc: "Fill Form GST REG-21 with required details and prepare supporting documents.",
  },
  {
    step: 3,
    title: "Online Submission",
    desc: "Submit the application through the GST portal within 90 days of cancellation.",
  },
  {
    step: 4,
    title: "Respond to Show Cause Notice",
    desc: "If issued, submit reply within 7 days to the proper officer for consideration.",
  },
  {
    step: 5,
    title: "Processing by Officer",
    desc: "The officer reviews and after due verification can pass order allowing revocation.",
  },
  {
    step: 6,
    title: "Revocation Order",
    desc: "Receive official order in Form GST REG-22, reinstating GST registration.",
  },
];

const faqs = [
  {
    q: "Who can apply for GST revocation?",
    a: "Any taxpayer whose GST registration was cancelled by the tax officer may apply.",
  },
  {
    q: "What is the time limit for revocation application?",
    a: "Within 90 days from cancellation order; extension up to 180 days may be granted.",
  },
  {
    q: "What documents are required?",
    a: "Cancellation order, payment proof of dues, filed returns and application form.",
  },
  {
    q: "What happens if revocation is rejected?",
    a: "The registration remains cancelled, but you can file an appeal against the order.",
  },
];

const testimonials = [
  {
    name: "Anil K.",
    business: "Kumar Industries",
    comment: "Revocation process was handled professionally and my GSTIN was restored smoothly.",
    rating: 5,
  },
  {
    name: "Neha S.",
    business: "Sharma Enterprises",
    comment: "Prompt support in GST revocation helped avoid business disruption.",
    rating: 5,
  },
];

const documents = [
  "Copy of Cancellation Order",
  "Filed GST Returns",
  "Payment of dues receipts",
  "Application Form GST REG-21",
  "Reply to Show Cause Notice (if any)",
];

const sampleCertificateUrl = "https://gst.gov.in/assets/sample/revocation_certificate.pdf";

export default function GSTRevocation() {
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
                GST Revocation 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow">
                GST <span className="text-yellow-300">Revocation</span> Process
              </h1>
              <p className="mb-6 text-lg drop-shadow">
                Restore your cancelled GST registration efficiently by following the DGST revocation procedure.
              </p>
              <ul className="mb-6 space-y-4">
                {benefits.map((benefit, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    {benefit.icon}
                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p>{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6">
                <span className="text-3xl font-bold">₹3,999</span>
                <span className="ml-3 line-through text-blue-200">₹7,999</span>
                <span className="ml-3 bg-green-500 px-3 py-1 text-white rounded text-xs font-semibold">
                  50% OFF
                </span>
              </div>

              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex gap-2 items-center bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold shadow"
                >
                  <Phone size={20} /> Get Consultation
                </a>
                <a
                  href="mailto:info@domain.com"
                  className="inline-flex gap-2 items-center bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold shadow"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>

              <div className="mt-2 flex gap-2 items-center text-yellow-300 text-sm">
                <Star size={18} /> 4.9/5 (200+ Reviews)
              </div>
            </div>

            <div className="w-full lg:w-[400px]">
              <div className="relative bg-white rounded-3xl p-8 border-4 border-blue-100 shadow-xl animate-fade-in">
                <h2 className="text-center text-xl font-bold text-blue-900 mb-6">Request Callback</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! Our team will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="border-2 border-blue-100 px-4 py-3 rounded-xl w-full focus:ring-2 focus:ring-blue-300"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="border-2 border-blue-100 px-4 py-3 rounded-xl w-full focus:ring-2 focus:ring-blue-300"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    className="border-2 border-blue-100 px-4 py-3 rounded-xl w-full focus:ring-2 focus:ring-blue-300"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-3 font-bold rounded-xl shadow-lg flex items-center justify-center gap-2"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="mt-5 text-center text-xs text-gray-500">
                  <Star size={14} className="inline mr-1 text-yellow-400" />
                  100% Secure & Confidential
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-5 py-1 rounded-full border-4 border-white shadow-lg text-sm font-bold">
                  Fast Track Revocation
                </div>
              </div>

              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-700 shadow">
                Need help? <a href="tel:+918187044222" className="underline">Call +91 8187044222</a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-bold mb-10 drop-shadow">
              Revocation Process Steps
            </h2>
            <ol className="max-w-4xl mx-auto space-y-10 border-l-4 border-blue-400 pl-12">
              {processSteps.map(({ step, title, desc }) => (
                <li className="relative" key={step}>
                  <div className="absolute -left-8 top-2 w-8 h-8 text-white bg-yellow-400 rounded-full flex items-center justify-center font-bold shadow-lg">
                    {step}
                  </div>
                  <h3 className="text-white text-xl font-bold mb-1">{title}</h3>
                  <p className="text-blue-100">{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-bold mb-10 drop-shadow">
              Documents Required
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {documents.map((doc, idx) => (
                <div
                  className="bg-white/10 rounded-xl p-6 border border-blue-300 shadow-lg flex items-center gap-4 cursor-pointer"
                  key={idx}
                >
                  <FileText size={26} className="text-yellow-300" />
                  <span className="text-white font-medium">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-14">
          <h2 className="text-center text-3xl font-bold mb-8 text-blue-900">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md border border-blue-100">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-800 transition hover:bg-blue-50"
                >
                  {q}
                  <ChevronDown className={`transition-transform ${faqOpen === idx ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 py-4 text-blue-700">{a}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-bold mb-10 drop-shadow">
              What Our Clients Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div
                  className="bg-white/10 rounded-xl p-8 border border-blue-300 shadow-lg cursor-pointer"
                  key={idx}
                >
                  <div className="flex gap-2 mb-4">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-300" />
                    ))}
                  </div>
                  <p className="text-white mb-2">{comment}</p>
                  <p className="text-blue-100">{name} - {business}</p>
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
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); }
        }
        .animate-bounce-slow {
          animation: bounce 2.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0);}
          50% { transform: translateY(-10px);}
        }
      `}</style>
    </>
  );
}
