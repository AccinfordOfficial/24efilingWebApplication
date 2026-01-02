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
    title: "Unique Brand Identity",
    desc: "A professionally designed logo sets your business apart, creating instant recognition."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "High-Quality Design",
    desc: "Custom logos crafted by expert designers reflecting your vision and values."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Multiple Format Delivery",
    desc: "Receive your logo in various digital formats suitable for print, web, and merchandise."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "IP Ready for Protection",
    desc: "Final logos can be used for trademark registration and design protection"
  },
];

const processSteps = [
  {
    step: 1,
    title: "Requirement Analysis",
    desc: "Understand your business goals, target audience, and design preferences."
  },
  {
    step: 2,
    title: "Creative Concept Development",
    desc: "Designers create initial logo concepts incorporating brand message and industry trends."
  },
  {
    step: 3,
    title: "Customer Feedback",
    desc: "Receive multiple options and refine selected designs based on your feedback."
  },
  {
    step: 4,
    title: "Finalization",
    desc: "Select the final logo design approved for various brand applications."
  },
  {
    step: 5,
    title: "Delivery",
    desc: "Get logo files in formats like PNG, JPEG, SVG, EPS for versatile usage."
  },
  {
    step: 6,
    title: "Trademark & Design Consultation",
    desc: "Advice on how to legally protect your logo via trademarks and design registrations."
  },
];

const faqs = [
  {
    q: "Why is a professional logo important?",
    a: "It forms the face of your brand and creates lasting impressions on customers."
  },
  {
    q: "Can I register my logo as a trademark?",
    a: "Yes, logos are primary candidates for trademark registration to protect your brand."
  },
  {
    q: "How many initial designs will I receive?",
    a: "Typically, you receive 3-5 initial concepts for review and refinement."
  },
  {
    q: "What if I want edits later?",
    a: "Most services include revision rounds within the project scope before final delivery."
  },
];

const testimonials = [
  {
    name: "Sonal Gupta",
    business: "Sonal's Boutique",
    comment: "The logo design perfectly captured our brand essence. Highly recommended service!",
    rating: 5,
  },
  {
    name: "Rajesh Verma",
    business: "Verma Technologies",
    comment: "Creative team delivered multiple great options and quick revisions. Excellent experience.",
    rating: 5,
  },
];

const LogoDesigning = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />

      <main className="bg-[#f9fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/pattern.svg')] bg-cover bg-center"
            aria-hidden="true"
          />
          <div className="container mx-auto flex flex-col lg:flex-row px-4 py-16 gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block rounded-md bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                Logo Designing Services 2025
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Professional <span className="text-yellow-300">Logo Designing</span>
              </h1>

              <p className="mb-6 text-lg font-medium drop-shadow">
                Create impactful logos that define your brand's identity with custom design services by experienced professionals.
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

              <div className="mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">Starting at ₹5,000</span>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/918187654321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-lg hover:bg-green-600 transition"
                >
                  <Phone size={20} /> Get Free Consultation
                </a>

                <a
                  href="mailto:info@domain.com"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-lg hover:bg-white/30 transition"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
            </div>

            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
              <h2 className="mb-6 text-center text-xl font-bold text-gray-900">
                Request a Callback
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Our team will contact you shortly.");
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
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">
              Logo Designing Process
            </h2>
            <ol className="mx-auto max-w-3xl space-y-8 border-l-4 border-yellow-400 pl-10 text-white">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-8">
                  <div className="absolute -left-8 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">
                    {step}
                  </div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ Section */}

        <section className="bg-yellow-400 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-blue-900 drop-shadow">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-4">
              {faqs.map(({ q, a }, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white p-6 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <button
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    aria-expanded={faqOpen === idx}
                    className="flex w-full justify-between font-semibold text-blue-900 focus:outline-none"
                  >
                    <span>{q}</span>
                    <ChevronDown
                      className={`transition-transform ${
                        faqOpen === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {faqOpen === idx && (
                    <p className="mt-4 text-gray-700">{a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}

        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow">
              What Our Clients Say
            </h2>
            <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-gray-100 p-6 shadow-lg hover:shadow-xl"
                >
                  <div className="mb-3 flex space-x-1">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 font-semibold text-gray-700">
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


export default LogoDesigning;
