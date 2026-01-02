import { useState } from 'react';
import {
  Users, Clock, FileText, Shield, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';

const benefits = [
  {
    icon: <Users size={28} className="text-indigo-600" />,
    title: "Separate Legal Entity",
    desc: "Private Limited Company is a separate legal entity with perpetual succession."
  },
  {
    icon: <Clock size={28} className="text-indigo-600" />,
    title: "Limited Liability",
    desc: "Shareholders enjoy limited liability, protecting personal assets."
  },
  {
    icon: <FileText size={28} className="text-indigo-600" />,
    title: "Easy Fundraising",
    desc: "Easier to raise funds through equity, venture capital, and loans."
  },
  {
    icon: <Shield size={28} className="text-indigo-600" />,
    title: "Regulatory Compliance",
    desc: "Must comply with Companies Act and regulatory frameworks."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Digital Signature Certificate",
    desc: "Obtain DSC for proposed directors to sign electronic documents."
  },
  {
    step: 2,
    title: "Director Identification Number",
    desc: "Apply for DIN for directors through MCA portal."
  },
  {
    step: 3,
    title: "Name Approval",
    desc: "Apply for company name approval with MCA."
  },
  {
    step: 4,
    title: "Incorporation Filing",
    desc: "Submit all incorporation documents including MoA and AoA."
  },
  {
    step: 5,
    title: "Certificate of Incorporation",
    desc: "Receive Certificate of Incorporation upon approval."
  }
];

const faqs = [
  {
    q: "What is the minimum capital requirement?",
    a: "There is no minimum capital requirement to start a Private Limited Company."
  },
  {
    q: "What are post-incorporation compliances?",
    a: "Annual filing, board meetings, audit, tax returns, and statutory compliances."
  },
  {
    q: "Can a private limited company be converted to public?",
    a: "Yes, a private limited company can be converted into a public limited one legally."
  },
  {
    q: "How many directors are needed?",
    a: "Minimum of two directors are required to form a Private Limited Company."
  }
];

const testimonials = [
  {
    name: "Rahul Mehta",
    business: "Mehta Enterprises",
    comment: "Professional and smooth incorporation process, kept us updated at every step.",
    rating: 5
  },
  {
    name: "Priya Singh",
    business: "Singh Technologies",
    comment: "Highly recommended for startup incorporations; efficient and transparent.",
    rating: 5
  }
];

const documents = [
  "PAN Card and Aadhaar Card of Directors",
  "Address Proof of Directors and Company",
  "Passport Sized Photographs",
  "Proof of Registered Office",
  "No Objection Certificate from Owner",
  "Digital Signature Certificate"
];

const sampleCertificateUrl = "https://www.24efiling.com/assets/sample-private-limited-certificate.png";

const PrivateLimitedCompliance = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-indigo-50 to-indigo-100 min-h-screen pb-16">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12 relative z-10">
            {/* Left Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold mb-3 shadow-md backdrop-blur-sm">
                Private Limited Compliances 2025
              </span>
              <h1 className="text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg tracking-wide">
                Private Limited Company <span className="text-yellow-400">Compliance</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 font-medium drop-shadow">
                Expert guidance on statutory compliances, annual filings, audit, and regulatory requirements for your Private Limited Company.
              </p>
              <ul className="mb-8 space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle size={22} className="text-yellow-400" /> Timely MCA and ROC filings
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={22} className="text-yellow-400" /> Statutory audit & accounts preparation
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={22} className="text-yellow-400" /> Board meeting and compliance calendar assistance
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={22} className="text-yellow-400" /> Tax filing & advisory by professional CAs
                </li>
              </ul>
              <div className="flex items-center gap-5 mb-8">
                <span className="text-4xl font-extrabold text-yellow-300 drop-shadow">₹7,999</span>
                <span className="line-through text-indigo-200">₹12,999</span>
                <span className="bg-green-500/90 text-white px-4 py-1 rounded text-sm font-semibold shadow-md">40% OFF</span>
              </div>
              <div className="flex flex-wrap gap-5">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition"
                >
                  <Phone size={24} /> Get Free Consultation
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-3 bg-white/25 hover:bg-white/40 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition"
                >
                  <Mail size={24} /> Email Us
                </a>
              </div>
            </div>

            {/* Right Card */}
            <div className="w-full lg:w-[420px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-10 border-4 border-indigo-100 animate-scale-up">
                <h2 className="text-xl font-bold text-indigo-900 mb-4 text-center">Start Your Compliance Journey</h2>
                <form
                  className="space-y-5"
                  onSubmit={e => {
                    e.preventDefault();
                    alert('Thank you! Our team will contact you soon.');
                  }}
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border-2 border-indigo-100 rounded-xl px-4 py-4 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full border-2 border-indigo-100 rounded-xl px-4 py-4 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    className="w-full border-2 border-indigo-100 rounded-xl px-4 py-4 focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-3"
                  >
                    Request Callback <ArrowRight size={20} />
                  </button>
                </form>
                <div className="mt-6 text-xs text-gray-600 text-center">
                  <Star size={16} className="inline-block text-yellow-400 mr-2" />
                  100% Secure & Confidential
                </div>
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-indigo-700 text-white px-8 py-3 rounded-full font-bold shadow-lg text-sm border-4 border-white">
                  Fast & Reliable Service
                </div>
              </div>
              <div className="mt-8 bg-indigo-50 rounded-xl p-5 text-center text-indigo-900 font-semibold shadow">
                Need help? <a href="tel:+918187044222" className="text-indigo-700 underline">Call +91 81870 44222</a>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-indigo-800 py-20">
          <div className="container mx-auto px-5">
            <h2 className="text-4xl font-extrabold text-white mb-14 text-center drop-shadow-lg">Key Benefits of Private Limited Company</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 hover:bg-white/20 rounded-3xl shadow-lg p-10 border border-indigo-700 hover:scale-105 transition-transform duration-300 flex flex-col items-center gap-5 cursor-pointer"
                >
                  <div className="mb-3 animate-pulse">{b.icon}</div>
                  <h3 className="text-xl font-bold text-white text-center">{b.title}</h3>
                  <p className="text-indigo-200 text-center">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-gradient-to-br from-indigo-50 to-indigo-100 py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-indigo-900 mb-12 text-center">Private Limited Company Incorporation Process</h2>
            <ol className="relative border-l-6 border-indigo-400 pl-14 max-w-3xl mx-auto space-y-12">
              {processSteps.map(step => (
                <li key={step.step} className="relative group">
                  <div className="absolute -left-10 top-1 w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center font-extrabold text-indigo-900 border-4 border-white shadow-lg transition-transform group-hover:scale-110">
                    {step.step}
                  </div>
                  <h3 className="font-extrabold text-indigo-800 mb-1">{step.title}</h3>
                  <p className="text-indigo-600">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sample Certificate */}
        <section className="container mx-auto px-6 py-16">
          <div className="bg-white rounded-3xl shadow-lg p-12 border border-indigo-100 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-indigo-900 mb-5">Sample Private Limited Company Certificate</h2>
              <p className="text-indigo-700 mb-6">
                After incorporation, you receive a Certificate of Incorporation as evidence of your company's legal existence.
              </p>
              <ul className="list-disc pl-7 space-y-2 text-indigo-700">
                <li>Recognized by banks and government departments</li>
                <li>Essential for opening bank accounts and licenses</li>
                <li>Proof of company’s registration status</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src={sampleCertificateUrl}
                  alt="Sample Private Limited Company Certificate"
                  className="w-full max-w-xs rounded-2xl border-4 border-indigo-200 shadow-2xl hover:scale-105 transition-transform"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Documents Required */}
        <section className="bg-indigo-800 py-20">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-3xl font-bold text-white mb-14 text-center drop-shadow">Required Documents</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {documents.map((doc, i) => (
                <li
                  key={i}
                  className="bg-white/10 rounded-xl shadow-lg p-6 flex items-center gap-4 border border-indigo-600 hover:bg-white/25 hover:scale-105 transition-all duration-300 group cursor-pointer"
                >
                  <FileText size={26} className="text-yellow-400 group-hover:scale-125 transition-transform" />
                  <span className="text-white font-medium">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="container mx-auto px-6 py-16 max-w-4xl">
          <h2 className="text-3xl font-extrabold text-indigo-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md border border-indigo-100 overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-5 font-semibold text-indigo-800 text-lg hover:bg-indigo-50 transition focus:outline-none"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {faq.q}
                  <ChevronDown size={22} className={`transition-transform ${faqOpen === idx ? 'rotate-180' : ''}`} />
                </button>
                {faqOpen === idx && <div className="px-6 py-4 text-indigo-700 text-base animate-fade-in">{faq.a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-indigo-700 py-20">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-4xl font-extrabold text-white mb-12 text-center drop-shadow-lg">Client Testimonials</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-3xl shadow-lg p-8 border border-indigo-600 hover:bg-white/20 hover:scale-105 transition-transform duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={22} className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white font-medium mb-3 text-lg">{t.comment}</p>
                  <p className="text-indigo-300">{t.name} - {t.business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-6 py-20">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-3xl shadow-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold text-white mb-4">Ready to Ensure Compliance?</h2>
              <p className="text-indigo-200 text-lg mb-6">
                Partner with expert CAs to manage your company's compliance swiftly and hassle-free.
              </p>
              <a
                href="https://wa.me/918187044222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold shadow-lg text-lg transition"
              >
                <Phone size={26} /> Start Now on WhatsApp
              </a>
            </div>
            <div className="flex-1 flex justify-center">
              <img
                src={ProprietorshipImage}
                alt="Private Limited Compliance"
                className="w-80 md:w-[400px] rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .animate-scale-up {
          animation: scaleUp 0.7s ease forwards;
        }
        @keyframes scaleUp {
          0% { transform: scale(0.95); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        @keyframes fadeIn {
          0% { opacity: 0;}
          100% { opacity: 1;}
        }
      `}</style>
    </>
  );
};

export default PrivateLimitedCompliance;
