import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceInquiryForm from '@/components/ServiceInquiryForm';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Exclusive Brand Protection",
    desc: "Register your trademark to prevent unauthorized use and protect brand identity."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Legal Enforcement",
    desc: "Registered trademarks provide strong legal grounds against infringement."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Long-Term Validity",
    desc: "Trademarks are valid for 10 years, renewable indefinitely to safeguard brand legacy."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Reduced Disputes",
    desc: "Trademark search & vetting minimize risk of conflicts or rejection during registration."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Trademark Search & Clearance",
    desc: "Conduct thorough search on IP India portal to ensure mark uniqueness."
  },
  {
    step: 2,
    title: "Trademark Application Filing (Form TM-A)",
    desc: "File application online with applicant details, trademark design, class, and jurisdiction."
  },
  {
    step: 3,
    title: "Examination by Trademark Office",
    desc: "Office examines for conflicts and compliance. Objections raised require a response."
  },
  {
    step: 4,
    title: "Publication in Trademark Journal",
    desc: "If accepted, mark is published for 4 months for opposition by 3rd parties."
  },
  {
    step: 5,
    title: "Opposition (If Any)",
    desc: "Handle any opposition through legal reply and hearings."
  },
  {
    step: 6,
    title: "Registration & Certificate Issuance",
    desc: "On no opposition or successful defense, trademark registered with 10-year certificate."
  }
];

const faqs = [
  {
    q: "Can I register for multiple classes in one application?",
    a: "Yes, Form TM-A allows registration in multiple classes but fees apply per class."
  },
  {
    q: "What is the cost of trademark registration?",
    a: "For individuals/startups, approx. ₹4,500 per class; others pay around ₹9,000 per class."
  },
  {
    q: "How long does the trademark process take?",
    a: "Typically 12 to 18 months, depending on opposition proceedings."
  },
  {
    q: "Can I use the TM symbol before registration?",
    a: "Yes, you can use TM after filing before registration is granted."
  }
];

const testimonials = [
  {
    name: "Rajeev Kumar",
    business: "Kumar Tech Solutions",
    comment: "Trademark registration guidance was clear and hassle-free. Highly recommend for startups!",
    rating: 5
  },
  {
    name: "Sneha Patel",
    business: "Patel Foods",
    comment: "Smooth filing and helpful responses to office objections saved a lot of time.",
    rating: 5
  }
];

const documents = [
  "Trademark logo or wordmark image",
  "Applicant Identity proof (PAN, Aadhaar)",
  "Business or company registration certificate",
  "Power of Attorney form (if filed by agent)",
  "Affidavit for prior usage (if applicable)",
  "Address proof of applicant"
];

const sampleCertificateUrl = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Certificate_of_Recognition.pdf";

const TrademarkRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafd] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Side */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold shadow-md backdrop-blur">
                Trademark Registration 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Trademark <span className="text-yellow-300">Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Secure your brand identity with official trademark registration. Protect your logo, name, slogan legally and gain exclusive rights.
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
              <div className="mb-6 flex items-center gap-4">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹4,500 onwards</span>
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-lg hover:bg-green-600 transition"
                >
                  <Phone size={20} /> Get Free Consultation
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-lg hover:bg-white/30 transition"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="flex items-center gap-2 text-yellow-200 text-sm font-semibold">
                <Star size={18} className="text-yellow-300" />4.9/5 (200+ reviews)
              </div>
            </div>

            {/* Right Side */}
            <div className="w-full max-w-md flex-shrink-0">
              <ServiceInquiryForm serviceName="Trademark Registration" price="₹4,500" />
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Trademark Registration Process</h2>
            <ol className="max-w-3xl mx-auto space-y-8 border-l-4 border-blue-400 pl-8 text-white">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <div className="absolute -left-8 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">
                    {step}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Documents Required for Trademark Registration</h2>
            <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 rounded border border-blue-300 bg-blue-100 p-4 text-gray-900 shadow hover:bg-blue-200"
                >
                  <FileText className="text-blue-700" size={28} />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Frequently Asked Questions</h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {faqs.map(({ q, a }, idx) => (
                <div key={idx} className="rounded border border-blue-500 bg-blue-600 p-6">
                  <button
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    className="flex w-full items-center justify-between font-semibold text-white focus:outline-none"
                    aria-expanded={faqOpen === idx}
                  >
                    <span>{q}</span>
                    <ChevronDown
                      className={`${faqOpen === idx ? 'rotate-180' : ''} transition-transform`}
                    />
                  </button>
                  {faqOpen === idx && <p className="mt-3 text-white">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">What Our Clients Say</h2>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div
                  key={idx}
                  className="rounded border border-blue-300 bg-white p-6 shadow hover:bg-blue-50"
                >
                  <div className="mb-3 flex space-x-1">
                    {Array.from({ length: rating }).map((_, i) => (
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

export default TrademarkRegistration;
