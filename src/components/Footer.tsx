import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Youtube,
  MessageCircle,
  ChevronRight
} from 'lucide-react';

import Logo from '@/assets/logo.png'

const Footer = () => {
  const footerSections = [
    {
      title: "Start A Business",
      links: [
        { name: "Pvt Ltd Company Registration in Hyderabad", href: "/startup/private-limited" },
        { name: "Firm Registration in Hyderabad", href: "/startup/proprietorship" },
        { name: "LLP Registration in Hyderabad", href: "/startup/llc" },
        { name: "One Person Company Registration in Hyderabad", href: "/startup/opc" },
      ]
    },
    {
      title: "Licenses",
      links: [
        { name: "FSSAI Registration in Hyderabad", href: "/registrations/fssai-registration" },
        { name: "FSSAI Renewal Consultant", href: "/registrations/fssai-registration" },
        { name: "IEC Registration in Hyderabad", href: "/registrations/iec-code" },
        { name: "DSC Registration in Hyderabad", href: "/registrations/dsc-registration" },
      ]
    },
    {
      title: "Registration",
      links: [
        { name: "Trademark Registration in Hyderabad", href: "/trademark/trademark-registration" },
        { name: "TM Objection", href: "/trademark/trademark-objection" },
        { name: "Trademark Renewal in Hyderabad", href: "/trademark/trademark-renewal" },
        { name: "Copyright Registration in Hyderabad", href: "/trademark/trademark-registration" },
      ]
    },
    {
      title: "GST",
      links: [
        { name: "GST Registration in Hyderabad", href: "/gst/gst-registration" },
        { name: "GST Return Filings", href: "/gst/gst-return-filing" },
        { name: "GST Modification Consultant", href: "/gst/gst-amendment" },
        { name: "GST Cancellation", href: "/gst/gst-revocation" },
      ]
    }
  ];

  const legalLinks = [
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Refund Policy', href: '/refund' },
  ];

  const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61575715898214', icon: <Facebook size={20} /> },
    { name: 'Instagram', href: 'https://www.instagram.com/24efiling_official/', icon: <Instagram size={20} /> },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/24efiling/', icon: <Linkedin size={20} /> },
    { name: 'YouTube', href: 'https://youtube.com/shorts/xuByRkL_VWc?si=yUOrQzuENQo_ZuLb', icon: <Youtube size={20} /> },
  ];

  return (
    <footer className="bg-blue-dark dark:bg-blue-dark pt-0 pb-8">
      {/* Service Links Grid - Moved to Top with subtle background contrast */}
      <div className="bg-white/5 border-b border-glass-border py-16 mb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-text-light/70 hover:text-blue-light transition-colors flex items-start text-[13px] group"
                      >
                        <ChevronRight size={14} className="mr-2 mt-0.5 text-blue-light opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="-ml-5 group-hover:ml-0 transition-all duration-300">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Company Info & Contact - Now below Service Links */}
        <div className="grid lg:grid-cols-3 gap-12 mb-12 pb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
             <Link to="/" className="flex items-center space-x-3 mb-6">
                <img src={Logo} width="160px" alt="24efiling Logo"/>
             </Link>
             <p className="text-text-light/80 mb-6 leading-relaxed">
               India's most trusted business registration platform. We help entrepreneurs 
               start and grow their businesses with complete legal compliance.
             </p>
             <div className="flex space-x-3">
               {socialLinks.map((social) => (
                 <a
                   key={social.name}
                   href={social.href}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="w-9 h-9 glass rounded-lg flex items-center bg-white justify-center hover:bg-blue hover:text-white transition-all duration-300"
                 >
                   {social.icon}
                 </a>
               ))}
             </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2 flex flex-col md:flex-row justify-between md:items-start gap-8">
              <div>
                <h3 className="text-lg font-semibold text-text-light mb-4">Hyderabad Office</h3>
                <div className="flex items-start text-text-light/80">
                  <MapPin size={18} className="mr-3 text-blue-light mt-1 flex-shrink-0" />
                  <p className="leading-relaxed">
                    #19, Road No.2B, Chandrapuri Colony<br />
                    LB Nagar, Hyderabad - 500081<br />
                    Telangana, India
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-light mb-4">Get in Touch</h3>
                <a href="tel:+918187044222" className="flex items-center text-text-light/80 hover:text-blue-light transition-colors">
                  <Phone size={18} className="mr-3 text-blue-light" />
                  +91 81870 44222
                </a>
                <a href="mailto:support@24efiling.com" className="flex items-center text-text-light/80 hover:text-blue-light transition-colors">
                  <Mail size={18} className="mr-3 text-blue-light" />
                  support@24efiling.com
                </a>
                <a
                  href="https://wa.me/918187044222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-[#25D366] text-white rounded-full hover:bg-[#128C7E] transition-colors text-sm font-medium"
                >
                  <MessageCircle size={16} className="mr-2" />
                  WhatsApp Support
                </a>
              </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-glass-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-text-light/60 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} 24efiling. All rights reserved. Developed By <a href="https://accinford.in" target="_blank" rel="noopener noreferrer" className='text-white hover:underline'>Accinford Technologies Pvt Ltd</a>, Hyderabad
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              {legalLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  className="text-text-light/60 hover:text-white text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;