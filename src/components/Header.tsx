import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu, X, ChevronDown, Phone, Home, Info, MessageCircle, Building2, FileText, Shield, Receipt,
  Calculator, Users, LogIn, UserCog, Mail, Facebook, Twitter, Linkedin, Instagram, Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import Logo from '@/assets/logo.png'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [showGetStartedMenu, setShowGetStartedMenu] = useState(false);
  const [isMegaMenuHovered, setIsMegaMenuHovered] = useState(false);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const megaMenuTimeout = useRef<NodeJS.Timeout | null>(null);
  const userMenuTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isNavHovered && !isMegaMenuHovered) {
      megaMenuTimeout.current = setTimeout(() => setActiveMegaMenu(null), 80);
    } else if (isNavHovered || isMegaMenuHovered) {
      if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    }
    return () => {
      if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    };
  }, [isNavHovered, isMegaMenuHovered]);

  const menuItems = [
    // ...menuItems unchanged...
    
    {
      title: 'About Us',
      icon: Info,
      description: 'Learn more about us',
      items: [
        { name: 'Our Story', href: '/about', description: 'Know who we are' }
      ]
    },
    {
      title: 'Startup',
      icon: Building2,
      description: 'Start your business with ease',
      items: [
        { name: 'Proprietorship', href: '/startup/proprietorship', description: 'Individual ownership business' },
        { name: 'Partnership', href: '/startup/partnership', description: 'Shared business ownership' },
        { name: 'One Person Company', href: '/startup/opc', description: 'Single person corporation' },
        { name: 'Private Limited Company', href: '/startup/private-limited', description: 'Private corporation structure' },
        { name: 'Limited Liability Company', href: '/startup/llc', description: 'Limited liability protection' },
        { name: 'Section 8 Company', href: '/startup/section-8', description: 'Non-profit organization' },
        { name: 'Trust Registration', href: '/startup/trust-registration', description: 'Trust entity formation' },
        { name: 'Public Limited Company', href: '/startup/public-limited', description: 'Public corporation' },
      ]
    },
    {
      title: 'Registrations',
      icon: FileText,
      description: 'Essential business registrations',
      items: [
        { name: 'PF Registration', href: '/registrations/pf', description: 'Provident Fund registration' },
        { name: 'ESI Registration', href: '/registrations/esi', description: 'Employee State Insurance' },
        { name: 'Professional Tax', href: '/registrations/professional-tax', description: 'State professional tax' },
        { name: 'Trade License', href: '/registrations/trade-license', description: 'Business operation license' },
        { name: 'FSSAI Registration', href: '/registrations/fssai-registration', description: 'Food safety license' },
        { name: 'IEC Code', href: '/registrations/iec-code', description: 'Import Export Code' },
        { name: '12A Registration', href: '/registrations/12a-registration', description: 'Income tax exemption' },
        { name: '80G Registration', href: '/registrations/80g-registration', description: 'Donation tax benefit' },
        { name: 'DARPAN Registration', href: '/registrations/darpan', description: 'NGO registration portal' },
        { name: 'UDYAM Registration', href: '/registrations/udyam-registration', description: 'MSME registration' },
        { name: 'Digital Signature Certificate', href: '/registrations/dsc-registration', description: 'Digital authentication' },
        { name: 'Labour License', href: '/registrations/labour-license', description: 'Employment compliance' },
      ]
    },
    {
      title: 'Trademark',
      icon: Shield,
      description: 'Protect your brand identity',
      items: [
        { name: 'Trademark Registration', href: '/trademark/trademark-registration', description: 'Brand protection service' },
        { name: 'Trademark Objection', href: '/trademark/trademark-objection', description: 'Handle trademark disputes' },
        { name: 'Trademark Certificate', href: '/trademark/trademark-certificate', description: 'Official trademark document' },
        { name: 'Trademark Hearing', href: '/trademark/trademark-hearing', description: 'Legal representation' },
        { name: 'Trademark Renewal', href: '/trademark/trademark-renewal', description: 'Extend trademark validity' },
        { name: 'Logo Designing', href: '/trademark/logo-design', description: 'Professional logo creation' },
        { name: 'Design Registration', href: '/trademark/design-registration', description: 'Design protection' },
        { name: 'Design Opposition', href: '/trademark/design-opposition', description: 'Contest design applications' },
      ]
    },
    {
      title: 'GST',
      icon: Receipt,
      description: 'Goods & Services Tax solutions',
      items: [
        { name: 'GST Registration', href: '/gst/gst-registration', description: 'Get GST number' },
        { name: 'GST Return Filing', href: '/gst/gst-return-filing', description: 'Monthly GST returns' },
        { name: 'GST Annual Return', href: '/gst/gst-annual-return', description: 'Yearly GST compliance' },
        { name: 'GST LUT Form', href: '/gst/gst-lut-registration', description: 'Export without payment' },
        { name: 'GST Notice', href: '/gst/gst-notice', description: 'Handle GST notices' },
        { name: 'GST Amendment', href: '/gst/gst-amendment', description: 'Modify GST registration' },
        { name: 'GST Revocation', href: '/gst/gst-revocation', description: 'Cancel GST registration' },
        { name: 'GST Appeal', href: '/gst/gst-appeal', description: 'Contest GST decisions' },
      ]
    },
    {
      title: 'Income Tax',
      icon: Calculator,
      description: 'Income tax filing services',
      items: [
        { name: 'Income Tax E-Filing', href: '/it/e-filing', description: 'Online tax filing' },
        { name: 'Business Tax Filing', href: '/it/e-filing', description: 'Business income tax' },
        { name: 'ITR-1', href: '/it/itr-1', description: 'Salary income returns' },
        { name: 'ITR-2', href: '/it/itr-2', description: 'Capital gains returns' },
        { name: 'ITR-3', href: '/it/itr-3', description: 'Business income returns' },
        { name: 'ITR-4', href: '/it/itr-4', description: 'Presumptive income' },
        { name: 'ITR-5', href: '/it/itr-5', description: 'Partnership returns' },
        { name: 'ITR-6', href: '/it/itr-6', description: 'Company returns' },
        { name: 'ITR-7', href: '/it/itr-7', description: 'Trust returns' },
        { name: '15CA-15CB Filing', href: '/it/15ca-15cb-filing', description: 'Foreign remittance' },
        { name: 'TAN Registration', href: '/it/tan-registration', description: 'Tax deduction number' },
        { name: 'TDS Return Filing', href: '/it/tds-return-filing', description: 'Tax deduction returns' },
        { name: 'Income Tax Notice', href: '/it/income-tax-notice', description: 'Handle IT notices' },
      ]
    },
    {
      title: 'MCA Compliances',
      icon: Users,
      description: 'Corporate compliance services',
      items: [
        { name: 'Private Limited Compliances', href: '/mca/private-ltd', description: 'Pvt Ltd compliance' },
        { name: 'LLP Compliances', href: '/mca/llp', description: 'LLP annual compliance' },
        { name: 'OPC Compliances', href: '/mca/opc', description: 'OPC annual compliance' },
        { name: 'Name Change', href: '/mca/name-change', description: 'Company name modification' },
        { name: 'Address Change', href: '/mca/address-change', description: 'Registered office change' },
        { name: 'DIN eKYC', href: '/mca/din-ekyc', description: 'Director KYC update' },
        { name: 'DIN Reactivation', href: '/mca/din-reactivation', description: 'Reactivate DIN' },
        { name: 'Director Change', href: '/mca/director-change', description: 'Board changes' },
        { name: 'Remove Director', href: '/mca/remove-director', description: 'Director removal' },
        { name: 'Commencement of Business', href: '/mca/commencement', description: 'Business commencement' },
        { name: 'Auditor Appointment', href: '/mca/auditor-appointment', description: 'Statutory auditor' },
        { name: 'MOA Amendment', href: '/mca/moa-amendment', description: 'Memorandum changes' },
        { name: 'AOA Amendment', href: '/mca/aoa-amendment', description: 'Articles modification' },
        { name: 'Share Capital Increase', href: '/mca/authorized-share-capital', description: 'Capital enhancement' },
        { name: 'Share Transfers', href: '/mca/share-transfers', description: 'Share transfer process' },
        { name: 'Company Closure', href: '/mca/company-closure', description: 'Company winding up' },
        { name: 'LLP Closure', href: '/mca/llp-closure', description: 'LLP closure process' },
      ]
    }
  ];

  return (
    <>
      {/* Topbar */}
      <div className="w-full bg-white border-b border-blue/10 text-xs text-text-light fixed top-0 left-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-9">
          {/* Left: Contact Info */}
          <div className="flex items-center space-x-6">
            <a href="tel:+918187044222" className="flex items-center space-x-1 text-black transition-colors">
              <Phone size={14} />
              <span>+91 81870 44222</span>
            </a>
            <a href="mailto:info@24efiling.com" className="flex items-center space-x-1 text-black transition-colors">
              <Mail size={14} />
              <span>info@24efiling.com</span>
            </a>
          </div>
          {/* Right: Social Media Icons */}
          <div className="flex items-center space-x-3">
            <a href="https://facebook.com/24efiling" target="_blank" rel="noopener noreferrer" className="text-black transition-colors">
              <Facebook size={16} />
            </a>
            <a href="https://twitter.com/24efiling" target="_blank" rel="noopener noreferrer" className="text-black transition-colors">
              <Twitter size={16} />
            </a>
            <a href="https://linkedin.com/company/24efiling" target="_blank" rel="noopener noreferrer" className="text-black transition-colors">
              <Linkedin size={16} />
            </a>
            <a href="https://instagram.com/24efiling" target="_blank" rel="noopener noreferrer" className="text-black transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <header
        className={`nav-sticky transition-all duration-300 ${isScrolled ? 'shadow-2xl' : ''} bg-blue-dark dark:bg-blue-dark fixed top-9 left-0 w-full z-50`}
        style={{ marginTop: '0px' }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
             
                <img src={Logo} width="150px"/>
              
             
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {menuItems.map((menu) => (
                <div
                  key={menu.title}
                  className="relative group"
                  onMouseEnter={() => {
                    setActiveMegaMenu(menu.title);
                    setIsNavHovered(true);
                  }}
                  onMouseLeave={() => setIsNavHovered(false)}
                  onFocus={() => {
                    setActiveMegaMenu(menu.title);
                    setIsNavHovered(true);
                  }}
                  onBlur={() => setIsNavHovered(false)}
                >
                  <button
                    className={`flex items-center space-x-1 text-text-light hover:text-blue-light transition-all duration-300 py-2 text-sm font-medium group-hover:scale-105 focus:outline-none ${activeMegaMenu === menu.title ? 'text-blue-light' : ''}`}
                    aria-haspopup="true"
                    aria-expanded={activeMegaMenu === menu.title}
                    tabIndex={0}
                    onClick={() => setActiveMegaMenu(menu.title)}
                    onFocus={() => {
                      setActiveMegaMenu(menu.title);
                      setIsNavHovered(true);
                    }}
                  >
                    <menu.icon size={16} className="text-blue-light" />
                    <span>{menu.title}</span>
                    <ChevronDown size={12} className={`transition-transform duration-300 ${activeMegaMenu === menu.title ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Theme Toggle Button with visible background */}
              <div className="relative">
                <div className="bg-white/80 dark:bg-blue-900/80 rounded-full p-2 shadow border border-blue-200 dark:border-blue-800 flex items-center">
                  <ThemeToggle />
                </div>
              </div>
              
             
              <div className="relative">
                <Button
                  className="w-10 h-10 rounded-full bg-blue hover:bg-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 p-0"
                  onMouseEnter={() => {
                    if (userMenuTimeout.current) clearTimeout(userMenuTimeout.current);
                    setShowGetStartedMenu(true);
                  }}
                  onMouseLeave={() => {
                    userMenuTimeout.current = setTimeout(() => setShowGetStartedMenu(false), 150);
                  }}
                >
                  <UserCog size={18} />
                </Button>
                {showGetStartedMenu && (
                  <div
                    className="absolute top-full right-0 w-56 bg-white dark:bg-bg-elevated rounded-xl shadow-2xl border border-glass-border p-2 mt-2 z-50 animate-fade-in"
                    onMouseEnter={() => {
                      if (userMenuTimeout.current) clearTimeout(userMenuTimeout.current);
                      setShowGetStartedMenu(true);
                    }}
                    onMouseLeave={() => {
                      userMenuTimeout.current = setTimeout(() => setShowGetStartedMenu(false), 150);
                    }}
                  >
                    <Link to="/admin/login" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue/10 transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-blue/10 flex items-center justify-center group-hover:bg-blue/20 transition-colors">
                        <LogIn size={16} className="text-blue" />
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">Admin Login</div>
                        <div className="text-xs text-text-muted">Administrative access</div>
                      </div>
                    </Link>

                    <div className="my-1 border-t border-gray-100 dark:border-gray-800" />

                    <a href="https://crm.24efiling.com/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue/10 transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                        <Users size={16} className="text-emerald-600" />
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">CRM Portal</div>
                        <div className="text-xs text-text-muted">Customer relationships</div>
                      </div>
                    </a>

                   
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl glass text-text-light"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Full Width Mega Menu */}
          {activeMegaMenu && (
            <div
              className="absolute top-full left-0 w-full bg-white/95 dark:bg-bg-elevated/95 backdrop-blur-xl border-t border-glass-border shadow-2xl z-50 animate-fade-in"
              onMouseEnter={() => setIsMegaMenuHovered(true)}
              onMouseLeave={() => setIsMegaMenuHovered(false)}
              onFocus={() => setIsMegaMenuHovered(true)}
              onBlur={() => setIsMegaMenuHovered(false)}
              tabIndex={-1}
              role="menu"
              aria-label={activeMegaMenu}
            >
              <div className="container mx-auto px-4 py-8">
                {menuItems.map((menu) => (
                  activeMegaMenu === menu.title && (
                    <div key={menu.title} className="animate-scale-in">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue/20 to-blue-light/20 flex items-center justify-center">
                          <menu.icon size={24} className="text-blue" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-text-primary">{menu.title}</h3>
                          <p className="text-text-muted">{menu.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {menu.items.map((item, index) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="group block p-4 rounded-xl hover:bg-white hover:from-blue/5 hover:to-blue-light/5 border border-transparent hover:border-blue/20 transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue"
                            style={{ animationDelay: `${index * 50}ms` }}
                            tabIndex={0}
                            role="menuitem"
                          >
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-blue/10 flex items-center justify-center group-hover:bg-blue/20 transition-colors">
                                <div className="w-2 h-2 rounded-full bg-blue"></div>
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-text-primary group-hover:text-blue transition-colors">
                                  {item.name}
                                </h4>
                                <p className="text-sm text-text-muted mt-1">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden glass rounded-2xl mt-4 p-6 bg-white dark:bg-bg-elevated">
              <nav className="space-y-4">
                {menuItems.map((menu) => (
                  <div key={menu.title}>
                    <h3 className="font-semibold text-blue mb-2">{menu.title}</h3>
                    <div className="space-y-2 pl-4">
                      {menu.items.slice(0, 4).map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="block text-text-muted hover:text-text-primary transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t border-glass-border flex items-center justify-between">
                  <div className="bg-white/80 dark:bg-blue-900/80 rounded-full p-2 shadow border border-blue-200 dark:border-blue-800 flex items-center">
                    <ThemeToggle />
                  </div>
                  <Link to="/admin/login">
                    <Button className="btn-hero w-10 h-10 rounded-full p-0">
                      <LogIn size={18} />
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
      {/* Spacer for fixed topbar and navbar */}
      <div className="h-[73px] lg:h-[89px]" />
    </>
  );
};

export default Header;