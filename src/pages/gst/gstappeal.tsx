import { useState } from 'react';
import {
  User,
  Clock,
  FileText,
  Shield,
  CheckCircle,
  Star,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: 'Right to Legal Recourse',
    desc: 'File appeals to contest GST orders and seek relief.',
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: 'Structured Process',
    desc: 'Detailed appeal process ensures fairness and clarity.',
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: 'Timely Resolution',
    desc: 'Defined timelines help resolve disputes efficiently.',
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: 'Digital Filing & Tracking',
    desc: 'Submit appeals online and track their status easily.',
  },
];

const processSteps = [
  {
    step: 1,
    title: 'Receipt of Order',
    desc: 'Obtain the disputed GST order or notice.',
  },
  {
    step: 2,
    title: 'Prepare Appeal',
    desc: 'Draft appeal documentation including Form APL-01 and supporting evidence.',
  },
  {
    step: 3,
    title: 'Online Submission',
    desc: 'File appeal on the GST portal within 3 months of order communication.',
  },
  {
    step: 4,
    title: 'Pre-Deposit Payment',
    desc: 'Pay required pre-deposit based on the dispute amount.',
  },
  {
    step: 5,
    title: 'Acknowledgement',
    desc: 'Receive acknowledgement and track appeal status.',
  },
  {
    step: 6,
    title: 'Hearing & Decision',
    desc: 'Attend hearing and await final order from appellate authority.',
  },
];

const faqs = [
  {
    q: 'What is the time limit to file a GST appeal?',
    a: 'Appeals must be filed within 3 months from the date of order communication.',
  },
  {
    q: 'Is pre-deposit always mandatory?',
    a: 'Usually yes, except in specific circumstances as per GST rules.',
  },
  {
    q: 'Can I withdraw a filed appeal?',
    a: 'Yes, appeals can be withdrawn subject to approval of the appellate authority.',
  },
  {
    q: 'Where do I file GST appeals?',
    a: 'Appeals are filed electronically via the GST appellate tribunal portal.',
  },
];

const testimonials = [
  {
    name: 'Rohit Kumar',
    business: 'Kumar Logistics',
    comment: 'Expert support led to successful resolution of my GST appeal.',
    rating: 5,
  },
  {
    name: 'Priya Singh',
    business: 'Singh Traders',
    comment: 'Filing appeals with professional guidance saved us time and money.',
    rating: 5,
  },
];

const documents = [
  'Copy of disputed GST order',
  'Form APL-01 appeal application',
  'Supporting evidence and documents',
  'Proof of pre-deposit payment',
  'Power of attorney (if appointed)',
];

const sampleCertificateUrl = 'https://gst.gov.in/assets/sample/gst_appeal_certificate.pdf';

export default function GSTAppeal() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4 shadow backdrop-blur">
                GST Appeal Process 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                GST <span className="text-yellow-300">Appeal Registration</span>
              </h1>
              <p className="mb-6 text-lg drop-shadow">
                Navigate GST dispute resolution seamlessly by filing appeals online with expert assistance.
              </p>
              <ul className="mb-6 space-y-4">
                {benefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    {item.icon}
                    <div>
                      <strong className="block mb-1">{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6">
                <span className="text-3xl font-bold text-yellow-200">₹3,499</span>
                <span className="ml-2 line-through text-blue-200">₹5,999</span>
                <span className="ml-2 bg-green-500 text-white py-1 px-3 rounded text-xs font-semibold">
                  40% OFF
                </span>
              </div>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg"
                >
                  <Phone size={20} /> Get Consultation
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold shadow-lg"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-yellow-200 text-sm">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (200+ Reviews)
              </div>
            </div>
            {/* Right Content */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">
                  File Your Appeal Now
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Thank you! We will contact you shortly.');
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    required
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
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
                  Fast Track Your Appeal
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              GST Appeal Filing Process
            </h2>
            <ol className="relative border-l-4 border-blue-400 max-w-4xl mx-auto pl-12 space-y-12">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative group">
                  <div className="absolute -left-12 top-1 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 border-4 border-white text-blue-900 shadow-lg flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition">
                    {step}
                  </div>
                  <div className="text-white font-bold text-lg mb-2">{title}</div>
                  <div className="text-blue-100">{desc}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-3xl font-bold mb-10 text-center drop-shadow">
              Documents Required
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 p-6 rounded-xl flex items-center gap-4 border border-blue-300 shadow-lg hover:bg-white/20 transition-all cursor-pointer"
                >
                  <FileText className="text-yellow-400" size={26} />
                  <span className="text-white font-medium">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-3xl text-blue-900 font-bold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-800 hover:bg-blue-50 transition"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {q}
                  <ChevronDown
                    size={22}
                    className={`transition-transform ${faqOpen === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-4 text-blue-700 animate-fade-in">{a}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl text-white font-bold mb-10 text-center drop-shadow">
              What Our Clients Say
            </h2>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
              {testimonials.map((item, idx) => (
                <div key={idx} className="bg-white/10 p-8 rounded-xl cursor-pointer border border-blue-300 shadow-lg hover:bg-white/20 transition-all">
                  <div className="flex gap-2 mb-4">
                    {[...Array(item.rating)].map((_el, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white font-medium mb-2">{item.comment}</p>
                  <p className="text-blue-100">{item.name} - {item.business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
       <Footer />
    </>
  );
}
