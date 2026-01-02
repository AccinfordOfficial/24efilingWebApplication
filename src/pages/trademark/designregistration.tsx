import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Exclusive Design Protection",
    desc: "Safeguard your innovative designs legally from unauthorized use or copying."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Monopoly for 10 Years",
    desc: "Registered designs enjoy exclusivity for 10 years, extendable by 5 years."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Use as IP Asset",
    desc: "License or sell your designs as valuable intellectual property for royalties."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Legal Enforcement",
    desc: "Take action against infringement to protect your business and market reputation."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Conduct Design Search",
    desc: "Search CGPDTM database to ensure uniqueness and avoid rejection."
  },
  {
    step: 2,
    title: "Prepare Design Representation",
    desc: "Create accurate line drawings or images from multiple views including disclaimers."
  },
  {
    step: 3,
    title: "File Application Online (Form-1)",
    desc: "Complete application with applicant, design details, and pay prescribed fees."
  },
  {
    step: 4,
    title: "Examination by Controller",
    desc: "Controller reviews application, issues report or objections which must be addressed."
  },
  {
    step: 5,
    title: "Hearing (If Required)",
    desc: "Attend hearing if the application faces objections requiring clarification."
  },
  {
    step: 6,
    title: "Registration & Certificate",
    desc: "On acceptance, design is registered and certificate issued, published in journal."
  },
  {
    step: 7,
    title: "Renewal Option",
    desc: "Renew design protection for additional 5 years by paying renewal fees."
  }
];

const faqs = [
  {
    q: "What designs can be registered?",
    a: "New and original shape, configuration, pattern or ornament applied to articles."
  },
  {
    q: "How long does registration take?",
    a: "Typically 3-6 months, dependent on objections and hearings."
  },
  {
    q: "Is prior publication required?",
    a: "No. You may protect your design by prompt registration without prior publication."
  },
  {
    q: "Can design registration be renewed?",
    a: "Yes, once for additional 5 years after the initial 10-year term."
  }
];

const testimonials = [
  {
    name: "Nancy Reddy",
    business: "Reddy Interiors",
    comment: "Design registration helped protect our product aesthetics and brand identity.",
    rating: 5
  },
  {
    name: "Karan Patel",
    business: "Patel Furniture",
    comment: "Professional guidance made filing smooth and efficient with timely certificate delivery.",
    rating: 5
  }
];

const documents = [
  "Clear design drawings or photographs from multiple angles",
  "Form-1 application duly filled",
  "Power of Attorney (if filed by agent)",
  "Proof of address and identity of applicant",
  "Priority document (if claiming priority)",
  "Fee payment receipt"
];

const sampleCertificateUrl = "https://ipindia.gov.in/writereaddata/Portal/Images/Official_dsgn_cert.pdf";

const DesignRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.svg')] bg-cover bg-center pointer-events-none" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">Design Registration 2025</span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Design <span className="text-yellow-300">Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Secure your creative product designs legally in India with official registration from CGPDTM. Protect your competitive edge and monetize your innovations.
              </p>

              <ul className="mb-6 space-y-2">
                {benefits.map(({title, desc}, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-300" />
                    <div>
                      <h3 className="text-lg font-semibold">{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mb-6 flex items-center gap-4 text-yellow-200 text-3xl font-bold drop-shadow">
                ₹2,999 onwards
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="https://wa.me/918187044222" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-lg hover:bg-green-600 transition">
                  <Phone size={20}/> Get Free Consultation
                </a>
                <a href="mailto:info@domain.com" className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-lg hover:bg-white/30 transition">
                  <Mail size={20}/> Email Us
                </a>
              </div>
            </div>
            {/* Form */}
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-xl">
              <h2 className="mb-6 text-center text-xl font-bold text-blue-900">Request Callback</h2>
              <form onSubmit={e => { e.preventDefault(); alert('Thank you! Our team will contact you soon.'); }} className="space-y-4">
                <input type="text" name="name" placeholder="Your Name" required className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400"/>
                <input type="email" name="email" placeholder="Email Address" required className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400"/>
                <input type="tel" name="phone" placeholder="Mobile Number" required className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400"/>
                <button type="submit" className="w-full rounded bg-blue-600 py-3 text-white font-bold hover:bg-blue-700">Request Callback <ArrowRight size={18}/></button>
              </form>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Design Registration Process</h2>
            <ol className="max-w-3xl mx-auto space-y-8 border-l-4 border-blue-400 pl-8 text-white">
              {processSteps.map(({step, title, desc}) => (
                <li key={step} className="relative pl-10">
                  <div className="absolute -left-8 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">{step}</div>
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Documents Required</h2>
            <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {documents.map((doc, i) => (
                <li key={i} className="flex items-center gap-3 rounded border border-blue-300 bg-blue-100 p-4 text-gray-900 shadow hover:bg-blue-200">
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
              {faqs.map(({q,a},i) => (
                <div key={i} className="rounded border border-blue-500 bg-blue-600 p-6">
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i} className="flex w-full items-center justify-between font-semibold text-white focus:outline-none">
                    <span>{q}</span>
                    <ChevronDown className={`${faqOpen === i ? 'rotate-180' : ''} transition-transform`} />
                  </button>
                  {faqOpen === i && <p className="mt-3 text-white">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">What Our Clients Say</h2>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {testimonials.map(({name,business,comment,rating},i) => (
                <div key={i} className="rounded border border-blue-300 bg-white p-6 shadow hover:bg-blue-50">
                  <div className="mb-3 flex space-x-1">
                    {Array.from({length: rating}).map((_,j) => (<Star key={j} className="text-yellow-400" />))}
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

export default DesignRegistration;
