import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Users, Award, Clock, CheckCircle, Target } from 'lucide-react';
import SEO from '@/components/SEO';
import ShekarImg from '@/assets/team/shekar.png';
import LingaswamyImg from '@/assets/team/lingaswamy.png';
import GeethaImg from '@/assets/team/geetha.png';
import RavinderImg from '@/assets/team/ravinder.png';
import ParvathiImg from '@/assets/team/parvathi.png';
import NikithaImg from '@/assets/team/nikitha.png';
import BinduImg from '@/assets/team/Bindu.png';
import RajkumarImg from '@/assets/team/rajkumar.png';
import RebbaImg from '@/assets/team/rebba.png';

const primaryBg = "bg-gradient-to-br from-blue-800 via-blue-600 to-cyan-400";
const glass = "backdrop-blur-lg bg-white/50 shadow-2xl border border-white/30";

const About = () => {
  const stats = [
    { number: '50,000+', label: 'Happy Clients', icon: Users },
    { number: '15+', label: 'Years Experience', icon: Clock },
    { number: '99.9%', label: 'Success Rate', icon: Award },
    { number: '24/7', label: 'Support Available', icon: Shield }
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To simplify business compliance and enable entrepreneurs to focus on growing their business while we handle the complex regulatory requirements.'
    },
    {
      icon: Shield,
      title: 'Our Values',
      description: 'Transparency, reliability, and customer-centricity are at the core of everything we do. We believe in building lasting relationships through trust and quality service.'
    },
    {
      icon: Award,
      title: 'Our Expertise',
      description: 'With over 15 years of experience, our team of qualified professionals provides expert guidance on all aspects of business registration and compliance.'
    }
  ];

  const team = [
    {
      name: 'SHEKAR ANTHATI',
      role: 'Founder & CEO',
      description: 'CA with 20+ years experience in corporate law and taxation',
      photo: ShekarImg
    },
    {
      name: 'G LINGA SWAMY',
      role: 'Head of Operations - Director',
      description: 'Director is a senior executive responsible for efficiently managing and optimizing a company’s day-to-day activities, resources, and operational strategies',
      photo: LingaswamyImg
    },
    {
      name: 'GEETHA',
      role: 'Chartered Accountant',
      description: 'CA is a trusted professional providing expertise in finance, accounting, audit, tax, and business compliance',
      photo: GeethaImg
    },
    {
      name: 'ANNA RAVINDER',
      role: 'Senior Sales Operations',
      description: 'Leading digital transformation in compliance services',
      photo: RavinderImg
    },
    {
      name: 'PARVATHI MUPPALLA',
      role: 'Senior Sales Assistant',
      description: 'Leading digital transformation in compliance services',
      photo: ParvathiImg
    },
    {
      name: 'KALLEM NIKITHA',
      role: 'Sales Operations',
      description: 'Leading digital transformation in compliance services',
      photo: NikithaImg
    },
    {
      name: 'MOLUGURI BINDHU',
      role: 'Sales Operations',
      description: 'Leading digital transformation in compliance services',
      photo: BinduImg
    },
    {
      name: 'RAJKUMAR MARRIPALLI',
      role: 'Sales Operations',
      description: 'Leading digital transformation in compliance services',
      photo: RajkumarImg
    },
    {
      name: 'REBBA',
      role: 'Sr. Developer - IT Department',
      description: 'In the IT Department is a hands-on technical expert, project leader, and process optimizer—ensuring the delivery of robust, innovative, and high-performing technology solutions that align with organizational goals',
      photo: RebbaImg
    },
  ];


  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="About 24efiling - India's Leading Business Compliance Experts"
        description="Learn about 24efiling, your trusted partner for business registration and compliance since 2008. We help startups and enterprises navigate legal complexities with ease."
        canonical="https://24efiling.com/about"
      />
      <Header />

      {/* Hero Section */}
      <section className={`${primaryBg} relative pt-28 pb-20 overflow-hidden`}>
        <div className="absolute inset-0 opacity-20 blur-xl pointer-events-none" style={{ backgroundImage: "url('/bg-pattern.svg')" }} />
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white" data-aos="fade-up">
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.30)] tracking-tight">
              About <span className="text-yellow-300">24efiling</span>
            </h1>
            <p className="text-2xl md:text-3xl text-white/80 mb-8 max-w-3xl mx-auto font-medium">
              Your trusted partner for digital business registration, compliance & growth.<br />
              Simplifying complex regulatory processes since 2008.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 mt-14 gap-6 md:gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className={`${glass} text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`} data-aos="fade-up" data-aos-delay={index * 120}>
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center bg-white/60 rounded-full shadow w-14 h-14 mb-4">
                      <Icon className="w-8 h-8 text-blue-700" />
                    </div>
                    <h3 className="text-3xl font-extrabold text-blue-950 drop-shadow mb-1">{stat.number}</h3>
                    <p className="text-base text-blue-700 font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-blue-900 mb-10" data-aos="fade-up">
              Our Story
            </h2>
            <Card className={`${glass} shadow-xl`} data-aos="fade-up">
              <CardContent className="p-10 text-lg md:text-xl text-gray-700 leading-relaxed">
                <p className="mb-5">
                  Founded in 2008, 24efiling began with a simple mission: to make business compliance accessible, affordable, and hassle-free for entrepreneurs across India. From a small expert team, we’ve grown into one of India’s leading online platforms for business services.
                </p>
                <p className="mb-5">
                  Over the years, we’ve helped 50,000+ businesses navigate Indian regulations, from incorporation to routine compliance. Our hybrid model—technology plus expert guidance—delivers dependable results.
                </p>
                <p>
                  Today we empower startups, SMBs, and enterprises to focus on growth, innovation, and client success—while we handle compliance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-extrabold text-center text-blue-900 mb-12" data-aos="fade-up">
              What Drives Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className={`${glass} text-center border-gradient`} data-aos="fade-up" data-aos-delay={index * 100}>
                    <CardContent className="p-10">
                      <div className="flex items-center justify-center mb-6">
                        <div className="bg-gradient-to-tr from-blue-100 to-yellow-100 rounded-full p-4 shadow-inner">
                          <Icon className="w-10 h-10 text-blue-700" />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-blue-900 mb-3">{value.title}</h3>
                      <p className="text-gray-700">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white/90">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-12" data-aos="fade-up">
              Leadership Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {team.map((member, index) => (
                <Card key={index} className={`${glass} text-center`} data-aos="fade-up" data-aos-delay={index * 120}>
                  <CardContent className="p-9">
                    <div className="w-24 h-24 mb-6 mx-auto rounded-full bg-gradient-to-tr from-blue-700 to-blue-300 flex items-center justify-center border-4 border-white outline outline-blue-300 overflow-hidden">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white text-3xl font-bold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-blue-900 mb-2">{member.name}</h3>
                    <p className="text-blue-700 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-700">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-extrabold text-center text-blue-900 mb-12" data-aos="fade-up">
              Why Choose 24efiling?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                'Expert team of CAs, CSs, and legal professionals',
                'Technology-driven processes for faster turnaround',
                'Transparent pricing with no hidden charges',
                '24/7 customer support across multiple channels',
                'Government-approved processes and documentation',
                'Post-service support and ongoing compliance assistance',
                'Secure document handling and data protection',
                'Pan-India presence with local expertise'
              ].map((benefit, index) => (
                <Card key={index} className={`${glass} text-left`} data-aos="fade-up" data-aos-delay={index * 70}>
                  <CardContent className="flex items-start gap-4 p-6">
                    <CheckCircle className="text-blue-600 w-7 h-7 mt-1" />
                    <p className="text-blue-900">{benefit}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotWidget />

      <style>{`
      .border-gradient {
        border-image: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%) 1;
      }
      `}</style>
    </div>
  );
};

export default About;
