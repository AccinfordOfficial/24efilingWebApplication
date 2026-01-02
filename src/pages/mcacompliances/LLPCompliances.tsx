import { useState } from "react";
import {
  Users, CalendarCheck, FileText, CheckCircle, ShieldCheck, BadgeCheck, Star, Phone, Mail, ChevronDown, ArrowRight
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';

// LLP Benefits (All shades of blue for color harmony)
const benefits = [
  {
    icon: <Users size={28} className="text-blue-600 drop-shadow" />,
    title: "Separate Legal Entity",
    desc: "LLP enjoys distinct legal status, safeguarding partners' liabilities."
  },
  {
    icon: <BadgeCheck size={28} className="text-blue-500" />,
    title: "No Minimum Capital",
    desc: "Flexibility in capital structuring for innovative businesses."
  },
  {
    icon: <ShieldCheck size={28} className="text-blue-800" />,
    title: "Limited Liability",
    desc: "Partners' liabilities are restricted to their capital contributions."
  },
  {
    icon: <CalendarCheck size={28} className="text-yellow-400" />,
    title: "Easy Compliance",
    desc: "Streamlined annual filing & compliance with MCA."
  }
];

// LLP Annual Compliance Steps (Use same blue as other key sections)
const processSteps = [
  {
    step: 1,
    title: "Data Collection",
    desc: "Gather business records, financial statements, and previous compliance documents."
  },
  {
    step: 2,
    title: "Form Preparation",
    desc: "Prepare required forms (Form 8 & Form 11) as per LLP Act."
  },
  {
    step: 3,
    title: "Online MCA Filing",
    desc: "File compliance documents on MCA portal with digital signature."
  },
  {
    step: 4,
    title: "Confirmation & Acknowledgement",
    desc: "Receive official compliance acknowledgement from ROC."
  }
];

const faqs = [
  {
    q: "When is LLP Annual Return due?",
    a: "Form 11 (Annual Return) must be filed within 60 days after the end of the financial year."
  },
  {
    q: "Is audit mandatory for LLP?",
    a: "Audit is mandatory if turnover exceeds ₹40 lakh or annual contribution exceeds ₹25 lakh."
  },
  {
    q: "Can partners change in LLP?",
    a: "Partners can be added/removed by submitting Form 4 to ROC."
  },
  {
    q: "What are the penalties for non-compliance?",
    a: "LLPs face fines and potential disqualification for late or missed filings."
  }
];

const testimonials = [
  {
    name: "Shilpa Reddy",
    business: "Reddy Solutions LLP",
    comment:
      "Their compliance team transformed our annual filings into a seamless, well-guided experience.",
    rating: 5
  },
  {
    name: "Devansh Malhotra",
    business: "DeepThink LLP",
    comment:
      "Highly reliable, supportive throughout. Quick and effective compliance service!",
    rating: 5
  }
];

const documents = [
  "LLP Agreement",
  "Partners' PAN & Aadhaar",
  "Registered Office Proof",
  "Financial Statements (Balance Sheet & P&L)",
  "Previous Year Compliance Docs",
  "Digital Signature Certificate"
];

const sampleCertificateUrl =
  "https://www.24efiling.com/assets/sample-llp-certificate.png";

const LLPCompliances = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-500 overflow-hidden shadow-xl">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left: Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-2 shadow backdrop-blur">
                LLP Annual Compliances 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                LLP <span className="text-yellow-300">Compliances</span> &amp; Filing
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Expert CA-led compliance for Limited Liability Partnerships. Fast filing, transparent pricing, and legal protection.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-200" /> Annual Return (Form 11)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-200" /> Statement of Accounts (Form 8)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-200" /> Digital Signature Filing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-200" /> ROC Compliance Support
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-200" /> CA Consultation & Guidance
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹3,999</span>
                <span className="line-through text-blue-200">₹6,999</span>
                <span className="bg-green-500/90 text-white px-3 py-1 rounded text-xs font-semibold shadow">45% OFF</span>
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition"
                >
                  <Phone size={20} /> Free Compliance Consult
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="flex items-center gap-2 text-yellow-200 text-sm font-semibold">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (150+ reviews)
              </div>
            </div>
            {/* Right: CTA Card */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white/90 rounded-3xl shadow-2xl p-8 border-4 border-blue-100 backdrop-blur-2xl animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-800 mb-2 text-center">Start LLP Compliance</h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! Our team will contact you soon.");
                  }}
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-900 hover:to-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="mt-5 text-xs text-gray-500 text-center">
                  <Star size={14} className="inline-block text-yellow-400 mr-1" />
                  100% Secure & Confidential
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-700 text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm border-4 border-white">
                  Fast Compliance Filing
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>
                  Need help?{" "}
                  <a href="tel:+918187044222" className="text-blue-600 underline">
                    Call +91 81870 44222
                  </a>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-gradient-to-br from-blue-700 to-blue-500 py-16 shadow-xl">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              Why LLP Compliance Matters?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-3 border border-blue-400 hover:scale-105 hover:bg-white/20 backdrop-blur-lg transition-all duration-300 group cursor-pointer"
                >
                  <div className="mb-2 animate-bounce-slow group-hover:scale-125 transition">{b.icon}</div>
                  <div className="font-bold text-white text-lg text-center">{b.title}</div>
                  <div className="text-blue-100 text-center">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About LLP Section */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-100">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">
              What is an LLP?
            </h2>
            <p className="text-blue-800 mb-3 text-lg">
              A Limited Liability Partnership is a corporate business form enabling professional expertise and entrepreneurial initiative with limited liability of partners, organized and maintained under the LLP Act, 2008.
            </p>
            <ul className="list-disc pl-6 text-blue-700 space-y-1">
              <li>Flexible management & structure</li>
              <li>Limits personal liability</li>
              <li>Simplified compliance</li>
              <li>No restrictions on number of partners</li>
              <li>Preferred for startups & consulting firms</li>
            </ul>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-gradient-to-r from-blue-700 to-blue-400 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">LLP Compliance Process</h2>
            <ol className="max-w-3xl mx-auto space-y-10">
              {processSteps.map((step) => (
                <li key={step.step} className="flex items-center gap-6">
                  {/* Stepper */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-yellow-400 border-4 border-white text-blue-800 shadow-lg font-bold text-xl">
                      {step.step}
                    </div>
                  </div>
                  {/* Step Content */}
                  <div>
                    <div className="font-bold text-white text-lg mb-1 tracking-wide">{step.title}</div>
                    <div className="text-blue-100 text-base">{step.desc}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Certificate */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-100 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-blue-800 mb-4">
                Sample LLP Compliance Certificate
              </h2>
              <p className="text-blue-800 mb-3">
                Post-compliance, receive the official ROC certificate for proof of timely annual filing and statutory compliance.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Accepted by banks & government authorities</li>
                <li>Ensures legal protection & recognition</li>
                <li>Builds credibility for your LLP</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src={sampleCertificateUrl}
                  alt="Sample LLP Certificate"
                  className="rounded-lg border-4 border-blue-100 shadow-2xl w-full max-w-xs hover:scale-105 transition"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-gradient-to-r from-blue-700 to-blue-400 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              Documents Needed
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {documents.map((doc, i) => (
                <li
                  key={i}
                  className="bg-white/10 rounded-xl shadow-lg p-6 flex items-center gap-4 border border-blue-400 hover:bg-white/20 hover:scale-105 backdrop-blur-sm transition-all duration-300 group"
                >
                  <FileText size={26} className="text-yellow-300 group-hover:scale-125 transition" />
                  <span className="text-white font-medium">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-blue-100 shadow-lg overflow-hidden"
              >
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-900 focus:outline-none text-lg transition hover:bg-blue-50"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {faq.q}
                  <ChevronDown
                    size={22}
                    className={`transition-transform ${faqOpen === idx ? "rotate-180" : ""}`}
                  />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-4 text-blue-700 text-base animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-gradient-to-br from-blue-700 to-blue-500 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              What Our LLP Clients Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 border border-blue-400 hover:bg-white/20 hover:scale-105 backdrop-blur-lg transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={20} className="text-yellow-300" />
                    ))}
                  </div>
                  <div className="text-white font-medium mb-1 text-lg">{t.comment}</div>
                  <div className="text-blue-100 text-base">{t.name} - {t.business}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-4 py-16">
          <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl shadow-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">
                Ready for Hassle-free LLP Compliance?
              </h2>
              <p className="text-blue-100 mb-4 text-lg">
                Get expert CA support, annual filing, and ROC compliance—easy, secure, and affordable.
              </p>
              <a
                href="https://wa.me/918187044222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg text-lg transition"
              >
                <Phone size={24} /> Start Now on WhatsApp
              </a>
            </div>
            <div className="flex-1 flex justify-center">
              <img
                src={ProprietorshipImage}
                alt="LLP Compliance Registration"
                className="w-72 md:w-96 rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {/* Animations */}
      <style>{`
        .animate-bounce-slow {
          animation: bounce 2.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0);}
          50% { transform: translateY(-10px);}
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) both;
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(40px);}
          100% { opacity: 1; transform: translateY(0);}
        }
        .animate-fade-in {
          animation: fadeIn 0.5s both;
        }
        @keyframes fadeIn {
          from { opacity: 0;}
          to { opacity: 1;}
        }
        .backdrop-blur-lg { backdrop-filter: blur(8px);}
        .backdrop-blur-sm { backdrop-filter: blur(2px);}
        .backdrop-blur-2xl { backdrop-filter: blur(28px);}
      `}</style>
    </>
  );
};

export default LLPCompliances;
