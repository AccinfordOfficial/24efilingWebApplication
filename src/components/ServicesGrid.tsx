import { 
  Building2, 
  FileText, 
  Calculator, 
  ShieldCheck, 
  Briefcase, 
  CreditCard,
  Users,
  Award
} from 'lucide-react';
import ServiceCard from './ServiceCard';

const ServicesGrid = () => {
  const services = [
    {
      icon: <Building2 className="text-white" size={24} />,
      title: "Private Limited Company",
      description: "2 Directors company with limited liability",
      price: "7,999",
      features: [
        "Name Approval & Reservation",
        "DIN & PAN for Directors",
        "Digital Signature Certificate",
        "Incorporation Certificate",
        "PAN & TAN for Company"
      ],
      href: "/startup/private-limited"
    },
    {
      icon: <FileText className="text-white" size={24} />,
      title: "GST Registration",
      description: "Get your GST number in 3-7 days",
      price: "2,999",
      features: [
        "GST Number Certificate",
        "Login Credentials",
        "State-wise Registration",
        "Expert Consultation",
        "Document Preparation"
      ],
      href: "/gst/registration"
    },
    {
      icon: <Calculator className="text-white" size={24} />,
      title: "Income Tax Filing",
      description: "ITR filing for individuals & businesses",
      price: "999",
      features: [
        "Expert CA Review",
        "Maximum Refund",
        "All ITR Forms",
        "Income Computation",
        "Notice Support"
      ],
      href: "/it/e-filing"
    },
    {
      icon: <ShieldCheck className="text-white" size={24} />,
      title: "Trademark Registration",
      description: "Protect your brand with trademark",
      price: "6,999",
      features: [
        "Trademark Search",
        "Application Filing",
        "Government Follow-up",
        "Certificate Delivery",
        "Legal Protection"
      ],
      href: "/trademark/registration"
    },
    {
      icon: <Briefcase className="text-white" size={24} />,
      title: "One Person Company",
      description: "Single member company registration",
      price: "5,999",
      features: [
        "Single Director Company",
        "Limited Liability",
        "Easy Compliance",
        "Quick Incorporation",
        "Nominee Director"
      ],
      href: "/startup/opc"
    },
    {
      icon: <CreditCard className="text-white" size={24} />,
      title: "PF Registration",
      description: "Employee Provident Fund setup",
      price: "3,999",
      features: [
        "PF Number Allotment",
        "Digital Signature",
        "Code Assignment",
        "Login Credentials",
        "Ongoing Support"
      ],
      href: "/registrations/pf"
    },
    {
      icon: <Users className="text-white" size={24} />,
      title: "Partnership Firm",
      description: "Register partnership business",
      price: "4,999",
      features: [
        "Partnership Deed",
        "PAN Application",
        "Bank Account Opening",
        "Legal Documentation",
        "Registration Certificate"
      ],
      href: "/startup/partnership"
    },
    {
      icon: <Award className="text-white" size={24} />,
      title: "UDYAM Registration",
      description: "MSME registration for businesses",
      price: "1,999",
      features: [
        "UDYAM Certificate",
        "Government Benefits",
        "Loan Facilitation",
        "Tender Advantages",
        "Tax Benefits"
      ],
      href: "/registrations/udyam"
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Complete Business Solutions
          </h2>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            From company registration to compliance, we provide end-to-end business services 
            with expert guidance and transparent pricing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.href}
              {...service}
              delay={index * 100}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="400">
          <p className="text-text-muted mb-6">
            Can't find what you're looking for?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-hero">
              Speak to Expert
            </button>
            <button className="btn-glass">
              View All Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;