import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Income Tax Exemption",
    desc: "12A registration allows NGOs to claim tax exemption on donations and income used for charitable purposes."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Mandatory for Funding",
    desc: "Essential for NGOs to receive grants, CSR funding, and government support."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Online Application & Tracking",
    desc: "Complete the entire registration process online with real-time status updates."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Valid for 5 Years",
    desc: "12A registration is valid for 5 years with mandatory renewal to continue benefits."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Register on Income Tax E-Filing Portal",
    desc: "Create login by registering as taxpayer or NGO on the official income tax portal."
  },
  {
    step: 2,
    title: "Fill Form 10A Application",
    desc: "Complete Form 10A with details about the organization, objectives, and financials."
  },
  {
    step: 3,
    title: "Upload Required Documents",
    desc: "Attach scanned copies of trust deed, PAN, registration certificate, financial statements, etc."
  },
  {
    step: 4,
    title: "E-Verification",
    desc: "Verify application using Digital Signature Certificate (DSC) or Electronic Verification Code (EVC)."
  },
  {
    step: 5,
    title: "Await Commissioner Review",
    desc: "Tax authorities review submitted documents and may request additional information if needed."
  },
  {
    step: 6,
    title: "Receive 12A Registration Certificate",
    desc: "On approval, digitally signed certificate is issued with Unique Registration Number (URN)."
  }
];

const faqs = [
  {
    q: "What is 12A Registration?",
    a: "12A registration allows NGOs and trusts to claim income tax exemption under Sections 11 and 12 of the Income Tax Act."
  },
  {
    q: "Who can apply for 12A registration?",
    a: "Charitable trusts, societies, and non-profit companies seeking tax exemption on surplus income."
  },
  {
    q: "Is digital signature mandatory for 12A?",
    a: "Yes, online applications require DSC or EVC for authentication."
  },
  {
    q: "How long is 12A registration valid?",
    a: "Initially registered for 5 years, renewal is required to continue exemption benefits."
  }
];

const testimonials = [
  {
    name: "Kavita Joshi",
    business: "Helping Hands NGO",
    comment: "12A registration process was simplified with expert support. Timely updates and no hassles.",
    rating: 5
  },
  {
    name: "Rahul Deshmukh",
    business: "Green Earth Trust",
    comment: "Complete end-to-end guidance for filing 12A and renewals. Highly recommended!",
    rating: 5
  }
];

const documents = [
  "Trust Deed or Society Registration Certificate",
  "PAN Card of the Organization",
  "Registration Certificate issued by Charity Commissioner",
  "Financial Statement or Audit Report",
  "List of Governing Body Members/Trustees",
  "Proof of Address of Registered Office",
  "Digital Signature Certificate (DSC) of Applicant"
];

const sampleCertificateUrl = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Certificate_of_Recognition.pdf";

const Registration12A = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafd] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left: Main Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <div className="mb-4">
                <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-2 shadow backdrop-blur">
                  12A Registration 2025
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                12A Registration <span className="text-yellow-300">Online</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Obtain 12A registration to avail tax exemption benefits on donations and income of your charitable trust or NGO. Entire process is digital, fast, and supported by experts.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Income tax exemption on surplus funds
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Mandatory for government & CSR grants
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Online application & renewal process
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Professional assistance & tracking
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹2,999</span>
                <span className="line-through text-blue-200">₹5,999</span>
                <span className="bg-green-400/90 text-white px-3 py-1 rounded text-xs font-semibold shadow">50% OFF</span>
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition"
                >
                  <Phone size={20} /> Get Free Consultation
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="flex items-center gap-2 text-yellow-200 text-sm font-semibold">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (120+ reviews)
              </div>
            </div>
            {/* Right: Card */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Apply Instantly</h2>
                <form
                  className="space-y-4"
                  onSubmit={e => {
                    e.preventDefault();
                    alert('Thank you! Our team will contact you soon.');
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
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="mt-5 text-xs text-gray-500 text-center">
                  <Star size={14} className="inline-block text-yellow-400 mr-1" />
                  100% Secure & Confidential
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm border-4 border-white">
                  Fast 12A Registration
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              Benefits of 12A Registration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-3 border border-blue-400 hover:scale-105 hover:bg-white/20 transition-all duration-300 group cursor-pointer"
                >
                  <div className="mb-2 animate-bounce-slow group-hover:scale-125 transition">{b.icon}</div>
                  <div className="font-bold text-white text-lg text-center">{b.title}</div>
                  <div className="text-blue-100 text-center">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              12A Registration Process
            </h2>
            <ol className="relative border-l-4 border-blue-300 pl-12 space-y-12 max-w-3xl mx-auto">
              {processSteps.map((step) => (
                <li key={step.step} className="ml-2 relative group">
                  <div className="absolute -left-12 top-1 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-400 flex items-center justify-center font-bold text-blue-900 border-4 border-white shadow-lg text-2xl group-hover:scale-110 transition">
                    {step.step}
                  </div>
                  <div className="font-bold text-white text-lg mb-1">{step.title}</div>
                  <div className="text-blue-100 text-base">{step.desc}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sample Certificate */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Sample 12A Registration Certificate</h2>
              <p className="text-blue-800 mb-3">
                Official 12A registration certificate granted by the Income Tax Department, proving your organization’s eligibility for tax exemption.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Mandatory for claiming exemption on donations and income</li>
                <li>Proof for government and CSR funding</li>
                <li>Renewable every 5 years online</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src="/placeholder.svg"
                  alt="Sample 12A Registration Certificate"
                  className="rounded-lg border-4 border-blue-100 shadow-2xl w-full max-w-xs hover:scale-105 transition"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">Documents Required</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {documents.map((doc, i) => (
                <li
                  key={i}
                  className="bg-white/10 rounded-xl shadow-lg p-6 flex items-center gap-4 border border-blue-300 hover:bg-white/20 hover:scale-105 transition-all duration-300 group"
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
          <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-blue-100 shadow-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-800 focus:outline-none text-lg transition hover:bg-blue-50"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {faq.q}
                  <ChevronDown size={22} className={`transition-transform ${faqOpen === idx ? 'rotate-180' : ''}`} />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-4 text-blue-700 text-base animate-fade-in">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 border border-blue-300 hover:bg-white/20 hover:scale-105 transition-all duration-300 group"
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
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl shadow-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">Ready to Apply for 12A Registration?</h2>
              <p className="text-blue-100 mb-4 text-lg">
                Let our team guide you through the seamless online 12A registration process and help you avail tax exemptions for your NGO or trust.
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
                alt="12A Registration"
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
      `}</style>
    </>
  );
};

export default Registration12A;
