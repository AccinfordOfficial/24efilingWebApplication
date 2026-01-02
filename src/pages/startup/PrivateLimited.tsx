import { useState } from 'react';
import {
  User, Shield, FileText, Briefcase, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight, Users
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceInquiryForm from '@/components/ServiceInquiryForm';
import SEO from '@/components/SEO';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Limited Liability Protection",
    desc: "Shareholder liability is limited to the capital contributed. Personal assets are secure."
  },
  {
    icon: <Users size={28} className="text-blue-600" />,
    title: "Separate Legal Entity",
    desc: "Company is treated as a distinct legal entity for transactions and tax purposes."
  },
  {
    icon: <Briefcase size={28} className="text-blue-600" />,
    title: "Ease of Fundraising",
    desc: "Easy to raise funds from investors, venture capital, and financial institutions."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Perpetual Succession",
    desc: "Company exists beyond changes in shareholding or management."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Digital Signature (DSC) & DIN",
    desc: "Directors and shareholders obtain DSC and Director Identification Number for filing."
  },
  {
    step: 2,
    title: "Name Reservation (SPICe+ Part A)",
    desc: "Apply for unique company name approval with MCA."
  },
  {
    step: 3,
    title: "Drafting MOA & AOA",
    desc: "Prepare Memorandum and Articles of Association. Get all subscriber signatures digitally."
  },
  {
    step: 4,
    title: "Filing Incorporation Forms (SPICe+ Part B)",
    desc: "File incorporation, PAN, TAN, and other regulatory forms with MCA for approval."
  },
  {
    step: 5,
    title: "Certificate of Incorporation",
    desc: "MCA issues company’s CIN, PAN, TAN, and Certificate of Incorporation."
  }
];

const faqs = [
  {
    q: "How many people are needed to register a Pvt Ltd company?",
    a: "A minimum of 2 directors and 2 shareholders are required. One person can act as both."
  },
  {
    q: "Is office space required for registration?",
    a: "Yes. Residential or commercial address must be provided as registered office address."
  },
  {
    q: "What is the time required for registration?",
    a: "Typically 7-10 working days, including approvals and document verification."
  },
  {
    q: "Can the company have foreign shareholders?",
    a: "Yes. Foreign nationals and entities can invest, subject to FDI guidelines."
  }
];

const testimonials = [
  {
    name: "Rahul Mehra",
    business: "TechNova Pvt Ltd",
    comment: "Smooth, transparent, and quick registration service. Highly recommended for startups.",
    rating: 5
  },
  {
    name: "Sonia Agarwal",
    business: "StudioVision Pvt Ltd",
    comment: "Experts made the compliance easy. Excellent support for digital filing and documentation!",
    rating: 5
  }
];

const documents = [
  "PAN Card of Directors & Shareholders",
  "Aadhaar Card of Directors & Shareholders",
  "Passport Size Photographs (All Directors)",
  "Proof of Registered Office (Utility Bill, Rent Agreement, NOC)",
  "Digital Signature Certificate (DSC)",
  "Director Identification Number (DIN)",
  "Memorandum & Articles of Association (MOA & AOA)",
  "Affidavits and Declarations by Subscribers"
];

const sampleCertificateUrl = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Certificate_of_Recognition.pdf";

const PvtLtdRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <SEO
        title="Private Limited Company Registration Online - Fast & Affordable | 24efiling"
        description="Register your Private Limited Company in India 100% online. Get Certificate of Incorporation, PAN, TAN, and DIN. Expert CA assistance with lowest fees."
        keywords={["private limited company registration", "pvt ltd registration online", "company registration fees", "register startup india"]}
        canonical="https://24efiling.com/startup/private-limited"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Company Registration",
          "provider": {
            "@type": "Organization",
            "name": "24efiling"
          },
          "areaServed": {
            "@type": "Country",
            "name": "India"
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Startup Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Private Limited Company Registration"
                },
                "price": "8499",
                "priceCurrency": "INR"
              }
            ]
          }
        }}
      />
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
                  Private Limited Company Registration 2025
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Private Limited Company <span className="text-yellow-300">Registration Online</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Incorporate your startup as a Private Limited Company with limited liability, easy fundraising & full compliance. Fast, hassle-free & 100% online—get your CIN, PAN, TAN, GSTIN and more with expert CA support.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Digital Signature (DSC) & DIN for all Directors
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Certificate of Incorporation (CIN)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Company PAN, TAN, GSTIN (as required)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> CA Consultation & Ongoing Support
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹8,499</span>
                <span className="line-through text-blue-200">₹14,999</span>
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
                <Star size={18} className="text-yellow-300" /> 4.9/5 (160+ reviews)
              </div>
            </div>
            {/* Right: Card */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <ServiceInquiryForm serviceName="Private Limited Company" price="₹8,499" />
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
              Why Register Pvt Ltd Company?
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

        {/* About Pvt Ltd */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">What is a Private Limited Company?</h2>
            <p className="text-blue-800 mb-3 text-lg">
              A Private Limited Company is a registered business entity with limited liability, separate corporate status, and high credibility. It is ideal for startups and growing businesses seeking investment and smooth operations.
            </p>
            <ul className="list-disc pl-6 text-blue-700 space-y-1">
              <li>Minimum 2 directors/shareholders</li>
              <li>Restricted share transferability</li>
              <li>Perpetual existence</li>
              <li>Mandatory annual compliances</li>
              <li>Greater acceptance among investors</li>
            </ul>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              Pvt Ltd Registration Process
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
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Sample Certificate of Incorporation</h2>
              <p className="text-blue-800 mb-3">
                After registration, you receive Certificate of Incorporation, CIN, PAN, and TAN—required for statutory filings and opening a current account.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Proof of registered business</li>
                <li>Essential for bank account and government filings</li>
                <li>Accepted for tenders and funding proposals</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src="/placeholder.svg"
                  alt="Sample Certificate of Incorporation"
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
              <h2 className="text-3xl font-bold text-white mb-2">Ready to Register Pvt Ltd Company?</h2>
              <p className="text-blue-100 mb-4 text-lg">
                Our experts will guide you through every step—documentation, compliance, and filings. Launch your Pvt Ltd Company today!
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
                alt="Pvt Ltd Registration"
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

export default PvtLtdRegistration;
