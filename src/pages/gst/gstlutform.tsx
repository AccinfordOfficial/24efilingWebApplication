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

// ✅ Benefits for GST LUT
const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Avoid IGST Payment",
    desc: "Export goods or services without paying IGST under bond or Letter of Undertaking (LUT).",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "100% Online Process",
    desc: "Apply LUT easily through the GST portal from the comfort of your home or office.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Quick Approval",
    desc: "LUT is typically approved within 24 hours of filing the application online.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Annual Renewal",
    desc: "LUT is valid for one financial year. Timely renewal ensures uninterrupted export benefits.",
  },
];

// ✅ Steps for GST LUT Registration
const processSteps = [
  {
    step: 1,
    title: "Login to GST Portal",
    desc: "Access the GST portal with your credentials and navigate to Services > User Services > Furnish LUT.",
  },
  {
    step: 2,
    title: "Select Financial Year",
    desc: "Choose the applicable financial year for which LUT is being applied.",
  },
  {
    step: 3,
    title: "Fill LUT Form",
    desc: "Enter exporter details, PAN, and declaration statements as per GST norms.",
  },
  {
    step: 4,
    title: "Upload Supporting Documents",
    desc: "Attach PAN, IEC certificate, and previous LUT acknowledgment if applicable.",
  },
  {
    step: 5,
    title: "Submit Application",
    desc: "Submit the LUT with DSC or EVC authentication and download the acknowledgment.",
  },
];

// ✅ FAQs for GST LUT
const faqs = [
  {
    q: "Who needs to apply for LUT under GST?",
    a: "Exporters of goods or services who want to supply without payment of IGST are required to furnish LUT.",
  },
  {
    q: "What is the validity of LUT?",
    a: "A Letter of Undertaking (LUT) is valid for one financial year and must be renewed annually.",
  },
  {
    q: "Is there any fee for LUT filing?",
    a: "No, furnishing an LUT is free of charge on the GST portal.",
  },
  {
    q: "What happens if LUT is not furnished?",
    a: "If LUT is not furnished, exporters are required to pay IGST on exports and claim a refund later.",
  },
];

// ✅ Client Testimonials
const testimonials = [
  {
    name: "Rajesh Gupta",
    business: "Global Exports Pvt Ltd",
    comment:
      "GST LUT registration process was smooth and hassle-free. Got approval in less than 24 hours!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    business: "Bright Trade Solutions",
    comment:
      "Highly recommended for LUT filing. Quick support and step-by-step guidance.",
    rating: 5,
  },
];

// ✅ Required Documents
const documents = [
  "PAN Card of Exporter",
  "GST Registration Certificate",
  "IEC (Import Export Code)",
  "Previous LUT Acknowledgment (if any)",
  "Authorized Signatory’s DSC or EVC Access",
];

const sampleCertificateUrl =
  "https://www.gst.gov.in/documents/sample-lut-acknowledgment.pdf";

const GSTLUTRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafd] min-h-screen pb-12">
        {/* ✅ Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Content */}
            <div className="flex-1 text-white">
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4 inline-block">
                GST LUT Registration 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                Apply for GST LUT <span className="text-yellow-300">Online</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium">
                Export without paying IGST! File your LUT online quickly and
                hassle-free with expert support.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> No IGST
                  Payment on Exports
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> 100% Online
                  Filing on GST Portal
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Approval in
                  24 Hours
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Annual
                  Renewal Service Available
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200">₹999</span>
                <span className="line-through text-blue-200">₹1,999</span>
                <span className="bg-green-400 text-white px-3 py-1 rounded text-xs font-semibold">
                  50% OFF
                </span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg"
                >
                  <Phone size={20} /> Get Free Consultation
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="flex items-center gap-2 text-yellow-200 text-sm mt-4">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (200+ reviews)
              </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">
                  Get Started Instantly
                </h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! Our team will contact you soon.");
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
                  Fast Approval Guaranteed
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* ✅ Benefits */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white text-center mb-10">
              Why Apply for GST LUT?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 p-8 rounded-2xl text-center hover:scale-105 transition"
                >
                  {b.icon}
                  <h3 className="text-white font-bold mt-3 mb-1">{b.title}</h3>
                  <p className="text-blue-100">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ✅ Process */}
        <section className="bg-blue-700 py-16">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            GST LUT Filing Process
          </h2>
          <ol className="border-l-4 border-blue-300 pl-12 max-w-3xl mx-auto space-y-10">
            {processSteps.map((step) => (
              <li key={step.step} className="relative">
                <div className="absolute -left-12 top-0 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900 font-bold text-2xl">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-blue-100">{step.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ✅ Documents */}
        <section className="bg-blue-700 py-16">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Documents Required
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {documents.map((doc, i) => (
              <li
                key={i}
                className="bg-white/10 p-6 rounded-xl flex items-center gap-4"
              >
                <FileText size={26} className="text-yellow-300" />
                <span className="text-white">{doc}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ✅ FAQ */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border shadow overflow-hidden"
              >
                <button
                  className="w-full flex justify-between px-6 py-4 text-blue-800 font-semibold"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                >
                  {faq.q}
                  <ChevronDown
                    size={22}
                    className={`transition ${faqOpen === idx ? "rotate-180" : ""}`}
                  />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-4 text-blue-700">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default GSTLUTRegistration;
