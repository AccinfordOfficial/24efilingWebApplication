import { ArrowRight, CheckCircle, Building2, Star, Users } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';
import { TypeAnimation } from 'react-type-animation';
import QuickRegistrationForm from '@/components/QuickRegistrationForm';

interface HeroProps {
  isChristmas?: boolean;
}


const Hero = ({ isChristmas = false }: HeroProps) => {
  const typedTexts = [
    'Startup Business',
    'Registrations',
    'Income Tax Filing',
    'Trademark Registrations',
    'GST Registrations',
    'MCA Compliances',
    'Logo Designing'
  ];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-0 overflow-hidden"
      style={{
        backgroundImage: isChristmas
          ? `linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%), url(${heroBg})` // Darker, colder blue for Christmas night
          : `linear-gradient(135deg, hsl(var(--blue) / 0.9) 0%, hsl(var(--blue-dark) / 0.8) 100%), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundBlendMode: isChristmas ? 'hard-light' : 'normal'
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${isChristmas ? 'bg-red-500/10' : 'bg-blue/10'} rounded-full blur-3xl animate-pulse`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${isChristmas ? 'bg-green-500/10' : 'bg-blue-light/10'} rounded-full blur-3xl animate-pulse delay-1000`}></div>

        {/* Festive Glow for Christmas Mode */}
        {isChristmas && (
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
        )}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8 text-white relative" data-aos="fade-up">

            {/* Santa Illustration Placeholder (Right side on desktop, but absolute positioned if needed, or simply part of the flow) 
                For this layout, let's keep it simple and maybe add festive decorations around the text 
            */}

            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <Star className="text-yellow-400 fill-current" size={20} />
                </div>
                <span className="text-white/90 text-sm">Rated 4.9/5 by 50,000+ customers</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                {isChristmas && <span className="text-red-400 block text-2xl mb-2 font-dancing-script">Ho Ho Ho! Merry Christmas! 🎅</span>}
                India's Most Trusted
                <span className={`block ${isChristmas ? 'text-red-400 drop-shadow-md' : 'bg-gradient-to-r from-white to-blue-light bg-clip-text text-transparent'} `}>
                  <TypeAnimation
                    sequence={typedTexts.flatMap(text => [text, 1500])}
                    wrapper="span"
                    cursor={true}
                    repeat={Infinity}
                    style={{ fontSize: '4rem', color: isChristmas ? '#fca5a5' : 'white', fontWeight: '600' }} // Light red for xmas
                  />
                </span>
                Platform
              </h1>

              <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
                Register your startup, file GST returns, complete income tax filings, and ensure MCA compliance
                with India's fastest growing business services platform. Trusted by 50,000+ entrepreneurs.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full ${isChristmas ? 'bg-red-500/20' : 'bg-white/20'} backdrop-blur-sm flex items-center justify-center`}>
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">50K+</div>
                  <div className="text-white/80 text-sm">Happy Customers</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full ${isChristmas ? 'bg-green-500/20' : 'bg-white/20'} backdrop-blur-sm flex items-center justify-center`}>
                  <CheckCircle className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-white/80 text-sm">Expert Support</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full ${isChristmas ? 'bg-yellow-500/20' : 'bg-white/20'} backdrop-blur-sm flex items-center justify-center`}>
                  <Building2 className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">15 Min</div>
                  <div className="text-white/80 text-sm">Quick Process</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Registration Form */}
          <div className="lg:pl-12" data-aos="fade-left" data-aos-delay="200">
            <QuickRegistrationForm isChristmas={isChristmas} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;