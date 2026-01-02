// ...existing code...
import { useEffect, useState } from 'react';
import {
  FileText,
  Clock,
  Shield,
  Users,
  CheckCircle,
  Star,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProprietorshipImage from '@/assets/Proprietorshi.jpg';

const benefits = [
  {
    icon: <Shield size={28} className="text-blue-600" />,
    title: "Legal Compliance",
    desc: "Handle share transfers as per Companies Act and ensure proper documentation."
  },
  {
    icon: <Users size={28} className="text-blue-600" />,
    title: "Expert Support",
    desc: "Professional guidance on transfer process, stamp duty and filing requirements."
  },
  {
    icon: <FileText size={28} className="text-blue-600" />,
    title: "Document Preparation",
    desc: "Draft share transfer deed, board resolution and related documents."
  },
  {
    icon: <Clock size={28} className="text-blue-600" />,
    title: "Fast Processing",
    desc: "Quick processing of transfers and timely updates to statutory records."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Review Documents",
    desc: "Check share certificates, transfer deeds and supporting documents."
  },
  {
    step: 2,
    title: "Board Approval",
    desc: "Obtain board resolution approving share transfer."
  },
  {
    step: 3,
    title: "Execute Transfer",
    desc: "Complete transfer deed with proper stamp duty and signatures."
  },
  {
    step: 4,
    title: "Update Records",
    desc: "Update share register, issue new certificates and provide final confirmation."
  }
];

const faqs = [
  {
    q: "What documents are needed for share transfer?",
    a: "Share transfer deed (Form SH-4), original share certificates, board resolution, PAN & address proofs of transferor/transferee and proof of consideration."
  },
  {
    q: "Is stamp duty applicable?",
    a: "Yes — stamp duty depends on the share value and state regulations. We calculate the correct stamp duty and advise payment method."
  },
  {
    q: "How long does a share transfer take?",
    a: "Typically 1–2 weeks after receipt of complete documents and board approval. Time may vary with stamping and courier timelines."
  },
  {
    q: "Do I need ROC filing for share transfers?",
    a: "Usually ROC filing is not required for private company share transfers, but statutory registers must be updated. We verify if any specific filings are applicable for your company."
  }
];

const testimonials = [
  {
    name: "Amit Patel",
    business: "Patel Trading Co",
    comment: "Professional handling of share transfer process. Clear documentation support and quick turnaround.",
    rating: 5
  },
  {
    name: "Sneha Reddy",
    business: "SR Enterprises",
    comment: "Smooth transfer completion with accurate stamp duty guidance and register updates.",
    rating: 5
  }
];

const documents = [
  "Share transfer deed (SH-4)",
  "Original share certificates",
  "Board resolution",
  "PAN cards of parties",
  "Address proofs",
  "Proof of payment/consideration"
];

const sampleCertificateUrl = "https://www.24efiling.com/assets/sample-share-transfer.png";

const ShareTransfers = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  useEffect(() => {
    const title = "Share Transfer Service | 24eFiling - Share Transfer Documentation";
    document.title = title;

    const setMeta = (name: string, content: string, prop = false) => {
      const selector = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      const el = document.querySelector(selector) as HTMLMetaElement | null;
      if (el) el.content = content;
      else {
        const m = document.createElement('meta');
        if (prop) m.setAttribute('property', name);
        else m.name = name;
        m.content = content;
        document.head.appendChild(m);
      }
    };

    setMeta('description', 'Professional share transfer services: SH-4 deed preparation, stamp duty guidance, board resolution drafting and statutory register updates.');
    setMeta('keywords', 'share transfer, SH-4, share transfer deed, stamp duty, board resolution, statutory register, share certificate');

    // Open Graph
    setMeta('og:title', title, true);
    setMeta('og:description', 'End-to-end share transfer support including deed drafting, stamping, board approvals and register updates.', true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', window.location.href, true);
    setMeta('og:image', sampleCertificateUrl, true);

    // Twitter
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', 'Complete share transfer service — SH-4 preparation, stamping and register update.');
    setMeta('twitter:image', sampleCertificateUrl);

    // canonical
    const existingCanonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!existingCanonical) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = window.location.href;
      document.head.appendChild(link);
    } else {
      existingCanonical.href = window.location.href;
    }

    // JSON-LD structured data
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "name": "24eFiling",
          "url": "https://www.24efiling.com",
          "logo": "https://www.24efiling.com/assets/logo.png"
        },
        {
          "@type": "Service",
          "name": "Share Transfer Service",
          "provider": { "@type": "Organization", "name": "24eFiling" },
          "description": "Share transfer services including SH-4 deed drafting, stamp duty calculation, board approvals and statutory register updates.",
          "serviceType": "Company Compliance",
          "url": window.location.href
        }
      ]
    };

    const id = 'share-transfer-jsonld';
    const prev = document.getElementById(id);
    if (prev) prev.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(ld);
    document.head.appendChild(script);
  }, []);

  return (
    <>
      <Header />

      <main className="bg-[#f7fafd] min-h-screen pb-12">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.24efiling.com/assets/hero-bg-pattern.svg')] bg-cover bg-center" />
          <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 relative z-10">
            <div className="flex-1 flex flex-col justify-center text-white">
              <span className="inline-block bg-white/20 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4 shadow backdrop-blur">
                Share Transfer Documentation & Support
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Share Transfer <span className="text-yellow-300">Service</span>
              </h1>

              <p className="text-lg md:text-xl mb-6 font-medium drop-shadow">
                End-to-end share transfer support — SH-4 drafting, stamp duty calculation, board approvals and statutory register updates.
              </p>

              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> SH-4 deed preparation & verification
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Accurate stamp duty computation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Board resolution drafting & meetings support
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-300" /> Update share register & issue new certificates
                </li>
              </ul>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-yellow-200 drop-shadow">₹2,499</span>
                <span className="line-through text-blue-200">₹4,999</span>
                <span className="bg-green-400/90 text-white px-3 py-1 rounded text-xs font-semibold shadow">Limited Offer</span>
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
                <Star size={18} className="text-yellow-300" /> 4.9/5 (220+ transfers)
              </div>
            </div>

            {/* Enquiry Card */}
            <div className="w-full lg:w-[420px] flex-shrink-0">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-blue-100 animate-fade-in-up">
                <h2 className="text-xl font-bold text-blue-900 mb-2 text-center">Start Share Transfer</h2>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Thank you! Our team will contact you soon.');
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
                  Transfer Experts
                </div>
              </div>

              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-center text-blue-800 font-medium shadow">
                <span>Need help? <a href="tel:+918187044222" className="text-blue-600 underline">Call +91 81870 44222</a></span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">Why Choose Our Share Transfer Service?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl p-8 flex flex-col items-center gap-3 border border-blue-400 hover:scale-105 hover:bg-white/20 transition-all duration-300 group cursor-pointer shadow-lg"
                >
                  <div className="mb-2 animate-bounce-slow group-hover:scale-125 transition">{b.icon}</div>
                  <div className="font-bold text-white text-lg text-center">{b.title}</div>
                  <div className="text-blue-100 text-center">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-blue-700 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 text-center drop-shadow">Our Process</h2>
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

        {/* Documents */}
        <section className="container mx-auto px-4 py-14">
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-50">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Documents Required</h2>
            <p className="text-blue-800 mb-4">
              Provide these documents to complete the transfer quickly. We can assist with preparation and verification.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-disc pl-6 text-blue-700">
              {documents.map((d, i) => (
                <li key={i} className="bg-blue-50 rounded-lg p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-blue-600" />
                    <span className="font-medium text-blue-800">{d}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={sampleCertificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-2 rounded-lg shadow hover:scale-105 transition"
              >
                View Sample Document <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-2xl shadow-xl p-8 border border-blue-300 hover:bg-white/20 hover:scale-105 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2 mb-3">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={18} className="text-yellow-300" />
                    ))}
                  </div>
                  <div className="text-white font-medium mb-2 text-lg">{t.comment}</div>
                  <div className="text-blue-100 text-sm">{t.name} - {t.business}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl shadow-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">Need a Smooth Share Transfer?</h2>
              <p className="text-blue-100 mb-4 text-lg">Let our experts handle deed drafting, stamping, board approvals and register updates. Contact us to start the transfer today.</p>
              <a
                href="https://wa.me/918187044222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg text-lg transition"
              >
                <Phone size={20} /> Start Now on WhatsApp
              </a>
            </div>
            <div className="flex-1 flex justify-center">
              <img
                src={ProprietorshipImage}
                alt="Share Transfer Service"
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
          animation: fadeIn 0.45s both;
        }
        @keyframes fadeIn {
          from { opacity: 0;}
          to { opacity: 1;}
        }
      `}</style>
    </>
  );
};

export default ShareTransfers;
// ...existing code...