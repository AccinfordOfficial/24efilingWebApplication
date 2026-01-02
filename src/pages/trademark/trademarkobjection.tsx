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
    title: "Timely Response",
    desc: "Ensures you address trademark office concerns promptly to keep your application active."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Clear Legal Position",
    desc: "Helps establish the distinctiveness and legality of your trademark to counter objections."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Opportunity to Defend",
    desc: "Allows you to clarify doubts or amend applications to avoid rejection."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Better Registration Chances",
    desc: "Effectively handling objections improves the likelihood of successful trademark registration."
  },
];

const processSteps = [
  {
    step: 1,
    title: "Receipt of Examination Report",
    desc: "The Trademark Office issues a report citing objections against your application."
  },
  {
    step: 2,
    title: "Review Objection Grounds",
    desc: "Carefully analyze the objections such as similarity to existing marks or lack of distinctiveness."
  },
  {
    step: 3,
    title: "Draft and Submit Reply",
    desc: "Prepare a formal reply addressing each objection, submitting supporting evidence as needed."
  },
  {
    step: 4,
    title: "Monitor Office Actions",
    desc: "Keep track of any further queries or communications from the Trademark Office."
  },
  {
    step: 5,
    title: "Attend Hearing if Required",
    desc: "Participate in the hearing scheduled by the Trademark Registry to present your case if needed."
  },
  {
    step: 6,
    title: "Final Decision",
    desc: "Trademark Office either approves or refuses your application based on your submissions."
  },
];

const faqs = [
  {
    q: "What is a trademark objection?",
    a: "It's a formal notice of issues discovered during examination which may prevent registration."
  },
  {
    q: "How long do I have to respond to an objection?",
    a: "A reply must be submitted within 30 days from receiving the examination report."
  },
  {
    q: "What happens if I ignore the objection?",
    a: "Ignoring objections may result in abandonment or refusal of your trademark application."
  },
  {
    q: "Can I appeal against refusal?",
    a: "Yes, you can appeal to the Intellectual Property Appellate Board if your application is refused."
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    business: "Sharma Enterprises",
    comment: "Expert guidance on objection replies helped us secure our trademark with confidence.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    business: "Verma Solutions",
    comment: "Handling the objection was smooth with professional support; our trademark got registered promptly.",
    rating: 5,
  },
];

const documents = [
  "Examination Report issued by Trademark Office",
  "Supporting evidence and prior usage documents",
  "Legal reply addressing objections",
  "Power of Attorney (if applicant is represented)",
  "Correspondence with the Registry",
];

const sampleCertificateUrl = "https://ipindia.gov.in/writereaddata/Portal/Images/Official_Trademark_Certificate.pdf";

const TrademarkObjection = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">

            {/* Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block rounded-md bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">Trademark Objection Process 2025</span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Trademark <span className="text-yellow-300">Objection</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Learn how to effectively respond to trademark objections issued by the Registrar during examination, securing your path to registration.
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

              <div className="mb-6 text-yellow-200 text-3xl font-bold drop-shadow">Respond Accurately & Timely</div>

              <div className="flex gap-4">
                <a href="https://wa.me/918165432100" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold shadow hover:bg-green-600 transition">
                  <Phone size={20} /> Consultation
                </a>
                <a href="mailto:info@ipindia.gov.in" className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold shadow hover:bg-white/30 transition">
                  <Mail size={20} /> Contact Us
                </a>
              </div>
            </div>

            {/* Premium Form Design */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Request Legal Assistance</h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! Our team will contact you shortly.");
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
                  Fast Response Guaranteed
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
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">Trademark Objection Process</h2>
            <ol className="max-w-3xl mx-auto border-l-4 border-blue-400 pl-8 text-white space-y-8">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">{step}</span>
                  <h3 className="text-xl font-semibold mb-1">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">Documents Required</h2>
            <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-3 rounded border border-gray-300 bg-gray-100 p-4 shadow hover:bg-gray-200 transition">
                  <FileText className="text-gray-700" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">Client Testimonials</h2>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="rounded border border-gray-300 p-6 bg-gray-50 shadow hover:bg-gray-100">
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

export default TrademarkObjection;
