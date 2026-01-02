import { useState } from "react";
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
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Legal Awareness",
    desc: "Stay informed about types of GST notices and how to respond effectively.",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Avoid Penalties",
    desc: "Timely and accurate reply to notices helps prevent fines and legal issues.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Timely Response",
    desc: "Understand deadlines and statutory limits on replying to GST notices.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Professional Assistance",
    desc: "Expert support for drafting replies and managing audits smoothly.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Receive GST Notice",
    desc: "Official communication from GST authorities pointing out discrepancies or queries.",
  },
  {
    step: 2,
    title: "Analyze Contents",
    desc: "Understand the type, reasons and timelines mentioned in the notice.",
  },
  {
    step: 3,
    title: "Collect Documentation",
    desc: "Gather relevant invoices, returns, payment proofs as per notice requirements.",
  },
  {
    step: 4,
    title: "Prepare Reply",
    desc: "Draft a comprehensive response addressing all points and upload on GST portal.",
  },
  {
    step: 5,
    title: "Submit on Portal",
    desc: "Send your reply within the time frame to avoid penalties.",
  },
  {
    step: 6,
    title: "Attend Proceedings",
    desc: "Participate in hearings or investigations as contacted by the tax authorities.",
  },
];

const faqs = [
  {
    q: "What is a GST notice?",
    a: "An official notification from the tax department for non-compliance, mismatch, or audit.",
  },
  {
    q: "How long do I have to respond?",
    a: "Usually 7-15 working days, as specified in the notice.",
  },
  {
    q: "What are common GST notices types?",
    a: "Includes show cause notices, audit notices, discrepancy notices, and demand notices.",
  },
  {
    q: "Can I get help for GST notice reply?",
    a: "Yes, professional assistance helps in quick and accurate response.",
  },
];

const documents = [
  "Copy of GST Notice",
  "Relevant GST returns and invoices",
  "Payment proofs, bank statements",
  "Communication with tax authorities",
  "Audit reports, if any",
];

const testimonials = [
  {
    name: "Anil Jain",
    business: "Jain Traders",
    comment: "GST notice handling was simple and penalty-free thanks to expert support.",
    rating: 5,
  },
  {
    name: "Sonal Gupta",
    business: "Gupta Industries",
    comment: "Efficient and professional guidance helped me resolve my tax notice.",
    rating: 5,
  },
];

export default function GSTNotice() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center"></div>
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-3 shadow backdrop-blur">
                GST Notice Handling 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow">
                GST <span className="text-yellow-300">Notice</span> Management
              </h1>
              <p className="mb-6 text-lg drop-shadow">
                Understand GST notices, their implications and how to respond effectively to avoid fines and legal issues.
              </p>
              <ul className="mb-6 space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    {b.icon}
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6">
                <span className="text-3xl font-bold text-yellow-200">₹1,999</span>
                <span className="ml-3 line-through text-blue-200">₹3,999</span>
                <span className="ml-3 bg-green-500 px-3 py-1 text-xs font-semibold rounded text-white">
                  50% OFF
                </span>
              </div>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold inline-flex items-center gap-2 shadow"
                >
                  <Phone size={20} /> Get Consultation
                </a>
                <a
                  href="mailto:info@24erliling.com"
                  className="px-6 py-2 bg-white/25 hover:bg-white/40 text-white rounded-lg font-semibold inline-flex items-center gap-2 shadow"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={20} /> 4.9/5 based on 200+ reviews
              </div>
            </div>
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Request Callback</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! We will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    className="w-full border-2 border-blue-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number"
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
                  Fast Response Guaranteed
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-semibold mb-10 drop-shadow">
              GST Notice Handling Process
            </h2>
            <ol className="max-w-3xl mx-auto border-l-4 border-blue-400 pl-8 text-white space-y-10">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute -left-8 top-2 flex items-center justify-center w-8 h-8 rounded-full bg-yellow-400 font-bold text-blue-900 shadow">
                    {step}
                  </span>
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-semibold mb-10 drop-shadow">
              Documents Required
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-white/20 rounded-xl p-6 border border-blue-300 shadow-lg flex items-center gap-4 cursor-pointer hover:bg-white/30 transition"
                >
                  <FileText size={26} className="text-yellow-400" />
                  <span className="text-white font-medium">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-14">
          <h2 className="text-center text-blue-900 font-bold text-3xl mb-8">FAQs</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg border border-blue-100 overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-800 hover:bg-blue-50"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}
                >
                  {q}
                  <ChevronDown
                    size={22}
                    className={faqOpen === i ? "rotate-180 transition" : "transition"}
                  />
                </button>
                {faqOpen === i && (
                  <div className="px-6 py-4 text-blue-700 animate-fade-in">{a}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-semibold mb-10 drop-shadow">
              What Our Clients Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              {testimonials.map(({ name, business, comment, rating }, i) => (
                <div
                  key={i}
                  className="bg-white/25 rounded-xl p-6 border border-blue-300 shadow-lg cursor-pointer hover:bg-white/40 transition"
                >
                  <div className="flex gap-2 mb-4">
                    {[...Array(rating)].map((_, index) => (
                      <Star key={index} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white mb-2">{comment}</p>
                  <p className="text-blue-100">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) forwards;
        }
        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }
        @keyframes fadeInUp {
          from {opacity: 0; transform: translateY(40px);}
          to {opacity: 1; transform: translateY(0);}
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        .animate-fade-out {
          animation: fadeOut 0.5s ease forwards;
        }
        @keyframes fadeOut {
          from {opacity: 1;}
          to {opacity: 0;}
        }
        .animate-bounce-slow {
          animation: bounce 2.5s infinite;
        }
        @keyframes bounce {
          0%, 100% {transform: translateY(0);}
          50% {transform: translateY(-10px);}
        }
      `}</style>
    </>
  );
}
