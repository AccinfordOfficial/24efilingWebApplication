import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Legal Compliance",
    desc: "Mandatory registration under Contract Labour Act ensures smooth operations and compliance."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Avoid Penalties",
    desc: "Registered establishments avoid legal penalties and employer liabilities under labour laws."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Access Government Benefits",
    desc: "Eligibility for government schemes, welfare funds and protection under labour legislations."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Online Renewal & Tracking",
    desc: "Renew certificates and track applications through the unified labour online portal."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Determine Applicability",
    desc: "For establishments employing 10+ workers on contract, registration under Contract Labour (R&A) Act is mandatory."
  },
  {
    step: 2,
    title: "Gather Required Documents",
    desc: "Collect PAN, establishment proof, contract details, and other statutory documents."
  },
  {
    step: 3,
    title: "Register on Shram Suvidha Portal",
    desc: "Create profile on Shram Suvidha online portal and select contract labour services."
  },
  {
    step: 4,
    title: "Fill License Application",
    desc: "Complete Form A, upload supporting documents, and submit application online."
  },
  {
    step: 5,
    title: "Payment of Fees",
    desc: "Pay prescribed fees online as per number of contract workers employed."
  },
  {
    step: 6,
    title: "Application Review & Approval",
    desc: "Labour department officials review and grant the licence, which can be downloaded online."
  },
  {
    step: 7,
    title: "Renewal & Annual Returns",
    desc: "Renew license periodically and file annual returns digitally via the portal."
  }
];

const faqs = [
  {
    q: "What is Labour License?",
    a: "A legal permission under Contract Labour Act for establishments employing contract labour."
  },
  {
    q: "Who needs to get Labour License?",
    a: "Any establishment with 10 or more contract workers must obtain a Labour License."
  },
  {
    q: "What documents are required?",
    a: "PAN, establishment proof, contract agreements, employee details, and fee payment proof."
  },
  {
    q: "How long does registration take?",
    a: "Typically 15-30 working days depending on document submission and compliance."
  }
];

const testimonials = [
  {
    name: "Amit Kumar",
    business: "Kumar Construction",
    comment: "Labour license application through Shram Suvidha was straightforward with good support.",
    rating: 5
  },
  {
    name: "Neha Singh",
    business: "Singh Enterprises",
    comment: "Document assistance and online filing made the licence processing smooth and prompt.",
    rating: 5
  }
];

const documents = [
  "PAN of the Establishment",
  "Address Proof of Establishment",
  "Contract agreements with labour suppliers",
  "List of Contract Workers employed",
  "Payment of fees receipt",
  "Id proof and photographs of contractors",
  "Bank details and cancelled cheque"
];

const sampleCertificateUrl = "https://services.shramposhan.gov.in/Content/LicenceUploads/ContractLabour_Registration.pdf";

const LabourLicenseRegistration = () => {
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
              <span className="mb-4 inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold shadow backdrop-blur">Labour License Registration 2025</span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Labour License <span className="text-yellow-300">Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Get your Labour License under Contract Labour Act easily through the official Shram Suvidha portal. Ensure compliance, avoid penalties and protect your workforce.
              </p>
              <ul className="mb-6 space-y-2">
                {[
                  'Compliance with Contract Labour (R&A) Act',
                  'Online application and document submission',
                  'Timely license approval and download',
                  'Smooth renewal and annual return filings'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2"><CheckCircle size={20} className="text-green-300"/>{item}</li>
                ))}
              </ul>
              <div className="mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹1,500</span>
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                <a href="https://wa.me/918187987654" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow hover:bg-green-600 transition">
                  <Phone size={20}/> Get Free Consultation
                </a>
                <a href="mailto:info@example.com" className="flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow hover:bg-white/30 transition">
                  <Mail size={20}/> Email Us
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-yellow-200">
                <Star size={18} className="text-yellow-300"/> 4.9/5 (200+ reviews)
              </div>
            </div>

            {/* Form */}
            <div className="w-full lg:w-[420px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Request Labour License</h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Request received. Our team will contact you soon.');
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
                   Labour Law Experts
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
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Benefits of Labour License</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ icon, title, desc }, idx) => (
                <div key={idx} className="rounded bg-blue-700 p-6 text-center text-white hover:bg-blue-800 transition">
                  <div className="mb-3 flex justify-center">{icon}</div>
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Labour License Registration Process</h2>
            <ol className="relative mx-auto max-w-xl space-y-8 border-l-4 border-blue-400 pl-10 text-white">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-6">
                  <div className="absolute -left-9 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500 font-bold text-blue-900 shadow">{step}</div>
                  <h3 className="mb-1 text-xl font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Required Documents</h2>
            <ul className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-2 rounded border border-blue-300 bg-blue-100 p-4 text-gray-900 shadow hover:bg-blue-200 transition">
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
            <div className="mx-auto max-w-xl space-y-4">
              {faqs.map(({ q, a }, idx) => (
                <div key={idx} className="rounded border border-blue-500 bg-blue-600 p-4">
                  <button onClick={() => setFaqOpen(faqOpen === idx ? null : idx)} className="flex w-full justify-between font-semibold text-white focus:outline-none" aria-expanded={faqOpen === idx}>
                    {q} <ChevronDown className={`${faqOpen === idx ? 'rotate-180' : ''} transition-transform`}/>
                  </button>
                  {faqOpen === idx && <p className="mt-2 text-white">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">What Our Clients Say</h2>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="rounded border border-blue-300 bg-white p-6 shadow hover:bg-blue-50">
                  <div className="mb-3 flex space-x-1">
                    {Array.from({ length: rating }).map((_, i) => <Star key={i} className="text-yellow-400"/>)}
                  </div>
                  <p className="mb-2 text-gray-900">{comment}</p>
                  <p className="text-sm font-semibold text-gray-600">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .animate-bounce {
          animation: bounce 1.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </>
  )
}

export default LabourLicenseRegistration;
