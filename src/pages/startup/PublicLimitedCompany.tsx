import { useState } from 'react';
import {
  Building, Clock, FileText, CheckCircle, Star, Shield, Users, ChevronDown, ArrowRight, Phone, Mail
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';
import QuickRegistrationForm from '@/components/QuickRegistrationForm';

const benefits = [
  {
    icon: <Building size={28} className="text-blue-600" />,
    title: "Public Funding",
    desc: "Raise capital from public through share offerings."
  },
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Limited Liability",
    desc: "Shareholders' liability limited to their shareholding."
  },
  {
    icon: <FileText size={28} className="text-blue-600" />,
    title: "Transferable Shares",
    desc: "Freely transferable shares in stock exchanges."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "IPO Ready",
    desc: "Structure ready for Initial Public Offering (IPO)."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Name Approval",
    desc: "Reserve unique company name with RUN application."
  },
  {
    step: 2,
    title: "DSC & DIN",
    desc: "Obtain DSC and DIN for all directors (minimum 7)."
  },
  {
    step: 3,
    title: "Filing Documents",
    desc: "File incorporation documents with detailed MOA & AOA."
  },
  {
    step: 4,
    title: "Certificate & Compliance",
    desc: "Obtain certificate and ensure ongoing compliance."
  }
];

const faqs = [
  {
    q: "What is the minimum share capital for public company?",
    a: "Minimum authorized capital is ₹5 lakhs with minimum paid-up capital of ₹5 lakhs."
  },
  {
    q: "How many directors and shareholders are required?",
    a: "Minimum 3 directors and 7 shareholders are required for public limited company."
  },
  {
    q: "Can public company raise money from public immediately?",
    a: "No, public company needs SEBI approval and compliance before raising money from public."
  },
  {
    q: "What are the ongoing compliance requirements?",
    a: "Public companies have extensive compliance including board meetings, AGM, financial reporting, and SEBI regulations."
  }
];

const testimonials = [
  {
    name: "Mr. Arun Jindal",
    business: "Jindal Industries Ltd",
    comment: "Professional service for public company incorporation. 24efiling guided us through complex process.",
    rating: 5
  },
  {
    name: "Tech Ventures Team",
    business: "Innovation Tech Ltd",
    comment: "Excellent support for public company setup. Now we're ready for next round of funding.",
    rating: 5
  }
];

const documents = [
  "PAN cards of all directors (minimum 7)",
  "Aadhaar cards of all directors",
  "PAN cards of all subscribers (minimum 7)",
  "Address proof of registered office",
  "Board resolution and consent letters",
  "Detailed business plan and financial projections"
];

const sampleCertificateUrl = "https://www.24efiling.com/assets/sample-public-limited-certificate.png";

const PublicLimitedCompany = () => {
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
                  Public Limited Company Registration 2025
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Public Limited Company <span className="text-yellow-300">Registration</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Register your public company for large-scale business, IPO readiness, and public fundraising. Get expert CA support for compliance and documentation.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Public company incorporation with MCA
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Minimum 7 directors & 7 shareholders setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Digital Signature Certificate (DSC)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Director Identification Number (DIN)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> SEBI compliance guidance
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹25,999</span>
                <span className="line-through text-blue-200">₹45,999</span>
                <span className="bg-green-400/90 text-white px-3 py-1 rounded text-xs font-semibold shadow">43% OFF</span>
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
                <Star size={18} className="text-yellow-300" /> 4.9/5 (100+ reviews)
              </div>
            </div>
            {/* Right: Card */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <QuickRegistrationForm 
                className="w-full" 
                defaultMainService="startup" 
                defaultSubService="public-limited" 
              />
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section - Blue BG */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">Why Register a Public Limited Company?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-3 border border-blue-400 hover:scale-105 hover:bg-white/20 transition-all duration-300 group cursor-pointer"
                >
                  <div className="mb-2 animate-bounce-slow group-hover:scale-125 text-white transition">{b.icon}</div>
                  <div className="font-bold text-white text-lg text-center">{b.title}</div>
                  <div className="text-blue-100 text-center">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Public Limited Company */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">What is a Public Limited Company?</h2>
            <p className="text-blue-800 mb-3 text-lg">
              A Public Limited Company is a business entity that can raise capital from the public through share offerings. It is ideal for large-scale businesses, IPOs, and companies seeking nationwide or global expansion. Public companies are governed by strict compliance and regulatory requirements.
            </p>
            <ul className="list-disc pl-6 text-blue-700 space-y-1">
              <li>Minimum 3 directors and 7 shareholders required</li>
              <li>Shares are freely transferable and can be listed on stock exchanges</li>
              <li>Limited liability for shareholders</li>
              <li>Eligible to raise funds from public and institutional investors</li>
              <li>Mandatory compliance with SEBI and Companies Act</li>
            </ul>
          </div>
        </section>

        {/* Process Section - Blue BG */}
       <section className="bg-blue-700 py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
      Private Limited Company Incorporation Process
    </h2>
    <ol className="max-w-3xl mx-auto space-y-10">
      {processSteps.map((step) => (
        <li key={step.step} className="flex items-center gap-6">
          {/* Stepper */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 border-4 border-white text-blue-700 shadow-lg font-bold text-xl">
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


        {/* Sample Certificate */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Sample Public Company Certificate</h2>
              <p className="text-blue-800 mb-3">
                After registration, you receive a Certificate of Incorporation as proof of your public limited company’s existence and legal status.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Accepted by banks and investors</li>
                <li>Required for stock exchange listing and IPO</li>
                <li>Proof of business existence and legal recognition</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src={sampleCertificateUrl}
                  alt="Sample Public Limited Company Certificate"
                  className="rounded-lg border-4 border-blue-100 shadow-2xl w-full max-w-xs hover:scale-105 transition"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Documents Section - Blue BG */}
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
              <h2 className="text-3xl font-bold text-white mb-2">Ready to Register Your Public Limited Company?</h2>
              <p className="text-blue-100 mb-4 text-lg">Get expert CA support, fast processing, and hassle-free documentation. Start your public company journey today!</p>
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
                alt="Public Limited Company Registration"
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

export default PublicLimitedCompany;