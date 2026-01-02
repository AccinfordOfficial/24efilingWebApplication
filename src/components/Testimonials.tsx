import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTestimonials } from '@/hooks/useTestimonials';
import defaultAvatar from '@/assets/testimonial-1.jpg'; // Fallback image

const Testimonials = () => {
  const { testimonials, isLoading } = useTestimonials();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Adjust visibleCount based on window size for responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoading || !testimonials) {
    return <div className="py-20 text-center">Loading testimonials...</div>;
  }
  
  // If no testimonials in DB, don't break the UI
  const displayTestimonials = testimonials.length > 0 ? testimonials : [];
  const totalItems = displayTestimonials.length;

  // Move one testimonial forward, wrap around
  const nextSlide = () => {
    if (totalItems === 0) return;
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  // Move one testimonial backward, wrap around
  const prevSlide = () => {
    if (totalItems === 0) return;
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  // Render star ratings
  const renderStars = (rating: any) => {
    const numRating = Number(rating) || 5;
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < numRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  // Calculate width in % for each testimonial and container width
  const itemWidth = 100 / visibleCount;
  const containerWidth = (totalItems * 100) / visibleCount;

  // --- NEW: Fixed 4-dot pagination logic ---
  const DOT_COUNT = 4;
  const dotTargets = Array.from({ length: DOT_COUNT }, (_, i) =>
    Math.floor((i * totalItems) / DOT_COUNT)
  );

  const isDotActive = (dotIndex: number) => {
    const start = dotTargets[dotIndex];
    const end = dotIndex === DOT_COUNT - 1 ? totalItems - 1 : dotTargets[dotIndex + 1] - 1;
    return currentIndex >= start && currentIndex <= end;
  };
  // --- END NEW ---

  return (
    <section className="py-20 bg-gradient-to-br from-blue/5 via-blue-light/10 to-blue/5 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-light/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <div className="inline-flex items-center space-x-2 bg-blue/10 rounded-full px-6 py-3 mb-6">
            <Star className="text-blue" size={20} />
            <span className="text-blue font-semibold">Customer Reviews</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            What Our Clients
            <span className="block text-gradient">Say About Us</span>
          </h2>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            Hear from 50,000+ satisfied customers who have transformed their business dreams into reality with our expert services.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative" data-aos="fade-up" data-aos-delay="200">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                width: `${containerWidth}%`,
                transform: `translateX(-${currentIndex * itemWidth}%)`
              }}
            >
              {displayTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="px-4"
                  style={{ width: `${itemWidth}%` }}
                >
                  <div className="glass-card bg-white/80 backdrop-blur-xl border-0 shadow-xl hover:shadow-2xl transition-all duration-300 h-full relative">
                    {/* Quote Icon */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue rounded-full flex items-center justify-center shadow-lg">
                      <Quote className="text-white" size={20} />
                    </div>

                    <div className="pt-8 pb-6">
                      {/* Rating */}
                      <div className="flex items-center space-x-1 mb-4">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-text-primary text-base leading-relaxed mb-6 italic">
                        "{testimonial.content || testimonial.text}"
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={defaultAvatar} 
                            alt={testimonial.name}
                            className="w-16 h-16 rounded-full object-cover border-4 border-blue/20"
                          />
                          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary text-lg">{testimonial.name}</h4>
                          <p className="text-text-muted text-sm">{testimonial.role}</p>
                          <p className="text-blue text-sm font-medium">{testimonial.business || testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border-blue/20 hover:bg-blue hover:text-white transition-all duration-300 shadow-lg"
          >
            <ChevronLeft size={20} />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border-blue/20 hover:bg-blue hover:text-white transition-all duration-300 shadow-lg"
          >
            <ChevronRight size={20} />
          </Button>
        </div>

        {/* Dots Indicator - fixed to 4 dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: DOT_COUNT }, (_, i) => {
            const start = dotTargets[i];
            const end = i === DOT_COUNT - 1 ? totalItems - 1 : dotTargets[i + 1] - 1;
            const active = isDotActive(i);
            return (
              <button
                key={i}
                onClick={() => setCurrentIndex(start)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  active ? 'bg-blue scale-125' : 'bg-blue/30 hover:bg-blue/60'
                }`}
                title={`${start + 1} - ${end + 1}`}
              />
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16" data-aos="fade-up" data-aos-delay="400">
          <div className="glass-card bg-gradient-to-r from-blue/10 to-blue-light/10 border-blue/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready to Join 50,000+ Happy Customers?
            </h3>
            <p className="text-text-muted mb-6">
              Start your business journey today with India's most trusted platform
            </p>
            <Button className="btn-hero">
              Get Started Now
              <ChevronRight size={20} className="ml-2" />
            </Button>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Testimonials;