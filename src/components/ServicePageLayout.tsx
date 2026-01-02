import { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Clock, FileText, Shield, Star, Users } from 'lucide-react';

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  process: { step: string; description: string }[];
  documents: string[];
  pricing: { name: string; price: number; features: string[] }[];
  faqs: { question: string; answer: string }[];
}

const ServicePageLayout = ({ 
  title, 
  subtitle, 
  description, 
  benefits, 
  process, 
  documents, 
  pricing, 
  faqs 
}: ServicePageProps) => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              {title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-hero">
                Get Started Now
              </Button>
              <Button variant="outline" className="btn-glass">
                Talk to Expert
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="glass-card" data-aos="fade-up">
              <CardContent className="p-8">
                <p className="text-lg text-foreground leading-relaxed">
                  {description}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12" data-aos="fade-up">
              Why Choose Our Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="glass-card" data-aos="fade-up" data-aos-delay={index * 100}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <CheckCircle className="text-blue w-6 h-6 mt-1 flex-shrink-0" />
                      <p className="text-foreground">{benefit}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12" data-aos="fade-up">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <Card key={index} className="glass-card relative" data-aos="fade-up" data-aos-delay={index * 100}>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{step.step}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12" data-aos="fade-up">
              Documents Required
            </h2>
            <Card className="glass-card" data-aos="fade-up">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <FileText className="text-blue w-5 h-5 flex-shrink-0" />
                      <span className="text-foreground">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12" data-aos="fade-up">
              Pricing Plans
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pricing.map((plan, index) => (
                <Card key={index} className="glass-card relative" data-aos="fade-up" data-aos-delay={index * 100}>
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-foreground">{plan.name}</CardTitle>
                    <CardDescription>
                      <span className="text-3xl font-bold text-blue">₹{plan.price.toLocaleString()}</span>
                      <span className="text-muted-foreground"> + Govt. Fees</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center space-x-3">
                        <CheckCircle className="text-blue w-4 h-4 flex-shrink-0" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                    <Button className="w-full btn-hero mt-6">
                      Choose Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12" data-aos="fade-up">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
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

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="glass-card" data-aos="fade-up">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Our experts are ready to help you with your {title.toLowerCase()} needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="btn-hero">
                    Start Application
                  </Button>
                  <Button variant="outline" className="btn-glass">
                    Schedule Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotWidget />
    </div>
  );
};

export default ServicePageLayout;