import {
  Shield,
  Clock,
  Users,
  Award,
  Phone,
  FileCheck,
  Headphones,
  Star,
} from "lucide-react";
import bgImage from '@/assets/hero-bg.jpg'; // Use your best professional background image

const features = [
  {
    icon: <Shield className="text-blue-600 group-hover:text-emerald-400 transition-colors" size={40} />,
    title: "100% Secure & Confidential",
    description:
      "Your data is protected with bank-grade security. All documents are handled with confidentiality.",
  },
  {
    icon: <Clock className="text-violet-600 group-hover:text-sky-400 transition-colors" size={40} />,
    title: "Fastest Service Delivery",
    description:
      "Get your registrations done in record time. Most services completed within 3-7 working days.",
  },
  {
    icon: <Users className="text-sky-500 group-hover:text-violet-400 transition-colors" size={40} />,
    title: "Expert CA/CS Team",
    description:
      "Our team of qualified Chartered Accountants and Company Secretaries ensure compliance and accuracy.",
  },
  {
    icon: <Award className="text-yellow-400 group-hover:text-pink-400 transition-colors" size={40} />,
    title: "4.8/5 Customer Rating",
    description:
      "Trusted by 50,000+ entrepreneurs with consistently high customer satisfaction ratings.",
  },
  {
    icon: <Phone className="text-emerald-600 group-hover:text-sky-400 transition-colors" size={40} />,
    title: "24/7 Support",
    description:
      "Round-the-clock customer support via phone, WhatsApp, and email for all queries.",
  },
  {
    icon: <FileCheck className="text-pink-500 group-hover:text-yellow-400 transition-colors" size={40} />,
    title: "Government Approved",
    description:
      "All our processes are government-approved with direct filing to departments.",
  },
  {
    icon: <Headphones className="text-cyan-500 group-hover:text-emerald-400 transition-colors" size={40} />,
    title: "Dedicated Manager",
    description:
      "Each client receives a dedicated relationship manager throughout the process.",
  },
  {
    icon: <Star className="text-yellow-300 group-hover:text-pink-400 transition-colors" size={40} />,
    title: "Transparent Pricing",
    description:
      "No hidden charges. All fees are clearly stated with a detailed breakdown.",
  },
];

function StatItem({ number, label }) {
  return (
    <div className="flex flex-col items-center justify-center py-5 px-3">
      <p className="text-5xl font-extrabold text-violet-700 drop-shadow">{number}</p>
      <p className="text-base text-gray-700 mt-2">{label}</p>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      className="relative py-24 px-6 overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 20% 20%, #a7ffe7 0%, #e0e7ff 100%), url(${bgImage}) center/cover no-repeat`,
        backgroundBlendMode: 'overlay',
      }}
      aria-label="Why Choose Us Section"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-white/90 via-cyan-100/80 to-violet-200/60" />
      <div className="relative max-w-7xl mx-auto z-10 text-center text-blue-950">
        {/* Headline */}
        <header className="mb-20">
          <div className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-400/60 to-blue-400/40 rounded-full px-8 py-3 mb-7 text-emerald-700 font-extrabold uppercase tracking-wider shadow shadow-cyan-200/60">
            <Shield size={28} />
            <span>Why Choose 24efiling</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4">
            Your Trusted Partner <br /> in Business Compliance
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-xl text-gray-700">
            Committed to providing seamless, secure, and innovative business registration and compliance services backed by proven professionals.
          </p>
        </header>

        {/* Features Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon, title, description }, i) => (
            <article
              key={i}
              className="group relative bg-white/60 border-2 border-transparent hover:border-gradient-r rounded-3xl p-8 shadow-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-violet-200/50 backdrop-blur-lg"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.85) 40%, rgba(228,243,255,0.85) 100%)",
              }}
            >
              <div className="mb-6 flex items-center justify-center rounded-xl w-16 h-16 mx-auto bg-gradient-to-br from-sky-100 to-blue-50 shadow group-hover:from-blue-200 group-hover:to-violet-100 transition-all">
                {icon}
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-violet-500 transition-colors">
                {title}
              </h3>
              <p className="text-gray-700 text-[15px] leading-relaxed">{description}</p>
              {/* Neon border effect */}
              <span className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-violet-300 transition-all" />
            </article>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto bg-gradient-to-br from-white/80 to-violet-200/80 rounded-3xl shadow-lg backdrop-blur-lg p-8 border border-violet-300/60 transition-transform transform hover:scale-105">
          <StatItem number="50k+" label="Happy Clients" />
          <StatItem number="15 mins" label="Avg. Processing Time" />
          <StatItem number="99.9%" label="Success Rate" />
          <StatItem number="24/7" label="Support Availability" />
        </div>
      </div>
      <style>{`
        .hover\\:border-gradient-r:hover {
          border-image: linear-gradient(90deg, #7c3aed 0%, #38bdf8 100%) 1; /* violet to cyan */
        }
      `}</style>
    </section>
  );
}
