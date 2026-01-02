import { useState } from "react";
import {
  User,
  Shield,
  FileText,
  Clock,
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
    title: "Opportunity to Defend",
    desc: "The hearing allows applicants to clarify objections and present evidence to support their trademark."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Legal Resolution",
    desc: "Disputes regarding objections or oppositions are resolved fairly through this formal process."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Official Recognition",
    desc: "Successful hearings lead to trademark registration and official rights confirmation."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Convenient Virtual Hearings",
    desc: "Many hearings are conducted via video conferencing, offering flexibility and efficiency."
  },
];

const processSteps = [
  {
    step: 1,
    title: "Receipt of Examination or Opposition Report",
    desc: "If the trademark examiner raises objections or a third party files opposition, a report is issued."
  },
  {
    step: 2,
    title: "Response to Objections",
    desc: "Applicant submits a detailed response addressing the raised concerns within the stipulated time."
  },
  {
    step: 3,
    title: "Requesting a Hearing",
    desc: "If the response is insufficient, the Registrar may schedule a hearing to discuss the issues."
  },
  {
    step: 4,
    title: "Preparation for Hearing",
    desc: "Compile arguments, documents, and evidence to present a strong case."
  },
  {
    step: 5,
    title: "Conducting the Hearing",
    desc: "The hearing is held before the Registrar or Hearing Officer; applicants and opponents can present their cases."
  },
  {
    step: 6,
    title: "Final Decision",
    desc: "The Registrar issues an order approving or refusing the trademark application based on hearing outcomes."
  },
];

const faqs = [
  {
    q: "What triggers a trademark hearing?",
    a: "A hearing is scheduled if objections are unresolved or if there is a filed opposition."
  },
  {
    q: "Can hearings be attended virtually?",
    a: "Yes, many hearings are conducted via video conferencing for convenience."
  },
  {
    q: "Do I need a lawyer for the hearing?",
    a: "While self-representation is allowed, legal counsel can enhance your chances of success."
  },
  {
    q: "What if I miss the hearing?",
    a: "Non-attendance may result in application refusal; rescheduling requests are advisable if unavoidable."
  },
];

const testimonials = [
  {
    name: "Rohit Mehra",
    business: "Mehra Tech Solutions",
    comment: "The hearing was efficiently managed online. Lawyers guided us through objections to successful registration.",
    rating: 5,
  },
  {
    name: "Anjali Verma",
    business: "Verma Enterprises",
    comment: "Support during trademark hearing was invaluable. Our case was well prepared, resulting in acceptance.",
    rating: 5,
  },
];

const documents = [
  "Examination report and objections notice",
  "Supporting evidence and prior art documents",
  "Legal counter statements and affidavits",
  "Power of attorney if represented by agent",
  "Correspondence with Trademark Office",
  "Video conferencing setup details if attended remotely",
];

const sampleCertificateUrl = "https://ipindia.gov.in/writereaddata/Portal/Images/Official_Trademark_Certificate.pdf";

const TrademarkHearing = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/pattern.svg')] bg-cover bg-center"
            aria-hidden="true"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Info Panel */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block rounded-md bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                Trademark Hearing 2025
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Trademark <span className="text-yellow-300">Hearing Process</span>
              </h1>

              <p className="mb-6 text-lg font-medium drop-shadow">
                Understand the formal hearing process in trademark registration where applicants address objections and oppositions to secure their brand rights.
              </p>

              <ul className="mb-6 space-y-2">
                {benefits.map(({ icon, title, desc }, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    {icon}
                    <div>
                      <h3 className="text-lg font-semibold">{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mb-6 text-yellow-200 text-3xl font-bold drop-shadow">Adhere to Procedure for Success</div>

              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187654321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-md hover:bg-green-600 transition"
                >
                  <Phone size={20} /> Consultation
                </a>
                <a
                  href="mailto:info@yourdomain.com"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-md hover:bg-white/30 transition"
                >
                  <Mail size={20} /> Contact Us
                </a>
              </div>
            </div>

            {/* Form Section */}
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
              <h2 className="mb-6 text-center text-xl font-bold text-gray-900">
                Request a Callback
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! We will get back to you shortly.");
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full rounded border border-gray-300 px-4 py-3"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="w-full rounded border border-gray-300 px-4 py-3"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number"
                  required
                  className="w-full rounded border border-gray-300 px-4 py-3"
                />
                <button
                  type="submit"
                  className="w-full rounded bg-blue-600 py-3 text-white font-bold hover:bg-blue-700 transition"
                >
                  Request Callback <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Hearing Process */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">
              Trademark Hearing Process Steps
            </h2>
            <ol className="max-w-3xl mx-auto space-y-8 border-l-4 border-blue-400 pl-8 text-white">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute -left-8 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">{step}</span>
                  <h3 className="text-xl font-semibold mb-1">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-blue py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">
              Documents Required for Trademark Hearing
            </h2>
            <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 rounded border border-blue-300 bg-blue-100 p-4 text-black shadow hover:bg-blue-200 transition"
                >
                  <FileText className="text-blue-700" size={28} />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {faqs.map(({ q, a }, idx) => (
                <div
                  key={idx}
                  className="rounded bg-blue-600 border border-blue-500 p-6"
                >
                  <button
                    className="flex w-full items-center justify-between font-semibold text-white cursor-pointer focus:outline-none"
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    aria-expanded={faqOpen === idx}
                  >
                    <span>{q}</span>
                    <ChevronDown
                      className={`transition-transform ${
                        faqOpen === idx ? "rotate-180" : ""
                      }`}
                    />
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
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow">
              Client Testimonials
            </h2>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="rounded border border-blue-300 p-6 shadow hover:bg-blue-50">
                  <div className="mb-3 flex space-x-1">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 font-semibold text-black">
                    {name} - {business}
                  </p>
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

export default TrademarkHearing;
