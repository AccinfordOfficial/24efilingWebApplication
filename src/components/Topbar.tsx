import { Phone, Mail, Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

const Topbar = () => {
  const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61575715898214', icon: <Facebook size={16} /> },
    { name: 'Instagram', href: 'https://www.instagram.com/24efiling_official/', icon: <Instagram size={16} /> },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/24efiling/', icon: <Linkedin size={16} /> },
    { name: 'YouTube', href: 'https://youtube.com/shorts/xuByRkL_VWc?si=yUOrQzuENQo_ZuLb', icon: <Youtube size={16} /> },
  ];

  return (
    <div className="bg-blue-dark dark:bg-blue-dark text-text-light py-2 px-4 hidden lg:block">
      <div className="container mx-auto flex justify-between items-center text-sm">
        {/* Left Side - Contact Info */}
        <div className="flex items-center space-x-6">
          <a
            href="tel:+918187044222"
            className="flex items-center space-x-2 hover:text-blue-light transition-colors"
          >
            <Phone size={16} />
            <span>+91 81870 44222</span>
          </a>
          <a
            href="mailto:support@24efiling.com"
            className="flex items-center space-x-2 hover:text-blue-light transition-colors"
          >
            <Mail size={16} />
            <span>support@24efiling.com</span>
          </a>
        </div>

        {/* Right Side - Social Media */}
        <div className="flex items-center space-x-4">
          <span className="text-text-light/80">Follow us:</span>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-light transition-colors"
              title={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Topbar;