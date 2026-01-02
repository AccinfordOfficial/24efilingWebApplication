import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, User, ChevronLeft, ChevronRight, FileCheck } from 'lucide-react';
import { useBlogs } from '@/hooks/useBlogs';

const BlogsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { blogs } = useBlogs();

  const itemsPerSlide = 3;
  const blogsCount = blogs?.length || 0;
  const totalSlides = Math.ceil(blogsCount / itemsPerSlide);

  const nextSlide = () => {
    if (totalSlides > 0) {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }
  };

  const prevSlide = () => {
    if (totalSlides > 0) {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  };

  useEffect(() => {
    if (totalSlides > 0) {
      const timer = setInterval(nextSlide, 5000);
      return () => clearInterval(timer);
    }
  }, [blogsCount, totalSlides]);

  // Handle case where blogs might be empty initially or loading
  if (!blogs || blogs.length === 0) {
      return null; 
  }

  const getCurrentBlogs = () => {
    const start = currentSlide * itemsPerSlide;
    return blogs.slice(start, start + itemsPerSlide);
  };

  return (
    <section className="py-20 section-colorful-3 relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-rose-200/20 to-orange-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center space-x-2 bg-purple-500/10 rounded-full px-6 py-3 mb-6 animate-pulse-glow">
            <FileCheck className="text-purple-500" size={20} />
            <span className="text-purple-600 font-semibold">Latest Insights</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Expert Business
            <span className="block text-gradient">Insights & Updates</span>
          </h2>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            Stay updated with the latest business compliance news, regulatory changes, 
            and expert insights from our qualified CA/CS team.
          </p>
        </div>

        <div className="relative">

          {/* Blog Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8" data-aos="fade-up" data-aos-delay="200">
            {getCurrentBlogs().map((blog) => (
              <Card key={blog.id} className="glass-card group hover:scale-105 transition-all duration-300 overflow-hidden">
                <div className="relative">
                  {/* Blog Service Image */}
                  <img 
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-48 object-cover"
                  />
                  {blog.trending && (
                    <div className="absolute top-4 right-4 bg-blue text-white px-3 py-1 rounded-full text-xs font-medium">
                      Trending
                    </div>
                  )}
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-4 text-sm text-text-muted mb-2">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{new Date(blog.date).toLocaleDateString('en-IN')}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{blog.author}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg line-clamp-2 group-hover:text-blue transition-colors">
                    {blog.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-text-muted line-clamp-3 mb-4">
                    {blog.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">{blog.readTime}</span>
                    <Button variant="ghost" className="p-0 h-auto font-medium text-blue hover:text-blue-600 group">
                      Read More
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              className="w-10 h-10 rounded-full glass-card"
            >
              <ChevronLeft size={16} />
            </Button>
            <div className="flex space-x-2">
              {Array.from({ length: totalSlides }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide 
                      ? 'bg-blue w-8' 
                      : 'bg-glass-border hover:bg-blue/50'
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              className="w-10 h-10 rounded-full glass-card"
            >
              <ChevronRight size={16} />
            </Button>
          </div>

          <div className="text-center mt-8">
            <Button className="btn-hero">
              View All Articles
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;
