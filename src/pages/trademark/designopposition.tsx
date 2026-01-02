import { useState } from 'react';
import {
  User, Shield, FileText, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Protect Original Designs",
    desc: "Oppose infringing or copied designs to safeguard your intellectual property rights."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Legal Recourse",
    desc: "Enables challenging unauthorized or improper design registrations effectively."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Maintain Market Position",
    desc: "Prevents competitors from misusing similar designs to confuse consumers."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Transparent Proceedings",
    desc: "Formal opposition ensures a fair process with opportunity for all parties to be heard."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Opposition Notice Filing",
    desc: "File a written notice of opposition citing grounds such as lack of novelty or similarity to your design."
  },
  {
    step: 2,
    title: "Applicant’s Response",
    desc: "Applicant must reply to the opposition with a counter-statement within prescribed timeframe."
  },
  {
    step: 3,
    title: "Evidence Submission",
    desc: "Both parties submit documentary evidence supporting their claims or defense."
  },
  {
    step: 4,
    title: "Hearing Before Controller",
    desc: "Opportunity to present oral arguments and rebuttals during hearings conducted by the Controller."
  },
  {
    step: 5,
    title: "Decision by Controller",
    desc: "Controller grants or refuses registration based on evidence and legal considerations."
  },
  {
    step: 6,
    title: "Post-Registration Cancellation (if applicable)",
    desc: "Opposition can be filed even post registration seeking cancellation on valid grounds."
  }
];

const faqs = [
  {
    q: "Who can file a design opposition?",
    a: "Any person who believes their design rights are infringed or the design lacks novelty can file opposition."
  },
  {
    q: "What are valid grounds for opposition?",
    a: "Lack of novelty, resemblance to existing design, functionality issues, or improper registration."
  },
  {
    q: "Is there a time limit to file opposition?",
    a: "Pre-registration opposition can be filed immediately after publication; post-registration cancellation follows statutory timelines."
  },
  {
    q: "What if I miss the opposition deadline?",
    a: "You can file for cancellation of design after registration, but pre-registration opposition is time-bound."
  }
];

const testimonials = [
  {
    name: "Riya Mehra",
    business: "Innovate Designs Pvt Ltd",
    comment: "The opposition process was efficiently handled and helped protect our original designs successfully.",
    rating: 5
  },
  {
    name: "Aakash Singh",
    business: "Creative Solutions",
    comment: "Clear guidance on filing oppositions saved us from unauthorized registrations. Professional and timely.",
    rating: 5
  }
];

const documents = [
  "Notice of Opposition (Form 19)",
  "Counter-statement (if Applicant)",
  "Affidavits supporting claims and evidence",
  "Design specifications and proof of originality",
  "Certificate of Registration (for post-registration cancellation)",
  "Communication copies with Controller"
];

const sampleCertificateUrl = "https://ipindia.gov.in/writereaddata/Portal/Images/Official_dsgn_cert.pdf";

const DesignOpposition = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                Design Opposition 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Design <span className="text-yellow-300">Opposition Process</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Safeguard your intellectual property by opposing copied or invalid design registrations. Understand the procedural steps and legal rights to protect your designs.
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
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">Protect Your Rights</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/918165432100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-lg hover:bg-green-600 transition"
                >
                  <Phone size={20} />
                  Consultation
                </a>
                <a
                  href="mailto:info@ipindia.gov.in"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-lg hover:bg-white/30 transition"
                >
                  <Mail size={20} />
                  Contact Us
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-xl">
              <h2 className="mb-6 text-center text-xl font-bold text-blue-900">
                Request Attorney Assistance
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for your request. Our IP experts will contact you soon.");
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number"
                  required
                  className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400"
                />
                <button
                  type="submit"
                  className="w-full rounded bg-blue-600 py-3 text-white font-bold hover:bg-blue-700"
                >
                  Request Callback <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">
              Design Opposition Process
            </h2>
            <ol className="mx-auto max-w-3xl space-y-8 border-l-4 border-blue-400 pl-8 text-white">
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
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">
              Required Documents for Design Opposition
            </h2>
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
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {faqs.map(({ q, a }, idx) => (
                <div
                  key={idx}
                  className="rounded border border-blue-500 bg-blue-600 p-6"
                >
                  <button
                    onClick={() =>
                      setFaqOpen(faqOpen === idx ? null : idx)
                    }
                    aria-expanded={faqOpen === idx}
                    className="flex w-full items-center justify-between font-semibold text-white focus:outline-none"
                  >
                    <span>{q}</span>
                    <ChevronDown
                      className={`${
                        faqOpen === idx ? "rotate-180" : ""
                      } transition-transform`}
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
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">
              Client Testimonials
            </h2>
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

export default DesignOpposition;
