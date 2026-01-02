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
import ServiceInquiryForm from "@/components/ServiceInquiryForm";

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Legal Compliance",
    desc: "Registrations under GST ensure compliance with tax laws and avoid penalties.",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Input Tax Credit",
    desc: "Claim input tax credit to reduce the overall tax burden on your business.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Interstate & Intrastate Taxation",
    desc: "Seamless tax payment across states with unified GST registration.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Smooth Business Operations",
    desc: "GST registration facilitates business expansion, supply chain visibility, and better compliance.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Determine Eligibility",
    desc: "Assess if your business meets turnover or category criteria for compulsory GST registration.",
  },
  {
    step: 2,
    title: "Collect Documents",
    desc: "Gather PAN, Aadhaar, business address, bank account, and promoter details.",
  },
  {
    step: 3,
    title: "Create GST Portal Account",
    desc: "Register on the GST portal as a new taxpayer.",
  },
  {
    step: 4,
    title: "Fill GST Application Form",
    desc: "Complete the online GST REG-01 form with required business information.",
  },
  {
    step: 5,
    title: "Upload Documents & Submit",
    desc: "Attach scanned documents and submit the application for processing.",
  },
  {
    step: 6,
    title: "Verification and Approval",
    desc: "GST officer verifies details and approves the registration, issuing GSTIN.",
  },
  {
    step: 7,
    title: "Download GSTIN and Certificate",
    desc: "Download your GST registration certificate for compliance and record.",
  },
];

const documents = [
  "PAN Card of the Business",
  "Aadhaar Card/PAN Card of Promoters/Partners",
  "Proof of Business Address",
  "Bank Account Statement/Cancelled Cheque",
  "Photographs of Promoters/Partners",
  "Authorization Letter (if applicable)",
];

const testimonials = [
  {
    name: "Rohit Sharma",
    business: "Sharma Enterprises",
    comment:
      "GST registration was quick and smooth. The guidance given helped us avoid delays.",
    rating: 5,
  },
  {
    name: "Neha Joshi",
    business: "Joshi Traders",
    comment:
      "Excellent support throughout GST filing and registration. Very satisfied.",
    rating: 5,
  },
];

const GSTRegistration = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />
      <main className="bg-[#f9fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/assets/pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block bg-white/20 rounded px-4 py-1 text-xs font-semibold drop-shadow">
                GST Registration 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                GST <span className="text-yellow-300">Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Register your business under GST regime to ensure compliance, seamless tax payments and access to government benefits.
              </p>
              <ul className="mb-6 space-y-2">
                {benefits.map((b, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    {b.icon}
                    <div>
                      <h3 className="text-lg font-semibold">{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6 text-yellow-200 text-3xl font-bold drop-shadow">
                Starting at ₹999 only
              </div>
              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187654321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white shadow-md hover:bg-green-600 transition"
                >
                  <Phone size={20} /> Get Quote
                </a>
                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white shadow-md hover:bg-white/30 transition"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
            </div>
            {/* Right Content */}
            <div className="w-full max-w-md">
              <ServiceInquiryForm serviceName="GST Registration" price="₹999" />
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-3xl font-bold text-white drop-shadow text-center">
              GST Registration Process
            </h2>
            <ol className="max-w-3xl mx-auto space-y-8 border-l-4 border-blue-400 pl-8 text-white">
              {processSteps.map((proc, idx) => (
                <li key={idx} className="relative pl-10">
                  <span className="absolute left-0 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">
                    {proc.step}
                  </span>
                  <h3 className="text-xl font-semibold mb-1">{proc.title}</h3>
                  <p>{proc.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-3xl font-bold drop-shadow text-center">
              Documents Required for GST Registration
            </h2>
            <ul className="mx-auto max-w-3xl grid gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 rounded border border-gray-300 bg-gray-100 p-4 shadow hover:bg-gray-200"
                >
                  <FileText className="text-gray-700" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-3xl font-bold text-white drop-shadow text-center">
              FAQs on GST Registration
            </h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {[
                {
                  q: "Is GST registration mandatory?",
                  a: "It is mandatory if your business turnover exceeds Rs. 40 lakhs (Rs. 20 lakhs for some states) or for specific categories.",
                },
                {
                  q: "How to apply for GST registration?",
                  a: "You can apply online through the GST portal by submitting required documents and information.",
                },
                {
                  q: "How long does GST registration take?",
                  a: "Generally, GST registration is processed within 7 working days if documents are in order.",
                },
                {
                  q: "Can I have multiple GST registrations?",
                  a: "Yes, businesses can have multiple registrations for different states or verticals.",
                },
              ].map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-blue-600 rounded p-6 border border-blue-500"
                >
                  <button
                    className="flex w-full justify-between font-semibold text-white focus:outline-none"
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    aria-expanded={faqOpen === idx}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`${
                        faqOpen === idx ? "rotate-180" : ""
                      } transition-transform`}
                    />
                  </button>
                  {faqOpen === idx && (
                    <p className="mt-3 text-white">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-3xl font-bold drop-shadow text-center">
              Client Testimonials
            </h2>
            <div className="mx-auto max-w-5xl grid gap-6 sm:grid-cols-2">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-gray-100 rounded p-6 shadow hover:shadow-lg"
                >
                  <div className="mb-3 flex space-x-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{t.comment}</p>
                  <p className="mt-2 font-semibold text-gray-800">
                    {t.name} – {t.business}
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

export default GSTRegistration;
