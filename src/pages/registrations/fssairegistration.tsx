import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceInquiryForm from '@/components/ServiceInquiryForm';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Legal Food Business Operation",
    desc: "Mandatory FSSAI license ensures compliance with food safety laws, boosting consumer confidence."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Multiple License Types",
    desc: "Basic, State, or Central licenses tailored to business size, scope, and turnover."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Online Application & Tracking",
    desc: "Apply online through FoSCoS portal with real-time tracking and updates via SMS/email."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Ensures Food Safety Standards",
    desc: "Compliance with hygiene and safety standards to protect consumers and avoid penalties."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Determine License Type",
    desc: "Identify whether your business requires Basic, State, or Central FSSAI license based on turnover/activity."
  },
  {
    step: 2,
    title: "Gather Necessary Documents",
    desc: "Collect ID proof, address proof, food safety management plan, NOCs, and business licenses."
  },
  {
    step: 3,
    title: "Register on FoSCoS Portal",
    desc: "Create an account on the official FSSAI FoSCoS portal to start your license application."
  },
  {
    step: 4,
    title: "Fill FSSAI Application Form",
    desc: "Complete relevant application form (Form A for Basic, Form B for State/Central) with accurate details."
  },
  {
    step: 5,
    title: "Upload Documents & Pay Fees",
    desc: "Upload documents online and pay applicable registration fees as per license category."
  },
  {
    step: 6,
    title: "Inspection (If Applicable) & Approval",
    desc: "For State and Central licenses, inspection by FSSAI officials may be conducted before approval."
  },
  {
    step: 7,
    title: "Download FSSAI License Certificate",
    desc: "Upon approval, download your valid FSSAI license and display it at your food business premises."
  }
];

const faqs = [
  {
    q: "What is the validity of FSSAI registration?",
    a: "The FSSAI license is valid for 1 to 5 years based on the business’ choice during application."
  },
  {
    q: "Is FSSAI registration mandatory for all food businesses?",
    a: "Yes, all food business operators are required to obtain FSSAI license or registration."
  },
  {
    q: "What are the types of FSSAI licenses?",
    a: "Basic registration for small businesses, State license for medium operations, Central license for large-scale businesses."
  },
  {
    q: "How long does FSSAI registration take?",
    a: "Basic registration takes 7-10 days; State and Central licenses may take 15-45 days including inspection."
  }
];

const testimonials = [
  {
    name: "Priya Sharma",
    business: "Sharma Bakery",
    comment: "The online FSSAI registration process was straightforward and quick. Great support throughout!",
    rating: 5
  },
  {
    name: "Amit Verma",
    business: "Verma Foods Pvt Ltd",
    comment: "Detailed documentation and inspection guidance made FSSAI licensing hassle-free for us.",
    rating: 5
  }
];

const documents = [
  "Completed FSSAI application form",
  "Photo ID proof of owner/partners",
  "Address proof of business premises",
  "Food Safety Management System (FSMS) plan",
  "NOC from municipality or local body",
  "List of food products to be handled/manufactured",
  "Import Export Code (for importers/exporters)",
  "Passport size photographs"
];

const sampleCertificateUrl = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Certificate_of_Recognition.pdf";

const FSSAIRegistration = () => {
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
                  FSSAI Registration 2025
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                FSSAI <span className="text-yellow-300">Registration Online</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Register your food business with FSSAI to ensure food safety compliance, legal operation, and consumer trust. Fast online application with expert assistance.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Various licenses: Basic, State & Central
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Online application & status tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Inspection support & compliance guidance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Legal certificate download & display
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹3,000</span>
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
                <Star size={18} className="text-yellow-300" /> 4.9/5 (150+ reviews)
              </div>
            </div>
            {/* Right: Card */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <ServiceInquiryForm serviceName="FSSAI Registration" price="₹3,000" />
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
              Benefits of FSSAI Registration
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
              FSSAI Registration Process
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
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Sample FSSAI Registration Certificate</h2>
              <p className="text-blue-800 mb-3">
                Download and display your valid FSSAI registration certificate required for legal food business operation and consumer trust.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Proof of legal registration</li>
                <li>Mandatory display at food premises</li>
                <li>Enables food safety compliance</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src="/placeholder.svg"
                  alt="Sample FSSAI Registration Certificate"
                  className="rounded-lg border-4 border-blue-100 shadow-2xl w-full max-w-xs hover:scale-105 transition bg-white"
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
              <h2 className="text-3xl font-bold text-white mb-2">Ready to Register for FSSAI?</h2>
              <p className="text-blue-100 mb-4 text-lg">
                Let our experts assist you with FSSAI registration, compliance, and license renewal. Start today!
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
                alt="FSSAI Registration"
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

export default FSSAIRegistration;
