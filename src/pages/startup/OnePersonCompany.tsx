import { useState } from 'react';
import {
  User, Shield, FileText, Briefcase, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';
import QuickRegistrationForm from '@/components/QuickRegistrationForm';

// OPC-specific Benefits
const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Limited Liability",
    desc: "Owner’s personal assets are protected. Risk limited to company investment."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Single Owner Structure",
    desc: "One individual controls the company. No partners or directors needed."
  },
  {
    icon: <Briefcase size={28} className="text-blue-600" />,
    title: "Separate Legal Entity",
    desc: "OPC can own property, enter contracts, and sue/be sued in its own name."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Fast Incorporation",
    desc: "Register your OPC in 7-10 working days with expert support."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Consultation & Document Collection",
    desc: "We guide you and collect director and nominee documents (Aadhaar, PAN, address proof, photo)."
  },
  {
    step: 2,
    title: "Name Reservation (SPICe+ Part A)",
    desc: "Apply for MCA approval of your company name online."
  },
  {
    step: 3,
    title: "Digital Signature & Director Identification",
    desc: "DSC and DIN will be prepared for the company's director."
  },
  {
    step: 4,
    title: "Drafting & Filing",
    desc: "Preparation and submission of Memorandum, Articles, nominee consent (INC-3), and office proofs."
  },
  {
    step: 5,
    title: "Certificate of Incorporation",
    desc: "Receive Company Incorporation Certificate with PAN, TAN, and GSTIN (if required)."
  }
];

const faqs = [
  {
    q: "What is an OPC?",
    a: "An OPC is a company registered with a single owner acting as shareholder and director. It combines the flexibility of sole ownership with corporate structure."
  },
  {
    q: "Is a nominee required?",
    a: "Yes. A nominee is mandatory and takes charge in case of death/incapacity of the owner."
  },
  {
    q: "Can an OPC be converted to a Pvt Ltd?",
    a: "Yes, OPC can be converted to Private Limited or Public Limited once turnover or capital thresholds are met."
  },
  {
    q: "Are NRIs eligible for OPC?",
    a: "Only resident Indians can form OPC. NRIs must have resided in India for at least 120 days in the previous financial year."
  }
];

const testimonials = [
  {
    name: "Anuj Bansal",
    business: "Swift Solutions OPC",
    comment: "Registration was quick and transparent. Great legal support at every step!",
    rating: 5
  },
  {
    name: "Neha Sharma",
    business: "Urban Crafts OPC Pvt Ltd",
    comment: "Guidance for name reservation and filing was smooth. All online, no hassle.",
    rating: 5
  }
];

const documents = [
  "PAN Card and Aadhaar Card of Director",
  "PAN Card and Aadhaar Card of Nominee",
  "Latest Address Proof (Utility Bill/Bank Statement) - Director & Nominee",
  "Passport Size Photographs - Director & Nominee",
  "Office Address Proof (utility bill/rental agreement/NOC)",
  "Nominee Consent - INC-3",
  "Digital Signature Certificate (DSC)",
  "Director Identification Number (DIN)"
];

const sampleCertificateUrl = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Certificate_of_Recognition.pdf";

const OPCRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafd] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <div className="mb-4">
                <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-2 shadow backdrop-blur">
                  One Person Company Registration 2025
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                One Person Company <span className="text-yellow-300">Registration Online</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Incorporate with limited liability and single owner simplicity. Fast, affordable & 100% online. Get your OPC Certificate, PAN, TAN, GSTIN and more with expert CA support.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Digital Signature (DSC) & DIN
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> OPC Certificate of Incorporation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Company PAN, TAN, GSTIN (if required)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> CA Consultation & Support
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹6,999</span>
                <span className="line-through text-blue-200">₹12,999</span>
                <span className="bg-green-400/90 text-white px-3 py-1 rounded text-xs font-semibold shadow">45% OFF</span>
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
              <QuickRegistrationForm 
                className="w-full" 
                defaultMainService="startup" 
                defaultSubService="opc" 
              />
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
              Why Register as OPC?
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

        {/* About OPC */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">What is OPC?</h2>
            <p className="text-blue-800 mb-3 text-lg">
              One Person Company (OPC) allows a single entrepreneur to reap the benefits of a company structure while keeping full ownership and enjoying limited liability.
            </p>
            <ul className="list-disc pl-6 text-blue-700 space-y-1">
              <li>Limited liability protection</li>
              <li>Separate corporate entity</li>
              <li>Fast and online registration</li>
              <li>Can be upgraded to Pvt Ltd or LLP</li>
              <li>Ideal for startups & solo founders</li>
            </ul>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              OPC Registration Process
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
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Sample Company Certificate</h2>
              <p className="text-blue-800 mb-3">
                After registration, you receive Certificate of Incorporation and PAN, TAN for your OPC—accepted by banks and required for government registrations.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Proof of business existence</li>
                <li>Mandatory for opening a current account</li>
                <li>Required in tenders and legal filings</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src="/placeholder.svg"
                  alt="Sample Company Certificate"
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
              <h2 className="text-3xl font-bold text-white mb-2">Ready to Register Your OPC?</h2>
              <p className="text-blue-100 mb-4 text-lg">
                Get expert CA/CS support, fast processing, and hassle-free documentation. Incorporate your company today!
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
                alt="OPC Registration"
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

export default OPCRegistration;
