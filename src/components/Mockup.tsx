import { ArrowRight, Download, Star } from "lucide-react";
import { motion } from "framer-motion";
import mockup1 from "@/assets/mockups/app-screen-1.png";
import heroBg from "@/assets/mockups/efiling-hero.jpg";
import feature1 from "@/assets/mockups/feature-1.png";
import feature2 from "@/assets/mockups/feature-2.png";
import feature3 from "@/assets/mockups/feature-3.png";
import feature5 from "@/assets/mockups/feature-5.png";
import feature6 from "@/assets/mockups/feature-6.png";
import feature7 from "@/assets/mockups/feature-7.png";
import feature8 from "@/assets/mockups/feature-8.png";

const features: Record<number, string> = {
  1: feature1,
  2: feature2,
  3: feature3,
  5: feature5,
  6: feature6,
  7: feature7,
  8: feature8
};
import { Button } from "./ui/button";

const Mockup = () => {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{
        backgroundImage: `linear-gradient(rgba(6,21,48,0.65), rgba(6,21,48,0.25)), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // fallback solid color for environments without image
        backgroundColor: "#061530"
      }}
    >
      {/* Subtle pattern/colour overlay to keep text readable */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />
      </div>

      {/* Decorative blobs (color adjusted for new bg) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-6 w-64 h-64 bg-[#6b46ff]/20 rounded-full mix-blend-screen filter blur-3xl animate-blob" />
        <div className="absolute bottom-10 right-6 w-80 h-80 bg-[#06b6d4]/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white/10 rounded-full px-5 py-2 mb-6 shadow-sm backdrop-blur"
            >
              <Star className="text-yellow-400" size={20} />
              <span className="font-semibold">#1 Business Documentation App</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              All Your Business <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-purple-400">
                Documents in One App
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-white/85 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Track your business compliance, manage documents, and get real-time updates.
              Everything you need to keep your business legally compliant.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex flex-wrap items-center gap-4 justify-center lg:justify-start"
            >
              <Button size="lg" className="bg-blue-700 hover:bg-teal-600 text-white">
                <Download className="mr-2 h-5 w-5" /> Download App
              </Button>
              <Button variant="outline" size="lg" className="text-black border-white/20">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 flex items-center gap-8 justify-center lg:justify-start"
            >
              <div className="flex -space-x-2">
                {[5, 6, 7, 8].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white/30 bg-white/10">
                    <img src={features[i]} alt={`Feature ${i}`} className="w-full h-full object-contain" />
                </div>
                ))}
              </div>
              <div className="text-left">
                <div className="text-white font-bold">50,000+</div>
                <div className="text-white/70 text-sm">Happy Users</div>
              </div>
            </motion.div>
          </div>

          {/* Mockups */}
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                initial={{ x: 100, rotate: 8 }}
                whileInView={{ x: 0, rotate: 2 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
                className="absolute -left-200 top-100 w-100"
              >
                <img
                  src={mockup1}
                  alt="App Screen 1"
                  className="w-full"
                />
              </motion.div>

              <motion.div
                initial={{ x: -100, rotate: -8 }}
                whileInView={{ x: 0, rotate: 2 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                viewport={{ once: true }}
                className="relative left-20 w-72 mt-20"
              >
                {/* secondary mockup slot - keep for future image */}
                <div className="w-full h-[400px] bg-white/5 rounded-[2rem] border-4 border-white/5" />
              </motion.div>

              {/* Floating Elements */}
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`absolute w-20 h-20 bg-white/90 rounded-xl shadow-xl flex items-center justify-center p-4`}
                  style={{
                    top: `${-50 + i * 20}%`,
                    right: `${8 + i * 8}%`,
                    transform: `translateY(${(i % 2) ? -6 : 6}px)`,
                    opacity: 0.95
                  }}
                >
                  <img src={features[i]} alt={`Feature ${i}`} className="w-full h-full object-contain" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Add some CSS animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        .animate-blob { animation: float 7s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  );
};

export default Mockup;