import { useState } from "react";
import {
  User,
  Clock,
  FileText,
  Shield,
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
    title: "Complete Financial Reporting",
    desc: "Provides a comprehensive summary of your GST transactions for the year.",
  },
  {
    icon: <User size={28} className="text-blue-600" />,
    title: "Legal Requirement",
    desc: "Mandatory filing to comply with GST regulations and maintain registration.",
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Reconciliation Support",
    desc: "Helps you reconcile monthly/quarterly returns and avoid penalties.",
  },
  {
    icon: <CheckCircle size={28} className="text-blue-600" />,
    title: "Penalty Avoidance",
    desc: "Timely filing helps you avoid late fees and interest charges.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Gather Monthly/Quarterly Returns",
    desc: "Collect all your GST returns for the financial year.",
  },
  {
    step: 2,
    title: "Download GSTR-9 Form",
    desc: "Obtain the annual return form from the GST portal.",
  },
  {
    step: 3,
    title: "Fill the Form Accurately",
    desc: "Enter all required details and perform reconciliation.",
  },
  {
    step: 4,
    title: "Submit Online",
    desc: "File your GSTR-9 before the due date via the GST portal.",
  },
  {
    step: 5,
    title: "Download Acknowledgment",
    desc: "Save the confirmation for your records.",
  },
];

const faqs = [
  {
    q: "Who is required to file the GST annual return?",
    a: "All registered normal taxpayers are required to file GSTR-9 annually.",
  },
  {
    q: "What is the deadline for GST annual return filing?",
    a: "Typically 31st December following the end of the financial year.",
  },
  {
    q: "What happens if I miss the filing deadline?",
    a: "Late filing results in penalties and loss of input tax credit.",
  },
  {
    q: "Are there any exemptions?",
    a: "Composition scheme taxpayers file GSTR-4 annually; some small taxpayers are exempt.",
  },
];

const testimonials = [
  {
    name: "Rajesh Mehta",
    business: "Mehta Electronics",
    comment: "Efficient handling of annual return filing saved me from penalties.",
    rating: 5,
  },
  {
    name: "Sneha Kapoor",
    business: "Kapoor Textiles",
    comment: "Great consulting and smooth GSTR-9 filing experience.",
    rating: 5,
  },
];

const documents = [
  "All monthly/quarterly GST returns",
  "Purchase and sales invoices",
  "Input tax credit reconciliation",
  "Payment challans",
];

const sampleCertificateUrl = "https://gst.gov.in/assets/sample/gstr-9-certificate.pdf";

export default function GSTAnnualReturn() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="bg-[#f7fafb] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24erliling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center"></div>
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-4">
                GST Annual Return 2025
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow">
                GST <span className="text-yellow-300">Annual Return</span> Filing
              </h1>
              <p className="mb-6 drop-shadow">
                File your GSTR-9 smoothly with expert help and avoid penalties by reconciling your returns annually.
              </p>
              <ul className="mb-6 space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    {b.icon}
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mb-6 flex items-center gap-4">
                <span className="text-3xl font-bold">₹1,999</span>
                <span className="ml-3 line-through text-blue-200">₹3,999</span>
                <span className="ml-3 bg-green-500 px-3 py-1 text-white rounded text-xs font-semibold">
                  50% OFF
                </span>
              </div>
              <div className="flex gap-4 flex-wrap">
                <a href="https://wa.me/918187044222" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold shadow">
                  <Phone size={20} /> Get Consultation
                </a>
                <a href="mailto:info@domain.com" className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold shadow">
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="mt-2 flex gap-2 items-center text-yellow-300">
                <Star size={18} /> <span>4.9/5 (200 Reviews)</span>
              </div>
            </div>
            <div className="w-full lg:w-[400px]">
              <div className="relative bg-white rounded-3xl p-6 border-4 border-blue-100 shadow-xl animate-fade-in">
                <h2 className="text-center text-xl font-bold mb-6 text-blue-900">Request a Callback</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thanks! We will contact you shortly.");
                  }}
                  className="space-y-4"
                >
                  <input required type="text" placeholder="Your Name" className="border-2 border-blue-100 rounded-xl w-full px-4 py-3 focus:ring-2 focus:ring-blue-300" />
                  <input required type="email" placeholder="Email Address" className="border-2 border-blue-100 rounded-xl w-full px-4 py-3 focus:ring-2 focus:ring-blue-300" />
                  <input required type="tel" placeholder="Mobile Number" className="border-2 border-blue-100 rounded-xl w-full px-4 py-3 focus:ring-2 focus:ring-blue-300" />
                  <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-3 font-bold rounded-xl shadow-lg flex justify-center items-center gap-2">
                    Request Callback <ArrowRight size={18} />
                  </button>
                </form>
                <div className="mt-3 text-center text-gray-500 text-xs">100% Secure & Confidential</div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-bold mb-10 drop-shadow">
              Annual Return Filing Process
            </h2>
            <ol className="max-w-3xl mx-auto space-y-10 border-l-4 border-blue-400 pl-8">
              {processSteps.map(({ step, title, desc }) => (
                <li key={step} className="relative pl-10">
                  <span className="absolute -left-8 top-2 flex items-center justify-center rounded-full bg-yellow-400 w-8 h-8 font-bold text-blue-900 shadow">
                    {step}
                  </span>
                  <h3 className="font-semibold text-white text-lg mb-1">{title}</h3>
                  <p className="text-blue-100">{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-bold mb-10 drop-shadow">
              Documents Required
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {documents.map((doc, idx) => (
                <div key={idx} className="bg-white/20 rounded-xl p-6 border border-blue-300 shadow-lg cursor-pointer hover:bg-white/30">
                  <FileText size={26} className="mb-2 text-yellow-400" />
                  <span className="text-white">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-14">
          <h2 className="text-center text-blue-900 text-3xl font-bold mb-8">FAQs</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({ q, a }, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-blue-100 shadow-md">
                <button
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-800 hover:bg-blue-50 transition"
                >
                  {q}
                  <ChevronDown
                    size={22}
                    className={faqOpen === idx ? "rotate-180 transition" : "transition"}
                  />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 py-4 text-blue-700">{a}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-white text-3xl font-bold mb-10 drop-shadow">
              What Our Clients Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              {testimonials.map(({ name, business, comment, rating }, idx) => (
                <div key={idx} className="bg-white/25 rounded-xl p-6 shadow-lg cursor-pointer hover:bg-white/40">
                  <div className="mb-4 flex gap-2">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-yellow-400" />
                    ))}
                  </div>
                  <p>{comment}</p>
                  <p className="mt-2 text-blue-100">{name} - {business}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
