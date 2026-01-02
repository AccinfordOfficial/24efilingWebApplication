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
    title: "Tax Benefits to Donors",
    desc: "Donors get 50% or 100% tax deduction under Section 80G on donations to registered NGOs.",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Enhanced Fundraising",
    desc: "80G registration attracts more donors and help NGOs fundraise efficiently and transparently.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Valid For 5 Years",
    desc: "Registration is valid for 5 years and requires timely renewal to maintain tax benefits.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Mandatory for Grants",
    desc: "Required for receiving grants from government and corporate CSR funding.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Prerequisite - Obtain 12A Registration",
    desc: "Ensure your NGO or trust has valid 12A registration before applying for 80G.",
  },
  {
    step: 2,
    title: "Prepare Application and Documents",
    desc: "Collect audited financial statements, trustee details, trust deed, and activity reports.",
  },
  {
    step: 3,
    title: "Apply Online on Income Tax Portal",
    desc: "File application in Form 10G with necessary details and upload scanned documents.",
  },
  {
    step: 4,
    title: "Acknowledgement and Tracking",
    desc: "Receive application number and track the status on the portal during processing.",
  },
  {
    step: 5,
    title: "Verification and Inspection",
    desc: "Tax officials may visit premises for verification or ask for additional documents.",
  },
  {
    step: 6,
    title: "Approval and Issuance",
    desc: "Upon approval, find certified 80G registration with unique certificate number online.",
  },
  {
    step: 7,
    title: "Timely Renewal",
    desc: "Apply for renewal before expiry to continue availing tax exemption benefits.",
  },
];

const faqs = [
  {
    q: "What is Section 80G Registration?",
    a: "It’s a certification that allows donors to claim tax deductions on donations to registered charitable organizations.",
  },
  {
    q: "Who is eligible for 80G registration?",
    a: "Charitable trusts, NGOs, societies involved in charitable activities and complying with income tax regulations.",
  },
  {
    q: "Is 12A registration mandatory before 80G?",
    a: "Yes, only entities with valid 12A registration can apply for 80G certificate.",
  },
  {
    q: "How long does 80G registration take?",
    a: "Usually 3 to 6 months, including scrutiny and possible inspections by tax authorities.",
  },
  {
    q: "What happens if renewal is missed?",
    a: "If renewal is not done timely, 80G benefits lapse and need reapplication.",
  },
];

const testimonials = [
  {
    name: "Neha Kulkarni",
    business: "Helping Hands NGO",
    comment:
      "80G registration process was smooth with expert help. Our donors are happy with the tax benefits.",
    rating: 5,
  },
  {
    name: "Amit Desai",
    business: "Green Future Trust",
    comment:
      "Clear guidance on documentation and timely follow-up ensured our 80G approval without hassle.",
    rating: 5,
  },
];

const documents = [
  "12A registration certificate",
  "Trust deed/Society registration certificate",
  "PAN card of Trust/NGO",
  "Audited financial statements for last 3 years",
  "List of trustees/office bearers",
  "Activity report and objectives of organization",
  "Proof of bank account",
  "Address proof of registered office",
];

const sampleCertificateUrl =
  "https://example.com/sample-80G-certificate.pdf"; // Replace with actual URL

const Section80GRegistration = () => {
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
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 inline-block rounded-md bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                80G Registration 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Section <span className="text-yellow-300">80G Registration</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Obtain the 80G certificate to let donors avail tax deductions. Our experts provide seamless online registration and renewal assistance.
              </p>

              <ul className="space-y-2 mb-6">
                {benefits.map(({ title, desc }, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-300" />
                    <div>
                      <h3 className="text-lg font-semibold">{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mb-6">
                <span className="mr-4 rounded bg-yellow-400 px-6 py-2 text-3xl font-bold drop-shadow">
                  ₹4,999
                </span>
                <span className="line-through text-sm text-yellow-200">₹9,999</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/918187987654"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold text-white drop-shadow hover:bg-green-600 transition"
                >
                  <Phone size={20} />
                  Get Free Consultation
                </a>
                <a
                  href="mailto:info@example.com"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold text-white drop-shadow hover:bg-white/30 transition"
                >
                  <Mail size={20} />
                  Email Us
                </a>
              </div>
            </div>

            {/* Right Content - Form */}
            <div className="w-full lg:w-[420px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Request 80G Callback</h2>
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
                  <Star size={14} className="inline-block text-yellow-400 mr-1" /> 100% Secure & Confidential
                </div>

                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm border-4 border-white">
                   Expert 80G Support
                </div>
              </div>

               <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-yellow-400 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-gray-900 drop-shadow">
              80G Registration Process
            </h2>
            <ol className="mx-auto max-w-3xl space-y-8 rounded border border-yellow-300 bg-yellow-100 p-8 text-gray-900">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <div className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400 font-bold text-gray-900 shadow">
                    {step}
                  </div>
                  <h3 className="mb-1 text-lg font-semibold">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-gray-900 drop-shadow">
              Documents Required for 80G Registration
            </h2>
            <ul className="mx-auto grid max-w-3xl gap-4 text-gray-900 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li
                  key={idx}
                  className="rounded border border-gray-300 bg-white p-4 shadow hover:bg-yellow-50 flex items-center gap-3"
                >
                  <FileText className="text-yellow-500" size={28} />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-yellow-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-gray-900 drop-shadow">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-4">
              {faqs.map(({ q, a }, idx) => (
                <div
                  key={idx}
                  className="rounded border border-yellow-300 bg-yellow-100 p-5 shadow"
                >
                  <button
                    onClick={() =>
                      setFaqOpen(faqOpen === idx ? null : idx)
                    }
                    aria-expanded={faqOpen === idx}
                    className="flex w-full items-center justify-between font-semibold focus:outline-none"
                  >
                    <span>{q}</span>
                    <ChevronDown
                      className={`${
                        faqOpen === idx ? "rotate-180" : ""
                      } transition-transform`}
                    />
                  </button>
                  {faqOpen === idx && <p className="mt-3">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-yellow-400 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-gray-900 drop-shadow">
              What Our Clients Say
            </h2>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div
                  key={idx}
                  className="rounded border border-yellow-300 bg-yellow-100 p-5 shadow"
                >
                  <div className="mb-3 flex space-x-1">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="text-yellow-500" />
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

      <style>{`
        .drop-shadow {
          text-shadow: 0 1px 3px rgba(0,0,0,0.3);
        }
      `}</style>
    </>
  );
};

export default Section80GRegistration;
