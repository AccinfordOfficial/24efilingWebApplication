import { useState } from 'react';
import {
  User, Shield, FileText, Briefcase, Clock, CheckCircle, Star, Phone, Mail, ChevronDown, ArrowRight, Users
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';
import QuickRegistrationForm from '@/components/QuickRegistrationForm';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Limited Liability Structure",
    desc: "Each partner's liability is restricted to their agreed contribution. Personal assets are protected."
  },
  {
    icon: <Users size={28} className="text-blue-600" />,
    title: "Flexible Partnership",
    desc: "Enjoy the advantages of partnership and company structure—operational flexibility and legal protection."
  },
  {
    icon: <Briefcase size={28} className="text-blue-600" />,
    title: "Low Compliance Requirements",
    desc: "Fewer annual compliances, easier tax filings, and simplified audit norms."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Digital Registration & Management",
    desc: "100% online registration with transparent, real-time tracking via the MCA portal."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Digital Signature (DSC)",
    desc: "All designated partners must obtain DSC from an authorized agency for e-signing documents."
  },
  {
    step: 2,
    title: "Director Identification Number (DIN)",
    desc: "Apply for DIN for each partner to authenticate identity and eligibility."
  },
  {
    step: 3,
    title: "Name Reservation (RUN-LLP)",
    desc: "Reserve a unique LLP name online via the MCA V3 portal with instant availability check."
  },
  {
    step: 4,
    title: "Incorporation Application (FiLLiP)",
    desc: "Submit form FiLLiP with partner details, office address, documents, and registration fees."
  },
  {
    step: 5,
    title: "Draft and File LLP Agreement",
    desc: "Prepare the LLP Agreement, digitally signed and e-stamped, and file with MCA within 30 days."
  },
  {
    step: 6,
    title: "Receive Certificate of Incorporation",
    desc: "After approval, receive your LLP Registration Certificate and begin operations."
  }
];

const faqs = [
  {
    q: "How many partners are required to start an LLP?",
    a: "At least two designated partners are required; one must be a resident of India."
  },
  {
    q: "Is an LLP Agreement mandatory?",
    a: "Yes. The LLP Agreement defines mutual rights, duties, and the operational structure. It must be filed after incorporation."
  },
  {
    q: "Can foreign nationals become partners in LLP?",
    a: "Yes. Foreign nationals/entities can be partners, subject to FDI regulations and having a valid DIN/DSC."
  },
  {
    q: "Is audit mandatory for LLPs?",
    a: "Audit is mandatory only if annual turnover exceeds ₹40 lakhs or the contribution is more than ₹25 lakhs."
  }
];

const testimonials = [
  {
    name: "Amit Khanna",
    business: "LegalEdge LLP",
    comment: "Effortless digital process and excellent guidance. Registered our consultancy in just 8 days!",
    rating: 5
  },
  {
    name: "Priya Patel",
    business: "Prime Tax LLP",
    comment: "LLP agreement drafting and MCA filings were handled professionally. Highly recommended for new firms.",
    rating: 5
  }
];

const documents = [
  "PAN Card & Aadhaar Card of all Partners",
  "Passport Size Photographs (All Partners)",
  "Address Proof (Voter ID/Passport/Driving License)",
  "Latest Bank Statement or Utility Bill (All Partners, not older than 2 months)",
  "Proof of Registered Office Address (Rent Agreement & NOC from Owner)",
  "Digital Signature Certificate (DSC) for all Designated Partners",
  "Director Identification Number (DIN) for all Designated Partners",
  "LLP Agreement"
];

const sampleCertificateUrl = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Certificate_of_Recognition.pdf";

