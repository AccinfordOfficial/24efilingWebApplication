import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle, FileText, Phone } from 'lucide-react';
import { useLeads } from '@/hooks/useLeads';
import { toast } from 'sonner';

interface QuickRegistrationFormProps {
  className?: string;
  isChristmas?: boolean;
  defaultMainService?: string;
  defaultSubService?: string;
  onSuccess?: () => void;
}

// Define service options outside to export them
export const serviceOptions = {
    'startup': [
      { value: 'proprietorship', label: 'Proprietorship' },
      { value: 'partnership', label: 'Partnership' },
      { value: 'opc', label: 'One Person Company' },
      { value: 'llp', label: 'Limited Liability Partnership' },
      { value: 'private-limited', label: 'Private Limited Company' },
      { value: 'section-8', label: 'Section 8 Company' },
      { value: 'trust-registration', label: 'Trust Registration' },
      { value: 'public-limited', label: 'Public Limited Company' }
    ],
    'gst': [
      { value: 'gst-registration', label: 'GST Registration' },
      { value: 'gst-return-filing', label: 'GST Return Filing' },
      { value: 'gst-annual-return', label: 'GST Annual Return' },
      { value: 'gst-lut-form', label: 'GST LUT Form' },
      { value: 'gst-notice', label: 'GST Notice' }
    ],
    'income-tax': [
      { value: 'itr-1', label: 'ITR-1' },
      { value: 'itr-2', label: 'ITR-2' },
      { value: 'itr-3', label: 'ITR-3' },
      { value: 'business-tax-filing', label: 'Business Tax Filing' },
      { value: 'tds-return', label: 'TDS Return Filing' }
    ],
    'trademark': [
      { value: 'trademark-registration', label: 'Trademark Registration' },
      { value: 'trademark-objection', label: 'Trademark Objection' },
      { value: 'logo-design', label: 'Logo Designing' },
      { value: 'design-registration', label: 'Design Registration' }
    ],
    'registrations': [
      { value: 'udyam-registration', label: 'Udyam Registration' },
      { value: 'fssai-registration', label: 'FSSAI Registration' },
      { value: 'iec-code', label: 'Import Export Code (IEC)' },
      { value: 'digital-signature', label: 'Digital Signature (DSC)' },
      { value: 'professional-tax', label: 'Professional Tax' },
      { value: 'trade-license', label: 'Trade License' },
      { value: 'esi-registration', label: 'ESI Registration' },
      { value: 'pf-registration', label: 'PF Registration' },
      { value: '12a-registration', label: '12A Registration' },
      { value: '80g-registration', label: '80G Registration' },
      { value: 'darpan-registration', label: 'Darpan Registration' },
      { value: 'labour-license', label: 'Labour License' }
    ],
    'mca-compliances': [
      { value: 'share-transfers', label: 'Share Transfers' },
      { value: 'share-capital-increase', label: 'Increase Authorized Capital' },
      { value: 'director-change', label: 'Add/Remove Director' },
      { value: 'registered-office-change', label: 'Change Registered Office' },
      { value: 'moa-amendment', label: 'Amendment of MOA' },
      { value: 'aoa-amendment', label: 'Amendment of AOA' },
      { value: 'company-closure', label: 'Company Closure/Strike Off' },
      { value: 'llp-closure', label: 'LLP Closure' },
      { value: 'din-reactivation', label: 'DIN Reactivation' },
      { value: 'dir-3-kyc', label: 'Director KYC (DIR-3)' }
    ]
  };

const QuickRegistrationForm = ({ 
  className = "", 
  isChristmas = false,
  defaultMainService = "",
  defaultSubService = "",
  onSuccess
}: QuickRegistrationFormProps) => {
  const { createLead } = useLeads();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    mainService: defaultMainService,
    subService: defaultSubService,
    description: ''
  });



  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'mainService' && { subService: '' }) // Reset sub-service when main service changes
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const serviceString = formData.subService 
      ? `${formData.mainService} - ${formData.subService}` 
      : formData.mainService;

    createLead.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: serviceString,
      description: formData.description
    }, {
      onSuccess: () => {
        toast.success("Thank you! Our team will contact you soon.");
        setFormData({
          name: '',
          phone: '',
          email: '',
          mainService: '',
          subService: '',
          description: ''
        });
        onSuccess?.();
      }
    });
  };

  return (
    <div className={`glass-card !bg-white/95 backdrop-blur-xl border-0 shadow-2xl relative max-w-[360px] ml-auto group ${isChristmas ? 'border-t-4 border-red-500' : ''} ${className}`}>
      {/* Decorative Santa Hat or Gift on Form for Xmas */}
      {isChristmas && (
        <div className="absolute -top-6 -right-6 text-4xl animate-bounce">🎁</div>
      )}

      <div className="flex items-center space-x-3 mb-6">
        <div className={`w-12 h-12 rounded-xl shrink-0 ${isChristmas ? 'bg-red-600' : 'bg-blue'} flex items-center justify-center`}>
          <FileText className="text-white" size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 text-xl">Quick Registration</h3>
          <p className="text-gray-600 text-sm">Get started in minutes - Free consultation</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <Input
            placeholder="Full Name *"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="h-12 text-base text-black bg-white"
            required
          />

          <Input
            placeholder="Phone Number *"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="h-12 text-base text-black bg-white"
            required
          />

          <Input
            type="email"
            placeholder="Email ID *"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="h-12 text-base text-black bg-white"
            required
          />

          <Select onValueChange={(value) => handleInputChange('mainService', value)}>
            <SelectTrigger className="h-12 text-base text-black bg-white">
              <SelectValue placeholder="Select Main Service *" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="startup">Startup Registration</SelectItem>
              <SelectItem value="registrations">Registrations</SelectItem>
              <SelectItem value="gst">GST Services</SelectItem>
              <SelectItem value="income-tax">Income Tax</SelectItem>
              <SelectItem value="trademark">Trademark</SelectItem>
              <SelectItem value="mca-compliances">MCA Compliances</SelectItem>
            </SelectContent>
          </Select>

          {formData.mainService && (
            <Select onValueChange={(value) => handleInputChange('subService', value)}>
              <SelectTrigger className="h-12 text-base text-black bg-white">
                <SelectValue placeholder="Select Specific Service *" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                {serviceOptions[formData.mainService as keyof typeof serviceOptions]?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <Textarea
            placeholder="Brief description of your requirements (optional)"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            className="min-h-[80px] text-base resize-none text-black bg-white"
          />
        </div>

        <Button type="submit" className={`btn-hero w-full h-12 text-base group ${isChristmas ? 'bg-red-600 hover:bg-red-700' : ''}`}>
          <Phone size={20} className="mr-2" />
          Get Free Consultation
          <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <CheckCircle className="text-green-500" size={16} />
            <span>Free Consultation</span>
          </div>
          <div className="flex items-center space-x-1">
            <CheckCircle className="text-green-500" size={16} />
            <span>Expert Guidance</span>
          </div>
          <div className="flex items-center space-x-1">
            <CheckCircle className="text-green-500" size={16} />
            <span>Quick Response</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickRegistrationForm;