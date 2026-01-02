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
    title: "Enhanced Security",
    desc: "Mandatory Multi-Factor Authentication (MFA) prevents unauthorized access on GST portal."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Transparent ITC Distribution",
    desc: "All businesses with multiple GSTINs need ISD registration for proper Input Tax Credit allocation."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Standardized Compliance",
    desc: "Updated return formats and e-invoice thresholds simplify GST reporting."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Reduced Fraud Risk",
    desc: "Stricter e-way bill regulations and mandatory biometric verification improve compliance integrity."
  },
];

const processSteps = [
  {
    step: 1,
    title: "Enable MFA on GST Portal",
    desc: "All taxpayers to set up Multi-Factor Authentication for secure login and transactions."
  },
  {
    step: 2,
    title: "Obtain ISD Registration",
    desc: "Entities with multiple GST registrations must obtain and maintain Input Service Distributor status."
  },
  {
    step: 3,
    title: "Adopt New Return Formats",
    desc: "Switch to updated GSTR-7 and GSTR-8 formats with detailed invoice-level TDS/TCS reporting."
  },
  {
    step: 4,
    title: "Comply with E-Way Bill Rules",
    desc: "Generate e-way bills only for invoices issued within 180 days; adhere to new validity caps."
  },
  {
    step: 5,
    title: "Lower E-Invoicing Threshold",
    desc: "Businesses crossing ₹1 crore aggregate turnover must comply with e-invoicing requirements."
  },
  {
    step: 6,
    title: "Complete Biometric Verification",
    desc: "Company directors/proprietors must undergo mandatory biometric & document verification at GST Suvidha Kendras."
  },
];

const faqs = [
  {
    q: "Who must comply with the new GST amendments?",
    a: "All GST registered taxpayers, with special focus on companies with multiple GSTINs."
  },
  {
    q: "What is an ISD and why is registration mandatory?",
    a: "Input Service Distributor helps allocate ITC correctly among multiple units and is now mandatory for eligible taxpayers."
  },
  {
    q: "How does MFA improve GST security?",
    a: "MFA requires multiple verification factors, reducing risk of fraudulent access to GST accounts."
  },
  {
    q: "What happens if a taxpayer misses biometric verification?",
    a: "Failure to complete verification may result in delay or suspension of GST registration and services."
  },
];

const testimonials = [
  {
    name: "Karan Malhotra",
    business: "Malhotra Logistics",
    comment: "GST amendments initially seemed complex, but expert help made compliance seamless.",
    rating: 5,
  },
  {
    name: "Rekha Singh",
    business: "Singh Textiles",
    comment: "Updated processes and support ensured we adapted to new GST rules without penalties.",
    rating: 5,
  },
];

const documents = [
  "Valid GST Registration Certificate",
  "PAN and Aadhaar of Business and Directors",
  "Proof of Address of Business Establishment",
  "Biometric Authentication Documents",
  "Details of Multiple GSTINs (for ISD registration)",
  "Updated E-Invoice Format Templates",
];

const GSTAmendment = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />
      <main className="bg-[#f9fafb] min-h-screen pb-12">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                GST Amendment 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Key <span className="text-yellow-300">GST Amendments</span> from April 2025
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Understand the critical GST amendments effective from April 1, 2025, including MFA mandate, ISD registration, return updates, and new compliance rules.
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

              <div className="mb-6 text-yellow-200 text-3xl font-bold drop-shadow">
                Stay Updated & Compliant
              </div>

              <div className="flex gap-4">
                <a href="https://wa.me/918187987654" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold shadow hover:bg-green-600 transition">
                  <Phone size={20} /> Get Expert Advice
                </a>
                <a href="mailto:info@example.com" className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold shadow hover:bg-white/30 transition">
                  <Mail size={20} /> Contact Us
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
              <h2 className="mb-6 text-center text-xl font-bold text-gray-900">Request Callback</h2>
              <form onSubmit={e => { e.preventDefault(); alert('Thank you! Our team will contact you soon.'); }} className="space-y-4">
                <input type="text" name="name" placeholder="Your Name" required className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400" />
                <input type="email" name="email" placeholder="Email Address" required className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400" />
                <input type="tel" name="phone" placeholder="Mobile Number" required className="w-full rounded border px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-400" />
                <button type="submit" className="w-full rounded bg-blue-600 py-3 text-white font-bold hover:bg-blue-700">Request Callback <ArrowRight size={18} /></button>
              </form>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-white">GST Amendment Effective Steps</h2>
            <ol className="max-w-3xl mx-auto border-l-4 border-blue-400 pl-8 text-white space-y-8">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">{step}</span>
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
            <h2 className="mb-10 text-center text-3xl font-bold text-black drop-shadow">Documents Related to GST Amendments</h2>
            <ul className="mx-auto max-w-3xl grid gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-3 rounded border border-gray-300 bg-gray-100 p-4 shadow hover:bg-gray-200 transition">
                  <FileText className="text-gray-700" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold text-white drop-shadow">Frequently Asked Questions</h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {faqs.map(({ q, a }, idx) => (
                <div key={idx} className="rounded bg-blue-600 border border-blue-500 p-6">
                  <button className="flex w-full justify-between font-semibold text-white focus:outline-none" onClick={() => setFaqOpen(faqOpen === idx ? null : idx)} aria-expanded={faqOpen === idx}>
                    <span>{q}</span>
                    <ChevronDown className={`${faqOpen === idx ? "rotate-180" : ""} transition-transform`} />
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
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">What Our Clients Say</h2>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="rounded border border-gray-300 bg-white p-6 shadow hover:bg-gray-50">
                  <div className="mb-3 flex space-x-1">
                    {[...Array(rating)].map((_, i) => (<Star key={i} className="text-yellow-400" />))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 font-semibold text-gray-800">{name} - {business}</p>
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

export default GSTAmendment;
