import QuickRegistrationForm, { serviceOptions } from '@/components/QuickRegistrationForm';

interface ServiceInquiryFormProps {
  serviceName: string;
  price?: string;
  onSuccess?: () => void;
}

const ServiceInquiryForm = ({ serviceName, price, onSuccess }: ServiceInquiryFormProps) => {
  // Helper to find service keys from serviceName
  const findServiceKeys = (name: string) => {
    for (const [mainKey, options] of Object.entries(serviceOptions)) {
      const found = options.find(opt => opt.label === name);
      if (found) {
        return { mainService: mainKey, subService: found.value };
      }
    }
    return { mainService: '', subService: '' };
  };

  const { mainService, subService } = findServiceKeys(serviceName);

  return (
    <QuickRegistrationForm 
      className="w-full"
      defaultMainService={mainService}
      defaultSubService={subService}
      onSuccess={onSuccess}
    />
  );
};

export default ServiceInquiryForm;
