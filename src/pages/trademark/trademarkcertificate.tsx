import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Exclusive Rights",
    desc: "Trademark registration grants exclusive rights to use your brand name or logo legally."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Legal Protection",
    desc: "It provides protection against unauthorized use or infringement."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Brand Recognition",
    desc: "Builds customer trust and distinguishes your goods/services in the marketplace."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Renewable Certainty",
    desc: "The certificate is valid for 10 years and can be renewed indefinitely."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Trademark Search",
    desc: "Perform a search to ensure your mark is unique and avoid conflicts."
  },
  {
    step: 2,
    title: "File Application (TM-A)",
    desc: "Submit the application online with necessary details and fee payment."
  },
  {
    step: 3,
    title: "Examination",
    desc: "Trademark Office examines the application and may issue objections."
  },
  {
    step: 4,
    title: "Publication in Trademark Journal",
    desc: "Your trademark is published for 4 months for public opposition, if any."
  },
  {
    step: 5,
    title: "Opposition Handling",
    desc: "Address any opposition raised within the stipulated time."
  },
  {
    step: 6,
    title: "Registration & Certificate",
    desc: "Once cleared, the trademark is registered and a certificate is issued."
  }
];

const faqs = [
  {
    q: "How long does trademark registration take?",
    a: "Typically 12-18 months, subject to objections and oppositions."
  },
  {
    q: "Can I register trademark for my logo and name?",
    a: "Yes, you can register a logo, word mark, or both."
  },
  {
    q: "Is trademark registration mandatory?",
    a: "No, but it provides legal protection and exclusive rights."
  },
  {
    q: "What is the validity of the trademark certificate?",
    a: "Valid for 10 years, renewable forever on timely payment."
  }
];

const testimonials = [
  {
    name: "Rajiv Mehta",
    business: "Mehta Electronics",
    comment: "The trademark certificate gave us peace of mind and legal security.",
    rating: 5
  },
  {
    name: "Sneha Patil",
    business: "Patil Textiles",
    comment: "Excellent guidance throughout the process till certificate reception.",
    rating: 5
  }
];

const documents = [
  "Trademark logo or wordmark image",
  "Applicant identity proof (PAN/Aadhaar)",
  "Business registration proof",
  "Power of Attorney (if applicable)",
  "Address proof",
  "Fee payment receipt"
];

const sampleCertificateUrl = "https://ipindia.gov.in/writereaddata/Portal/Images/TradeMarkCertificate.pdf";

const TrademarkCertificateRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                Trademark Certificate Registration 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Trademark <span className="text-yellow-300">Certificate Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Obtain your official trademark registration certificate to protect your brand & gain exclusive legal rights.
              </p>
              <ul className="mb-6 space-y-2">
                {benefits.map(({ title, desc }, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-300" />
                    <div>
                      <h3 className="text-lg font-semibold">{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6 text-yellow-200 text-3xl font-bold drop-shadow">₹4,500 onwards</div>
              <div className="flex flex-wrap gap-4">
                <a href="https://wa.me/918187044222" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-lg hover:bg-green-600 transition">
                  <Phone size={20} /> Get Free Consultation
                </a>
                <a href="mailto:info@24efiling.com" className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-lg hover:bg-white/30 transition">
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-yellow-200 text-sm font-semibold">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (200+ reviews)
              </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Get Started Instantly</h2>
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
                  Fast Trademark Registration
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Registration Process</h2>
            <ol className="max-w-3xl mx-auto space-y-8 border-l-4 border-blue-400 pl-8 text-white">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute -left-8 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">{step}</span>
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-blue py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Documents Required</h2>
            <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-3 rounded border border-blue-300 bg-blue-100 p-4 text-gray-900 shadow hover:bg-blue-200">
                  <FileText className="text-blue-700" size={28} /> {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Frequently Asked Questions</h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {faqs.map(({ q, a }, idx) => (
                <div key={idx} className="rounded border border-blue-500 bg-blue-600 p-6">
                  <button onClick={() => setFaqOpen(faqOpen === idx ? null : idx)} aria-expanded={faqOpen === idx} className="flex w-full items-center justify-between font-semibold text-white focus:outline-none">
                    <span>{q}</span>
                    <ChevronDown className={`${faqOpen === idx ? "rotate-180" : ""} transition-transform`} />
                  </button>
                  {faqOpen === idx && <p className="mt-3 text-white">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Client Testimonials</h2>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="rounded border border-blue-300 bg-white p-6 shadow hover:bg-blue-50">
                  <div className="mb-3 flex space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 font-semibold">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};


export default TrademarkCertificateRegistration;
