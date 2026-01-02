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
import ServiceInquiryForm from "@/components/ServiceInquiryForm";

const benefits = [
  {
    icon: <User size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Mandatory for TDS/TCS",
    desc: "Required for all entities responsible for Tax Deducted/Collected at Source.",
  },
  {
    icon: <Shield size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Smooth Tax Compliance",
    desc: "Ensures correct filing and credit of TDS/TCS with the Income Tax Department.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600 animate-bounce-slow" />,
    title: "Simple Registration",
    desc: "Online application with minimal documents and quick processing.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Determine Eligibility",
    desc: "Any person responsible for deducting/collecting TDS/TCS must obtain TAN.",
  },
  {
    step: 2,
    title: "Prepare Required Documents",
    desc: "Identity proof, address proof, PAN of responsible person, business registration documents.",
  },
  {
    step: 3,
    title: "Fill Application Form (49B)",
    desc: "Submit application online via NSDL or UTIITSL portals with accurate details.",
  },
  {
    step: 4,
    title: "Pay Application Fee",
    desc: "Pay the processing fee of Rs.77 (inclusive of GST) online or by demand draft.",
  },
  {
    step: 5,
    title: "Verification by Authorities",
    desc: "Application is verified and TAN allotment is processed by the authorities.",
  },
  {
    step: 6,
    title: "Receive TAN",
    desc: "TAN is sent to registered address; use it in all TDS/TCS returns and challans.",
  },
];

const faqs = [
  {
    q: "What is TAN?",
    a: "Tax Deduction and Collection Account Number, mandatory for TDS/TCS compliance.",
  },
  {
    q: "Who needs TAN?",
    a: "Entities responsible for deducting/collecting TDS or TCS under the Income Tax Act.",
  },
  {
    q: "How to apply for TAN?",
    a: "Apply online via NSDL or UTIITSL portals using Form 49B with required documents.",
  },
  {
    q: "What documents are required?",
    a: "Identity proof, address proof, PAN, business registration certificate, authorisation letter (if applicable).",
  },
];

const testimonials = [
  {
    name: "Rohit Sharma",
    business: "Sharma Enterprises",
    comment: "Quick and easy TAN registration service, highly recommended.",
    rating: 5,
  },
  {
    name: "Anjali Mehta",
    business: "Mehta Traders",
    comment: "Professional support throughout TAN registration and activation process.",
    rating: 5,
  },
];

const documents = [
  "Proof of Identity and Address",
  "PAN card of responsible person",
  "Business Registration Certificate",
  "Authorization Letter (if applicable)",
];

export default function TANRegistration() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/hero-pattern.jpg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                TAN Registration
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                Register for TAN <span className="text-yellow-300">Online</span>
              </h1>
              <p className="mb-6 drop-shadow-lg">
                Obtain your Tax Deduction and Collection Account Number easily through our step-by-step procedure.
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
                <span className="text-3xl font-bold">₹799</span>
                <span className="line-through text-blue-200">₹1,999</span>
                <span className="bg-green-500 px-3 py-1 rounded text-xs text-white font-semibold">60% OFF</span>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 px-6 py-2 rounded-lg shadow-md font-semibold text-white hover:bg-green-700"
                >
                  <Phone size={20} /> Get Consultation
                </a>

                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-lg shadow-md font-semibold text-white hover:bg-white/30"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>

              <div className="mt-2 flex items-center gap-2 text-yellow-300 text-sm">
                <Star size={18} /> 4.9 (200+ Reviews)
              </div>
            </div>

            <div className="w-full lg:w-96">
              <ServiceInquiryForm serviceName="TAN Registration" price="₹799" />
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
              TAN Registration Process
            </h2>
            <ol className="max-w-xl mx-auto border-l-4 border-yellow-400 pl-8 space-y-8 text-yellow-300">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative">
                  <span className="absolute left-[-1.75rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 shadow-lg text-blue-900 font-bold text-lg">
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
            <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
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

        <section className="container mx-auto px-4">
          <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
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
            <h2 className="text-yellow-300 text-3xl font-bold mb-10 drop-shadow text-center">
              What Our Clients Say
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-white/20 p-6 rounded-lg shadow cursor-pointer transition hover:bg-white/30"
                >
                  <div className="flex mb-3 space-x-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{t.comment}</p>
                  <p className="mt-2 text-yellow-300 font-semibold">{t.name} - {t.business}</p>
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
