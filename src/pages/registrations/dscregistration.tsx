import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Legal Validity & Security",
    desc: "DSC provides legally valid digital signatures ensuring document authenticity and integrity."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Mandatory for Professionals",
    desc: "Required for company filings, MCA submissions, Income Tax e-filing, and government tenders."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Online Application & Fast Processing",
    desc: "Digital process with e-KYC verification provides DSC in as fast as 24 hours."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Different Classes & Validity",
    desc: "Class 2 and Class 3 DSCs available with 1-3 years validity tailored to personal or organizational use."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Select Certifying Authority",
    desc: "Choose a licensed Certifying Authority (CA) such as eMudhra, Sify, or nCode."
  },
  {
    step: 2,
    title: "Fill Online Application",
    desc: "Complete the DSC application form on CA’s website providing personal and organization details."
  },
  {
    step: 3,
    title: "Submit Documents",
    desc: "Upload identity proof, address proof, photograph, and organizational documents as required."
  },
  {
    step: 4,
    title: "Complete E-KYC Verification",
    desc: "Verify your identity with Aadhaar or physical verification by designated officials."
  },
  {
    step: 5,
    title: "Make Payment",
    desc: "Pay DSC application fees online for your chosen validity period."
  },
  {
    step: 6,
    title: "Download DSC",
    desc: "Receive and download your DSC for use in digital signing and filing."
  }
];

const faqs = [
  {
    q: "Who can apply for a Digital Signature Certificate?",
    a: "Individuals, organizations, and companies requiring digital authentication for online documents."
  },
  {
    q: "What documents are required for DSC application?",
    a: "Identity proof (Aadhaar, PAN, Passport), address proof, photograph, and organizational certificates."
  },
  {
    q: "How long is the DSC valid?",
    a: "Typically 1 to 3 years, with renewal options available before expiry."
  },
  {
    q: "Is DSC mandatory for Income Tax e-filing?",
    a: "Yes, DSC is mandatory for authorized signatories filing tax returns for companies and firms."
  }
];

const documents = [
  "Identity Proof (Aadhaar, PAN, Passport, Driving License)",
  "Address Proof (Utility Bill, Passport, Aadhaar, Voter ID)",
  "Passport Size Photograph",
  "Authorization Letter for Organizational DSC",
  "Incorporation Certificate (for companies)",
  "Organization PAN Card (if applicable)",
  "Payment Proof for DSC Fees"
];

const sampleCertificateUrl = "https://www.example.com/dsc-sample.pdf"; // Placeholder

const testimonials = [
  {
    name: "Rahul Sharma",
    business: "Tech Solutions Pvt Ltd",
    comment: "The DSC registration process was smooth and quick. Highly recommended!",
    rating: 5
  },
  {
    name: "Priya Verma",
    business: "LegalEase Consultants",
    comment: "Excellent support and fast turnaround for our company's DSC needs.",
    rating: 5
  },
  {
    name: "Amit Patel",
    business: "Freelancer",
    comment: "Very professional service. Got my DSC within a day.",
    rating: 4
  },
  {
    name: "Sneha Gupta",
    business: "Startup Founder",
    comment: "Clear instructions and great customer care throughout the process.",
    rating: 5
  }
];

const DSCRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafc] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold shadow backdrop-blur">Digital Signature Certificate 2025</span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Digital Signature Certificate<span className="text-yellow-300"> Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Obtain your DSC for secure and legally valid online signatures in compliance with Indian laws. Fast digital process for corporate and personal needs.
              </p>
              <ul className="mb-6 space-y-2">
                {[
                  'Legally valid digital signatures for online filings',
                  'Mandatory for MCA, Income Tax, GST and other govt. portals',
                  'Easy online application and e-KYC verification',
                  'Certificates with 1-3 years validity'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2"><CheckCircle size={20} className="text-green-300" />{item}</li>
                ))}
              </ul>
              <div className="mb-6 flex items-center gap-4">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹2,000</span>
                <span className="text-blue-200 line-through">₹3,999</span>
                <span className="rounded bg-green-400/90 px-3 py-1 text-xs font-semibold text-white shadow">50% OFF</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href="https://wa.me/918187044222" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow hover:bg-green-600 transition">
                  <Phone size={20} /> Get Free Consultation
                </a>
                <a href="mailto:info@domain.com" className="flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow hover:bg-white/30 transition">
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-yellow-200">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (200+ reviews)
              </div>
            </div>

            {/* Form */}
            <div className="w-full lg:w-[420px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Request DSC Services</h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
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
                  <Star size={14} className="inline-block text-yellow-400 mr-1" /> 100% Secure & Confidential
                </div>

                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm border-4 border-white">
                   DSC Expert Support
                </div>
              </div>

               <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-blue py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Benefits of Digital Signature Certificate</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="group rounded bg-blue-700 p-6 text-center text-white hover:scale-105 hover:bg-blue-800 transition">
                  <div className="mb-3 flex justify-center text-yellow-300">{benefit.icon}</div>
                  <h3 className="mb-2 text-xl font-semibold">{benefit.title}</h3>
                  <p>{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">DSC Registration Process</h2>
            <ol className="relative mx-auto max-w-3xl space-y-12 border-l-4 border-blue-400 pl-12 text-white">
              {processSteps.map(proc => (
                <li key={proc.step} className="relative pl-6">
                  <div className="absolute -left-10 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 font-bold text-blue-900 shadow-lg">{proc.step}</div>
                  <h3 className="mb-1 text-xl font-semibold">{proc.title}</h3>
                  <p>{proc.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Required Documents for DSC</h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {documents.map((doc, i) => (
                <li key={i} className="flex items-center gap-3 rounded border border-blue-300 bg-blue-100/20 p-4 text-black shadow group hover:bg-blue-200">
                  <FileText className="text-blue-700" size={28} />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Frequently Asked Questions</h2>
            <div className="mx-auto max-w-3xl space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded border border-blue-500 bg-blue-600 p-4">
                  <button
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    aria-expanded={faqOpen === idx}
                    className="flex w-full justify-between font-semibold text-white focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`${faqOpen === idx ? 'rotate-180' : ''} transition-transform`} />
                  </button>
                  {faqOpen === idx && (
                    <p className="mt-2 text-white">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">What Our Clients Say</h2>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, i) => (
                <div key={i} className="rounded border border-blue-300 p-6 shadow group hover:bg-blue-50">
                  <div className="mb-2 flex space-x-1">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="mb-2 text-gray-800">{comment}</p>
                  <p className="text-sm font-semibold text-gray-600">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Styles */}
      <style>{`
        .animate-bounce-slow {
          animation: bounce 2.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease forwards;
        }
      `}</style>
    </>
  );
};

export default DSCRegistration;
