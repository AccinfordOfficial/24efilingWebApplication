import React, { useState } from "react";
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
    title: "Mandatory Compliance",
    desc: "Filing TDS returns is crucial for compliance with Indian tax law for all deductors.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Avoid Penalties",
    desc: "Timely and accurate TDS filing helps avoid heavy penalties and legal issues.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Simple Filing Process",
    desc: "File your TDS returns online easily through official government portals.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Collect Data",
    desc: "Gather details of TDS deducted, deductee PAN, payment amount, and challans.",
  },
  {
    step: 2,
    title: "Prepare Return File",
    desc: "Generate a valid TDS return file (.xlsx or .txt) using approved formats.",
  },
  {
    step: 3,
    title: "Login to Income Tax Portal",
    desc: "Use your TAN, password and captcha to log in at https://incometax.gov.in.",
  },
  {
    step: 4,
    title: "Upload Return File",
    desc: "Upload and validate your TDS return file for errors using the portal.",
  },
  {
    step: 5,
    title: "Rectify Errors",
    desc: "Download error file (if any), rectify and re-upload the corrected file.",
  },
  {
    step: 6,
    title: "Submit & Verify",
    desc: "Submit the return and complete verification using DSC, EVC, or OTP.",
  },
];

const faqs = [
  {
    q: "What is TDS return filing?",
    a: "A quarterly statement filed by deductors detailing TDS transactions with the government.",
  },
  {
    q: "Who needs to file TDS returns?",
    a: "All entities deducting tax under various sections of the Income Tax Act.",
  },
  {
    q: "What are the due dates?",
    a: "31 July, 31 Oct, 31 Jan, and 31 May for respective quarters.",
  },
  {
    q: "What is the penalty for late filing?",
    a: "₹200 per day delay up to a maximum fine as prescribed by the Income Tax Department.",
  },
];

const testimonials = [
  {
    name: "Anil Mehta",
    business: "Mehta Enterprises",
    comment: "Thanks to expert guidance, our TDS returns were filed smoothly and timely.",
    rating: 5,
  },
  {
    name: "Pooja Singh",
    business: "Singh Consultancy",
    comment: "Highly recommended service for hassle-free TDS return filing.",
    rating: 5,
  },
];

const documents = [
  "Details of TDS deducted",
  "Deductee PAN and verification",
  "Payment challans",
  "Authorized signatory identity proof",
  "TAN and business documents",
];

export default function TDSReturnFiling() {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/hero-pattern.jpg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Side */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                TDS Return Filing
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                File Your TDS Return <span className="text-yellow-300">Online</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                Comply with Indian tax regulations by timely filing your TDS returns.
              </p>

              {/* Benefits */}
              <ul className="mb-6 space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-4">
                    {b.icon}
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pricing */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">₹1,499</span>
                <span className="line-through text-blue-200">₹3,499</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs text-white">
                  57% OFF
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 rounded-lg shadow-md font-semibold text-white hover:bg-green-700"
                >
                  <Phone size={20} /> Get Consultation
                </a>

                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 rounded-lg shadow-md font-semibold text-white hover:bg-white/30"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>

              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (hundreds of reviews)
              </div>
            </div>

            {/* Right Side - Callback Form */}
            <div className="w-full lg:w-96">
              <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-8 animate-fade-in relative">
                <h2 className="text-center text-xl font-bold mb-6 text-blue-900">
                  Request a Callback
                </h2>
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
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold flex justify-center items-center gap-2 hover:brightness-110 shadow-md transition"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="absolute top-[-1.5rem] left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-1 rounded-full border border-white shadow-lg font-bold text-sm">
                  Quick & Confidential
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
              TDS Return Filing Process
            </h2>
            <ol className="max-w-xl mx-auto border-l-4 border-yellow-400 pl-8 space-y-8 text-yellow-300">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-[-1.75rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 shadow-md text-blue-900 font-bold text-lg">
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
            <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
              Documents Required
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg p-6 cursor-pointer hover:bg-white/30 transition"
                >
                  <FileText size={26} className="mb-3 text-yellow-400" />
                  <p>{doc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-4 font-semibold text-black hover:bg-gray-100 transition"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {q}
                  <ChevronDown
                    className={`${faqOpen === idx ? "rotate-180" : ""} transition`}
                  />
                </button>
                {faqOpen === idx && <div className="p-4">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-300 text-3xl drop-shadow mb-10 text-center font-bold">
              What Our Clients Say
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg cursor-pointer shadow transition hover:bg-white/30 p-6"
                >
                  <div className="flex mb-3 space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="text-yellow-300 font-semibold mt-2">
                    {name} - {business}
                  </p>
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
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </>
  );
}
