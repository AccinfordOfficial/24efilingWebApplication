import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  price: string;
  features: string[];
  href: string;
  delay?: number;
}

const ServiceCard = ({ 
  icon, 
  title, 
  description, 
  price, 
  features, 
  href, 
  delay = 0 
}: ServiceCardProps) => {
  return (
    <div 
      className="glass-card group cursor-pointer h-full"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <Link to={href} className="block h-full">
        {/* Header */}
        <div className="flex items-start space-x-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-text-primary group-hover:text-blue transition-colors">
              {title}
            </h3>
            <p className="text-text-muted text-sm mt-1">{description}</p>
          </div>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-gradient">₹{price}</span>
            <span className="text-text-muted text-sm">+ Govt. Fees</span>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-8 flex-grow">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-2 h-2 rounded-full bg-blue flex-shrink-0"></div>
              <span className="text-text-muted text-sm">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Button className="btn-glass w-full group-hover:bg-blue group-hover:text-white transition-all duration-300">
          Get Started
          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </Link>
    </div>
  );
};

export default ServiceCard;