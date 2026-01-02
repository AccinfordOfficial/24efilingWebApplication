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
    title: "Continuous Brand Protection",
    desc: "Renewal ensures your trademark registration stays active and legally enforceable."
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Prevents Cancellation",
    desc: "Timely renewal stops your trademark from being removed from the registry."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Long-term Validity",
    desc: "Each renewal extends protection for 10 years from the date of expiry."
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Grace Period & Restoration",
    desc: "There is a 6-month grace period with surcharge; restoration possible within one year."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Check Expiry Date",
    desc: "Review your trademark’s registration expiry date and prepare for renewal in advance."
  },
  {
    step: 2,
    title: "Submit Renewal Application (Form TM-R)",
    desc: "File the TM-R form online or offline with necessary fees before expiration."
  },
  {
    step: 3,
    title: "Pay Renewal Fees",
    desc: "Pay statutory fees: Rs. 9,000 online (Rs. 10,000 physical) plus surcharge if late."
  },
  {
    step: 4,
    title: "Acknowledgement & Processing",
    desc: "Receive acknowledgement of renewal; no examination generally required."
  },
  {
    step: 5,
    title: "Publication in Journal",
    desc: "Renewal is published in Trademark Journal for any oppositions."
  },
  {
    step: 6,
    title: "Certificate of Renewal",
    desc: "On successful renewal, obtain an updated registration certificate valid for 10 years."
  },
];

const faqs = [
  {
    q: "When can I file for trademark renewal?",
    a: "Renewal can be filed any time within 1 year before expiry and up to 6 months after with surcharge."
  },
  {
    q: "What if I miss the renewal deadline?",
    a: "You can still renew within 6 months post-expiry by paying a surcharge to avoid removal."
  },
  {
    q: "Can anyone file the renewal application?",
    a: "The registered proprietor or authorized agent with Power of Attorney can file for renewal."
  },
  {
    q: "Is any examination done for renewals?",
    a: "No, renewal applications are not examined if filed timely with correct documents."
  }
];

const testimonials = [
  {
    name: "Anil Joshi",
    business: "Joshi Fabrics",
    comment: "Renewal was quick and without hassles thanks to expert guidance.",
    rating: 5,
  },
  {
    name: "Neha Gupta",
    business: "Gupta Innovations",
    comment: "Helpful checklist and clear instructions made renewal smooth and timely.",
    rating: 5,
  },
];

const documents = [
  "Filled Form TM-R",
  "Trademark registration certificate copy",
  "Applicant’s identity and address proof",
  "Power of attorney (if applicable)",
  "Renewal fee payment receipt",
];

const sampleCertificateUrl = "https://ipindia.gov.in/writereaddata/Portal/Images/TradeMarkRenewalCertificate.pdf";

const TrademarkRenewal = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.svg')] bg-cover bg-center"
          />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Info Panel */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="mb-4 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold drop-shadow">
                Trademark Renewal 2025
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight drop-shadow-lg md:text-5xl">
                Trademark <span className="text-yellow-300">Renewal Process</span>
              </h1>
              <p className="mb-6 text-lg font-medium drop-shadow">
                Renew your trademark to maintain exclusive rights and prevent cancellation. Timely renewal is essential to protect your brand identity.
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
                Renewal Fees ₹9,000 (Online)
              </div>

              <div className="flex gap-4">
                <a
                  href="https://wa.me/918187987654"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-green-500 px-6 py-2 font-semibold shadow hover:bg-green-600 transition"
                >
                  <Phone size={20} /> Get Assistance
                </a>
                <a
                  href="mailto:info@yourdomain.com"
                  className="inline-flex items-center gap-2 rounded bg-white/20 px-6 py-2 font-semibold shadow hover:bg-white/30 transition"
                >
                  <Mail size={20} /> Contact Us
                </a>
              </div>
            </div>

            {/* Premium Form Design */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Request Callback</h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thanks for contacting us. We will get back soon!");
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
                  Fast Renewal Process
                </div>
              </div>
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">Trademark Renewal Process</h2>
            <ol className="max-w-3xl mx-auto border-l-4 border-blue-400 pl-8 text-white space-y-8">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold text-blue-900 shadow">{step}</span>
                  <h3 className="text-xl font-semibold mb-1">{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">Documents Required for Renewal</h2>
            <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
              {documents.map((doc, idx) => (
                <li key={idx} className="flex items-center gap-3 rounded border border-blue-300 bg-blue-100 p-4 shadow hover:bg-blue-200 transition">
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
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">Frequently Asked Questions</h2>
            <div className="mx-auto max-w-3xl space-y-6">
              {faqs.map(({ q, a }, idx) => (
                <div key={idx} className="rounded bg-blue-600 border border-blue-500 p-6">
                  <button className="flex w-full items-center justify-between font-semibold text-white focus:outline-none" onClick={() => setFaqOpen(faqOpen === idx ? null : idx)} aria-expanded={faqOpen === idx}>
                    <span>{q}</span>
                    <ChevronDown className={`${faqOpen === idx ? "rotate-180" : ""} transition-transform`} />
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
            <h2 className="mb-10 text-center text-3xl font-bold drop-shadow text-black">What Our Clients Say</h2>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="rounded border border-blue-300 bg-white p-6 shadow hover:bg-blue-50">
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

export default TrademarkRenewal;
