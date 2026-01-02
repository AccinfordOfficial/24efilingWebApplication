import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  const offices = [
    {
      city: 'Hyderabad',
      address: '#19, Road No.2B, Chandrapuri Colony, LB Nagar, Hyderabad, Telangana - 500074',
      phone: '+91 81870 44222',
      email: 'info@24efiling.com',
      timings: 'Mon-Sat: 9:30 AM - 7:00 PM'
    },
    
  ];

  const services = [
    'Company Registration',
    'GST Registration',
    'Income Tax Filing',
    'Trademark Registration',
    'Business Registrations',
    'MCA Compliances',
    'Other Services'
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Get in touch with our experts for personalized business solutions. 
              We're here to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 -mt-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Contact Form */}
            <Card className="glass-card" data-aos="fade-right">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="Enter your email" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="Enter your phone number" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="service">Service Required</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service, index) => (
                        <SelectItem key={index} value={service.toLowerCase().replace(/\s+/g, '-')}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your requirements..."
                    className="min-h-[120px]"
                  />
                </div>
                
                <Button className="w-full btn-hero">
                  Send Message
                </Button>
                
                <div className="text-center pt-4 border-t border-glass-border">
                  <p className="text-muted-foreground mb-4">Or reach us directly</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="https://wa.me/918187044222"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2 text-blue hover:text-blue-600 transition-colors"
                    >
                      <MessageCircle size={20} />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href="tel:+918187044222"
                      className="flex items-center justify-center space-x-2 text-blue hover:text-blue-600 transition-colors"
                    >
                      <Phone size={20} />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Office Information */}
            <div className="space-y-6" data-aos="fade-left">
              <h2 className="text-2xl font-bold text-foreground mb-6">Our Offices</h2>
              
              {offices.map((office, index) => (
                <Card key={index} className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-foreground">
                      <MapPin className="w-5 h-5 text-blue" />
                      <span>{office.city} Office</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-blue mt-1 flex-shrink-0" />
                      <p className="text-muted-foreground">{office.address}</p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-blue" />
                      <a 
                        href={`tel:${office.phone}`}
                        className="text-foreground hover:text-blue transition-colors"
                      >
                        {office.phone}
                      </a>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue" />
                      <a 
                        href={`mailto:${office.email}`}
                        className="text-foreground hover:text-blue transition-colors"
                      >
                        {office.email}
                      </a>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-blue" />
                      <span className="text-muted-foreground">{office.timings}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Quick Contact Card */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-foreground">Need Immediate Help?</CardTitle>
                  <CardDescription>
                    Our support team is available 24/7 to assist you
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col space-y-3">
                    <Button 
                      className="btn-hero w-full"
                      onClick={() => window.open('https://wa.me/918187044222', '_blank')}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat on WhatsApp
                    </Button>
                    <Button 
                      variant="outline" 
                      className="btn-glass w-full"
                      onClick={() => window.open('tel:+918187044222')}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12" data-aos="fade-up">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: "How quickly can you complete my registration?",
                  answer: "Processing times vary by service type. Company registration typically takes 15-20 days, GST registration takes 3-7 days, and trademark registration can take 12-18 months."
                },
                {
                  question: "Do you provide post-registration support?",
                  answer: "Yes, we provide comprehensive post-registration support including compliance assistance, annual filings, and ongoing consultation for all our services."
                },
                {
                  question: "Are your services available pan-India?",
                  answer: "Yes, we provide services across all states and union territories in India. Our digital platform enables us to serve clients nationwide efficiently."
                },
                {
                  question: "What are your payment terms?",
                  answer: "We accept various payment methods including online transfers, credit/debit cards, and UPI. Payment terms vary by service, with some requiring upfront payment and others offering installment options."
                }
              ].map((faq, index) => (
                <Card key={index} className="glass-card" data-aos="fade-up" data-aos-delay={index * 100}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotWidget />
    </div>
  );
};

export default Contact;