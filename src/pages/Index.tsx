import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesGridEnhanced from "@/components/ServicesGridEnhanced";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import BlogsSection from "@/components/BlogsSection";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import Mockup from "@/components/Mockup";
import SEO from "@/components/SEO";

const Index = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "24efiling",
    "url": "https://24efiling.com",
    "logo": "https://24efiling.com/logo.png",
    "sameAs": [
      "https://www.facebook.com/24efiling",
      "https://twitter.com/24efiling",
      "https://www.linkedin.com/company/24efiling"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-8187044222",
      "contactType": "customer service"
    }
  };

  // Simple check for Christmas season (Dec 15 - Dec 31) or manual override
  const isChristmasSeason = () => {
    const d = new Date();
    // Month is 0-indexed (11 is Dec), Date is 1-indexed
    return (d.getMonth() === 11 && d.getDate() >= 15) || true; // Force true for demo
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="24efiling - India's Most Trusted Business Registration & Compliance Platform"
        description="Register your Private Limited Company, LLP, One Person Company, or Section 8 Company in India. Expert CA support for GST, Income Tax, and Trademark registration."
        keywords={["business registration", "company registration", "GST filing", "income tax return", "trademark registration", "startup india"]}
        schema={schema}
      />

      {/* Christmas Snowfall removed - now in App.tsx */}

      <Header />
      <main>
        <Hero isChristmas={isChristmasSeason()} />
        <ServicesGridEnhanced />
        <WhyChooseUs />
        <Testimonials />
        <Mockup />
        <BlogsSection />
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
};

export default Index;