const LLPRegistration = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafd] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            {/* Left: Main Info */}
            <div className="flex-1 flex flex-col justify-center text-white">
              <div className="mb-4">
                <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-2 shadow backdrop-blur">
                  LLP Registration 2025
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Limited Liability Partnership <span className="text-yellow-300">Registration Online</span>
              </h1>
              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                Register your LLP easily with digital compliance, flexible partnership, affordable fees, and startup-friendly benefits. Simple, fast, and 100% online with expert support.
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> DSC & DIN for all Partners
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> LLP Registration Certificate
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Drafting of LLP Agreement
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> MCA Filing and CA Support
                </li>
              </ul>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹7,799</span>
                <span className="line-through text-blue-200">₹12,999</span>
                <span className="bg-green-400/90 text-white px-3 py-1 rounded text-xs font-semibold shadow">40% OFF</span>
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition"
                >
                  <Phone size={20} /> Get Free Consultation
                </a>
                <a
                  href="mailto:info@24efiling.com"
                  className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition"
                >
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <div className="flex items-center gap-2 text-yellow-200 text-sm font-semibold">
                <Star size={18} className="text-yellow-300" /> 4.9/5 (100+ reviews)
              </div>
            </div>
            {/* Right: Card */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <QuickRegistrationForm 
                className="w-full" 
                defaultMainService="startup" 
                defaultSubService="llp" 
              />
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              Why Register as LLP?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-3 border border-blue-400 hover:scale-105 hover:bg-white/20 transition-all duration-300 group cursor-pointer"
                >
                  <div className="mb-2 animate-bounce-slow group-hover:scale-125 transition">{b.icon}</div>
                  <div className="font-bold text-white text-lg text-center">{b.title}</div>
                  <div className="text-blue-100 text-center">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About LLP */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">What is Limited Liability Partnership (LLP)?</h2>
            <p className="text-blue-800 mb-3 text-lg">
              An LLP merges the benefits of both partnership and corporate structures. It is ideal for startups, consultants, or service businesses wanting flexible ownership and limited liability.
            </p>
            <ul className="list-disc pl-6 text-blue-700 space-y-1">
              <li>Minimum two partners required</li>
              <li>Flexible management structure</li>
              <li>Simple annual compliance</li>
              <li>No minimum capital requirement</li>
              <li>Efficient startup-friendly tax regime</li>
            </ul>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">
              LLP Registration Process
            </h2>
            <ol className="relative border-l-4 border-blue-300 pl-12 space-y-12 max-w-3xl mx-auto">
              {processSteps.map((step) => (
                <li key={step.step} className="ml-2 relative group">
                  <div className="absolute -left-12 top-1 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-400 flex items-center justify-center font-bold text-blue-900 border-4 border-white shadow-lg text-2xl group-hover:scale-110 transition">
                    {step.step}
                  </div>
                  <div className="font-bold text-white text-lg mb-1">{step.title}</div>
                  <div className="text-blue-100 text-base">{step.desc}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sample Certificate */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Sample LLP Registration Certificate</h2>
              <p className="text-blue-800 mb-3">
                After registration, you receive your official LLP Registration Certificate—proof of legal existence for statutory filing, tenders, and bank accounts.
              </p>
              <ul className="list-disc pl-6 text-blue-700 space-y-1">
                <li>Proof of registered partnership</li>
                <li>Essential for GST, IEC, and bank account opening</li>
                <li>Accepted by governments and corporations</li>
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <a href={sampleCertificateUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src="/placeholder.svg"
                  alt="Sample LLP Registration Certificate"
                  className="rounded-lg border-4 border-blue-100 shadow-2xl w-full max-w-xs hover:scale-105 transition"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Documents Section */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">Documents Required</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {documents.map((doc, i) => (
                <li
                  key={i}
                  className="bg-white/10 rounded-xl shadow-lg p-6 flex items-center gap-4 border border-blue-300 hover:bg-white/20 hover:scale-105 transition-all duration-300 group"
                >
                  <FileText size={26} className="text-yellow-300 group-hover:scale-125 transition" />
                  <span className="text-white font-medium">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-blue-100 shadow-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-blue-800 focus:outline-none text-lg transition hover:bg-blue-50"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  aria-expanded={faqOpen === idx}
                >
                  {faq.q}
                  <ChevronDown size={22} className={`transition-transform ${faqOpen === idx ? 'rotate-180' : ''}`} />
                </button>
                {faqOpen === idx && (
                  <div className="px-6 pb-4 text-blue-700 text-base animate-fade-in">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 border border-blue-300 hover:bg-white/20 hover:scale-105 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={20} className="text-yellow-300" />
                    ))}
                  </div>
                  <div className="text-white font-medium mb-1 text-lg">{t.comment}</div>
                  <div className="text-blue-100 text-base">{t.name} - {t.business}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-4 py-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl shadow-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">Ready to Register Your LLP?</h2>
              <p className="text-blue-100 mb-4 text-lg">
                Enjoy partnership flexibility with limited liability, digital support, and seamless compliance. Launch your LLP in days—get started now!
              </p>
              <a
                href="https://wa.me/918187044222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg text-lg transition"
              >
                <Phone size={24} /> Start Now on WhatsApp
              </a>
            </div>
            <div className="flex-1 flex justify-center">
              <img
                src={ProprietorshipImage}
                alt="LLP Registration"
                className="w-72 md:w-96 rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {/* Animations */}
      <style>{`
        .animate-bounce-slow {
          animation: bounce 2.5s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0);}
          50% { transform: translateY(-10px);}
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) both;
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(40px);}
          100% { opacity: 1; transform: translateY(0);}
        }
        .animate-fade-in {
          animation: fadeIn 0.5s both;
        }
        @keyframes fadeIn {
          from { opacity: 0;}
          to { opacity: 1;}
        }
      `}</style>
    </>
  );
};

export default LLPRegistration;
