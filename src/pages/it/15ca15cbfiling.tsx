import { useState } from "react";
import {
  User,
  Shield,
  CheckCircle,
  Star,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  FileText,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: <User size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Mandatory Compliance",
    desc:
      "Form 15CA and 15CB ensure compliance for foreign remittances exceeding ₹5 Lakhs.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Expert Certification",
    desc:
      "Form 15CB is certified by a Chartered Accountant confirming tax applicability and deductions.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Avoid Penalties",
    desc:
      "Timely filing of these forms helps avoid penalties under Section 271-I of the Income Tax Act.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Determine Applicability",
    desc:
      "File Form 15CA for foreign remittances; Form 15CB is needed for payments exceeding ₹5 lakhs and taxable.",
  },
  {
    step: 2,
    title: "Prepare Documents",
    desc:
      "Gather remittance details, PAN of remitter/remittee, and CA certificate (for 15CB).",
  },
  {
    step: 3,
    title: "Filing Form 15CB",
    desc:
      "Get the certificate from a Chartered Accountant specifying TDS details and compliance.",
  },
  {
    step: 4,
    title: "Filing Form 15CA Online",
    desc:
      "Submit appropriate part (A-D) of Form 15CA on Income Tax e-filing portal with prefilled details.",
  },
  {
    step: 5,
    title: "Verification and Processing",
    desc:
      "Verify submitted forms and keep acknowledgment for future reference and RBI compliance.",
  },
  {
    step: 6,
    title: "Maintain Records",
    desc:
      "Keep all related forms, certificates, and receipts safely for audit and compliance purposes.",
  },
];

const faqs = [
  {
    q: "What is the purpose of Form 15CA and 15CB?",
    a:
      "They declare foreign remittances and certify tax compliance for taxable payments to non-residents.",
  },
  {
    q: "When is Form 15CB required?",
    a:
      "When remittance amount exceeds ₹5 Lakhs and is taxable, certified by a Chartered Accountant.",
  },
  {
    q: "Is filing Form 15CA mandatory for all remittances?",
    a:
      "No, some remittances are exempt under Rule 37BB or specific approvals under FEMA.",
  },
  {
    q: "What are the penalties for non-filing?",
    a:
      "Penalties up to ₹1 lakh can be imposed for incorrect or non-filing as per Section 271-I.",
  },
];

const testimonials = [
  {
    name: "Ritika Sharma",
    business: "Sharma Exporters",
    comment:
      "Expert guidance made filing 15CA/15CB hassle-free and compliant with all rules.",
    rating: 5,
  },
  {
    name: "Karan Verma",
    business: "Verma Importers",
    comment:
      "Timely filing and professional help saved me from penalties and compliance issues.",
    rating: 5,
  },
];

const documents = [
  "Details of remittance and beneficiary",
  "PAN of remitter and remittee",
  "Chartered Accountant certificate (Form 15CB)",
  "Approval certificates (if any)",
  "Proof of payment and other financial records",
];

export default function Form15CA15CB() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/hero-pattern.jpg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                Form 15CA & 15CB Filing
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                File Your <span className="text-yellow-300">15CA & 15CB</span> Returns
              </h1>
              <p className="mb-6 drop-shadow-lg">
                Ensure compliance for foreign remittances with mandatory tax declarations.
              </p>

              <ul className="mb-6 space-y-4">
                {benefits.map(({ icon, title, desc }, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    {icon}
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">₹999</span>
                <span className="line-through text-blue-200">₹2,499</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs font-semibold text-white">
                  60% OFF
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 rounded-lg font-semibold shadow-md text-white hover:bg-green-700"
                >
                  <Phone size={20} /> Get Consultation
                </a>
                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 rounded-lg font-semibold shadow-md text-white hover:bg-white/30"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>

              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (200+ Reviews)
              </div>
            </div>

            <div className="w-full lg:w-96">
              <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-8 animate-fade-in relative">
                <h2 className="text-center text-xl font-bold mb-6 text-blue-900">
                  Request Callback
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! We will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 focus:ring-2 focus:ring-blue-300"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 focus:ring-2 focus:ring-blue-300"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 hover:brightness-110 shadow-lg transition"
                  >
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 rounded-full text-white px-5 py-1 font-bold shadow-lg border border-white text-sm">
                  Expert Help
                </div>
                <div className="mt-5 text-center text-gray-500 text-xs">
                  100% Secure & Confidential
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-300 text-center text-3xl font-bold mb-10 drop-shadow">
              15CA & 15CB Filing Process
            </h2>
            <ol className="max-w-xl mx-auto border-l-4 border-yellow-400 pl-8 space-y-8 text-yellow-300">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-[-1.75rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 shadow-md text-blue-900 font-bold text-lg">
                    {step}
                  </span>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-300 text-center text-3xl font-bold mb-10 drop-shadow">
              Documents Required
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="cursor-pointer bg-white/20 p-6 rounded-lg transition hover:bg-white/30"
                >
                  <FileText size={26} className="mb-3 text-yellow-400" />
                  <p>{doc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-14">
          <h2 className="text-yellow-300 text-center text-3xl font-bold mb-10 drop-shadow">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-4 font-semibold text-black hover:bg-gray-100 transition"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {q}
                  <ChevronDown
                    className={`${faqOpen === idx ? "rotate-180" : ""} transition`}
                  />
                </button>
                {faqOpen === idx && <div className="p-4">{a}</div>}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-300 text-3xl drop-shadow mb-10 text-center font-bold">
              What Our Clients Say
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div
                  key={idx}
                  className="bg-white/20 p-6 rounded-lg shadow cursor-pointer transition hover:bg-white/30"
                >
                  <div className="flex mb-3 space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="text-yellow-300 font-semibold mt-2">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .animate-bounce-slow {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-fade-in {
          animation: fadeIn 600ms ease forwards;
        }
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
