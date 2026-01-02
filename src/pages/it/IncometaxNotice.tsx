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
    title: "Understand Notices",
    desc: "Identify different types of income tax notices and their implications.",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Timely Response",
    desc: "Learn deadlines and how to respond to tax notices effectively.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Avoid Penalties",
    desc: "Responding properly prevents fines and legal consequences.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Professional Help",
    desc: "Get expert assistance with notice verification and reply drafting.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Receive Income Tax Notice",
    desc: "Official communication indicating issues, demands or audits by tax authorities.",
  },
  {
    step: 2,
    title: "Review Notice Contents",
    desc: "Understand the notice type, raised concerns and response timeline.",
  },
  {
    step: 3,
    title: "Gather Relevant Documents",
    desc: "Collect income proofs, filed returns, bank statements, and Form 26AS.",
  },
  {
    step: 4,
    title: "Prepare Reply",
    desc: "Draft a detailed and accurate response addressing the notice points.",
  },
  {
    step: 5,
    title: "Submit Reply",
    desc: "File your reply online via the income tax portal within stipulated timelines.",
  },
  {
    step: 6,
    title: "Follow Up",
    desc: "Track the status and attend any hearings or provide additional info as required.",
  },
];

const faqs = [
  {
    q: "What is an income tax notice?",
    a: "It's a formal letter asking for clarification or pointing out discrepancies in the filed return.",
  },
  {
    q: "How long do I have to respond?",
    a: "Usually 15-30 days, depending on the type of notice issued.",
  },
  {
    q: "What if I don't respond?",
    a: "Non-response may result in penalties, blocked refunds or further assessment.",
  },
  {
    q: "Can professionals help?",
    a: "Yes, tax consultants assist in reviewing and responding appropriately to notices.",
  },
];

const testimonials = [
  {
    name: "Rohan Sharma",
    business: "Sharma Traders",
    comment: "Expert guidance helped me resolve my tax notice smoothly and timely.",
    rating: 5,
  },
  {
    name: "Anita Verma",
    business: "Verma Enterprises",
    comment: "Very professional help in handling income tax notices and replies.",
    rating: 5,
  },
];

const documents = [
  "Copy of Income Tax Notice",
  "Filed Income Tax Returns",
  "Form 26AS and TDS Certificates",
  "Bank Statements",
  "Supporting Financial Documents",
];

export default function IncomeTaxNotice() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.jpg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4 inline-block">
                Income Tax Notice Handling
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow">
                Income Tax <span className="text-yellow-300">Notice</span> Management
              </h1>
              <p className="mb-6 drop-shadow">
                Understand your income tax notices and get professional help in replying promptly to avoid penalties and legal issues.
              </p>

              <ul className="mb-6 space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-4">
                    {b.icon}
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mb-6 flex items-center gap-4">
                <span className="text-3xl font-bold">₹1999</span>
                <span className="line-through ml-3 text-blue-200">₹3999</span>
                <span className="bg-green-500 ml-3 text-xs px-3 py-1 rounded text-white">50% OFF</span>
              </div>

              <div className="flex gap-4 flex-wrap">
                <a href="https://wa.me/918187044222" target="_blank" className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 rounded-lg shadow text-white hover:bg-green-700">
                  <Phone size={20} /> Get Consultation
                </a>

                <a href="mailto:info@example.com" className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 rounded-lg shadow text-white hover:bg-white/30">
                  <Mail size={20} /> Email Us
                </a>
              </div>

              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (200+ Reviews)
              </div>

            </div>
            <div className="w-full lg:w-96">
              <div className="relative bg-white rounded-3xl p-8 border-4 border-blue-100 shadow-xl animate-fade-in">
                <h2 className="text-center text-xl font-bold mb-6 text-blue-900">Request Callback</h2>
                <form onSubmit={e => {
                  e.preventDefault();
                  alert('Thanks! We will call you shortly.');
                }} className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded border border-blue-100 focus:ring-2 focus:ring-blue-300" required />
                  <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded border border-blue-100 focus:ring-2 focus:ring-blue-300" required />
                  <input type="tel" placeholder="Mobile Number" className="w-full px-4 py-3 rounded border border-blue-100 focus:ring-2 focus:ring-blue-300" required />
                  <button type="submit" className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 rounded text-white font-bold flex justify-center items-center gap-2 hover:from-blue-700 hover:to-blue-600">
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="mt-5 text-center text-gray-500 text-xs">100% Secure & Confidential</div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-lg p-4 text-center shadow text-blue-700">
                Need help? <a href="tel:+918187044222" className="underline">Call +91 8187 044222</a>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl mb-10 font-bold drop-shadow">
              Notice Handling Process
            </h2>
            <ol className="max-w-3xl mx-auto border-l-4 border-blue-400 pl-8 text-white space-y-10">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute -left-8 top-2 flex items-center justify-center w-8 h-8 rounded-full bg-yellow-400 font-bold text-blue-900 shadow">
                    {step}
                  </span>
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl mb-10 font-bold drop-shadow">
              Required Documents
            </h2>
            <div className="grid gap-6 max-w-4xl mx-auto grid-cols-1 md:grid-cols-3">
              {documents.map((doc, idx) => (
                <div key={idx} className="bg-white/20 p-6 rounded shadow cursor-pointer hover:bg-white/30">
                  <FileText size={26} className="mb-2 text-yellow-400" />
                  <span className="text-white">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold mb-10 text-center text-blue-900">FAQs</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="border rounded shadow overflow-hidden">
                <button className="w-full flex justify-between items-center p-4 font-semibold text-blue-800 hover:bg-gray-50" onClick={() => setFaqOpen(faqOpen === idx ? null : idx)} aria-expanded={faqOpen === idx}>
                  {q}
                  <ChevronDown className={`transition-transform ${faqOpen === idx ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === idx && <div className="p-4">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl mb-10 font-bold drop-shadow">
              What Our Clients Say
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/20 rounded p-6 shadow hover:bg-white/30 cursor-pointer transition transition-shadow">
                  <div className="mb-2 flex gap-2">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 text-white">{name} - {business}</p>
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
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
