import { Building2, FileText, Calculator, Trophy, Users, Briefcase, CreditCard, Scale, Building, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const services = [
  {
    title: "Startup Registration",
    description: "Complete business incorporation services for all entity types",
    icon: Building2,
    color: "from-blue-500 to-purple-600",
    bgColor: "bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20",
    features: ["Private Limited", "LLP", "Partnership", "OPC", "Proprietorship"]
  },
  {
    title: "GST Services",
    description: "End-to-end GST registration and compliance solutions",
    icon: FileText,
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20",
    features: ["GST Registration", "Return Filing", "Annual Return", "GST Notice"]
  },
  {
    title: "Income Tax",
    description: "Professional ITR filing and tax planning services",
    icon: Calculator,
    color: "from-orange-500 to-red-600",
    bgColor: "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20",
    features: ["ITR Filing", "TDS Return", "Tax Planning", "Notice Reply"]
  },
  {
    title: "Trademark",
    description: "Protect your brand with trademark registration",
    icon: Trophy,
    color: "from-pink-500 to-rose-600",
    bgColor: "bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20",
    features: ["Trademark Registration", "Logo Design", "Objection Reply", "Renewal"]
  },
  {
    title: "MCA Compliances",
    description: "Stay compliant with MCA regulations and filings",
    icon: Scale,
    color: "from-indigo-500 to-blue-600",
    bgColor: "bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/20 dark:to-blue-950/20",
    features: ["Annual Filing", "Director KYC", "ROC Compliance", "Share Transfer"]
  },
  {
    title: "Business Registrations",
    description: "Various business licenses and registrations",
    icon: Award,
    color: "from-teal-500 to-cyan-600",
    bgColor: "bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/20 dark:to-cyan-950/20",
    features: ["FSSAI License", "Trade License", "IEC Code", "Professional Tax"]
  }
];

const ServicesGridEnhanced = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/30 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-green-200/20 to-teal-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center space-x-2 bg-blue/10 rounded-full px-6 py-3 mb-6">
            <Briefcase className="text-blue" size={20} />
            <span className="text-blue font-semibold">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Comprehensive Business
            <span className="block text-gradient">Solutions for Every Need</span>
          </h2>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            From startup registration to ongoing compliance, we provide end-to-end business services with expert guidance and transparent pricing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title}
                className={`group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 overflow-hidden ${service.bgColor}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <CardContent className="p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} p-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-blue transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-text-muted mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`}></div>
                          <span className="text-text-muted text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-auto">
                  <Link to="/contact"> <button className="w-full py-3 px-4 rounded-xl bg-white/80 dark:bg-slate-800/80 text-text-primary hover:bg-blue hover:text-white transition-all duration-300 font-medium shadow-sm hover:shadow-lg group">
                      <span className="flex items-center justify-center space-x-2">
                        <span>Contact Us</span>
                        <Building className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up" data-aos-delay="600">
          {[
            { number: "50K+", label: "Companies Registered", icon: Building2, color: "from-blue-500 to-indigo-600" },
            { number: "24/7", label: "Expert Support", icon: Users, color: "from-emerald-400 to-teal-500" },
            { number: "99%", label: "Success Rate", icon: Trophy, color: "from-yellow-400 to-orange-500" },
            { number: "15min", label: "Quick Process", icon: FileText, color: "from-pink-500 to-rose-500" }
          ].map((stat, index) => {
            const StatIcon = stat.icon;
            return (
              <div
          key={index}
          className="flex flex-col justify-between p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-white/10 dark:border-slate-800/40 backdrop-blur-md shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1"
              >
          <div className="flex items-center space-x-4">
            <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${stat.color} p-3 flex items-center justify-center shadow-md`}>
              <StatIcon className="w-6 h-6 text-white" />
            </div>

            <div>
              <div className="text-2xl lg:text-3xl font-extrabold text-text-primary leading-tight">
                {stat.number}
              </div>
              <div className="text-sm text-text-muted mt-1">
                {stat.label}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="h-2 w-full bg-white/30 dark:bg-slate-800/30 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${stat.color}`}
                style={{ width: index === 2 ? '98%' : index === 0 ? '85%' : index === 1 ? '70%' : '60%' }}
                aria-hidden
              ></div>
            </div>
            <div className="text-xs text-text-muted mt-2">Trusted by businesses nationwide</div>
          </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGridEnhanced;